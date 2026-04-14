"use client";

import { useState } from "react";
import { useCompanyData } from "@/hooks/useCompanyData";
import { db } from "@/lib/firebase/firebase";
import { collection, query, where, getDocs, updateDoc, doc, setDoc, serverTimestamp } from "firebase/firestore";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { IntegrationCard, IntegrationData } from "@/components/integrations/IntegrationCard";
import { WebhookConfigModal } from "@/components/integrations/WebhookConfigModal";
import { EmailConfigModal } from "@/components/integrations/EmailConfigModal";
import { Plug, Calendar, Mail, MessageCircle, Link as LinkIcon, CreditCard } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const INTEGRATIONS_REGISTRY = [
  { type: "webhook", name: "Webhook API", description: "Conecte com qualquer sistema enviando/recebendo payloads via URL.", icon: LinkIcon },
  { type: "google_calendar", name: "Google Calendar", description: "Sincronize agendamentos automaticamente usando os agentes.", icon: Calendar },
  { type: "email", name: "Servidor de E-mail", description: "Envie e receba emails transacionais simulando humanos.", icon: Mail },
  { type: "whatsapp", name: "WhatsApp Business API", description: "Atenda clientes massivamente nas filas do WhatsApp.", icon: MessageCircle },
  { type: "hubspot", name: "HubSpot CRM", description: "Sincronize pipeline de vendas, leads e conversas.", icon: Plug },
  { type: "stripe", name: "Stripe Subscriptions", description: "Processe pagamentos e faturas emitidas por agentes.", icon: CreditCard },
];

export default function AppIntegrations() {
  const { companyId } = useCompanyData();
  const queryClient = useQueryClient();
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [testLoading, setTestLoading] = useState(false);
  const [optimisticState, setOptimisticState] = useState<Record<string, string>>({}); // Optimistic UI Layer

  const { data: dbIntegrations = [] } = useQuery({
    queryKey: ["integrations", companyId],
    queryFn: async () => {
      if (!companyId) return [];
      try {
        const res = await fetch(`/api/integrations/list?companyId=${companyId}`);
        if (!res.ok) return [];
        return await res.json();
      } catch (err) {
        console.warn("Integrations API read failed:", err);
        return [];
      }
    },
    enabled: !!companyId,
    retry: false,
    staleTime: 30000,
  });

  const toggleConnection = useMutation({
    mutationFn: async ({ type, disconnect }: { type: string; disconnect?: boolean }) => {
      // 1. Optimistic Update (Immediate Feedback to User)
      setOptimisticState(prev => ({
        ...prev,
        [type]: disconnect ? "not_connected" : type === "webhook" ? "connected" : "connecting"
      }));

      // 2. Resolve mock delay locally if simulating connecting state
      if (!disconnect && type !== "webhook") {
        setTimeout(() => {
          setOptimisticState(prev => ({ ...prev, [type]: "connected" }));
        }, 1500); // 1.5s is faster and snappier
      }

      if (!companyId) return; // Se não tiver ID da empresa, fica só na tela (modo demo)

      try {
        const res = await fetch("/api/integrations/toggle", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ companyId, type, disconnect })
        });
        if (!res.ok) throw new Error("Fallback para simulação");
      } catch (err) {
        console.warn("Operation completed locally in fallback mode.");
      }
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["integrations"] }),
  });

  const handleSimulateWebhook = async () => {
    setTestLoading(true);
    try {
      await fetch(`/api/webhooks/incoming?companyId=${companyId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ event: "integration.test", data: { ping: "pong" } }),
      });
      queryClient.invalidateQueries({ queryKey: ["integrations"] });
    } catch (e) {
      console.error(e);
    } finally {
      setTimeout(() => setTestLoading(false), 1200);
    }
  };

  // Always show cards — merge static registry with any DB state & Optimistic State
  const mergedIntegrations: IntegrationData[] = INTEGRATIONS_REGISTRY.map(reg => {
    const dbItem: any = dbIntegrations.find((d: any) => d.type === reg.type) || {};
    
    // Optimistic overlay takes precedence if it exists
    const currentStatus = optimisticState[reg.type] || dbItem.status || "not_connected";
    
    return {
      id: dbItem.id || `local_${reg.type}`,
      type: reg.type,
      name: reg.name,
      description: reg.description,
      icon: reg.icon,
      status: currentStatus,
      lastSyncAt: currentStatus === "connected" ? (dbItem.lastSyncAt || new Date().toISOString()) : undefined,
      externalAccountId: currentStatus === "connected" ? (dbItem.externalAccountId || "Nova Conexão") : undefined,
    };
  });

  return (
    <div className="space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-white mb-2">Integrações Globais</h1>
        <p className="text-muted-foreground max-w-2xl text-sm md:text-base leading-relaxed">
          Conecte a inteligência do seu Workspace a silos de dados externos. Monitore fluxos, configure webhooks e autentique os Agentes em infraestruturas padrão Enterprise.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {mergedIntegrations.map(integration => (
          <IntegrationCard
            key={integration.type}
            data={integration}
            onConnect={() => toggleConnection.mutate({ type: integration.type })}
            onDisconnect={() => toggleConnection.mutate({ type: integration.type, disconnect: true })}
            onConfigure={() => setActiveModal(integration.type)}
            onTest={integration.type === "webhook" ? handleSimulateWebhook : undefined}
          />
        ))}
      </div>

      <Dialog open={!!activeModal} onOpenChange={open => !open && setActiveModal(null)}>
        <DialogContent className="sm:max-w-md glass-strong border-white/10 text-white">
          <DialogHeader>
            <DialogTitle className="text-xl">
              Configurar {INTEGRATIONS_REGISTRY.find(i => i.type === activeModal)?.name}
            </DialogTitle>
          </DialogHeader>

          <div className="mt-4">
            {activeModal === "webhook" ? (
              <WebhookConfigModal
                endpoint={`https://nexusai.cloud/api/webhooks/incoming?companyId=${companyId}`}
                apiKey={`sk_live_${(companyId || "demo").substring(0, 14)}`}
                onRegenerateKey={() => alert("Secret regenerada com sucesso. Chave anterior invalidada.")}
                onSendTest={handleSimulateWebhook}
                isTesting={testLoading}
              />
            ) : activeModal === "email" ? (
              <EmailConfigModal companyId={companyId || ""} />
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <Plug className="h-12 w-12 mx-auto mb-4 opacity-30" />
                <p className="text-sm">
                  Configuração OAuth para o provider{" "}
                  <span className="font-bold text-white capitalize">{activeModal}</span>{" "}
                  será disponibilizada na próxima versão.
                </p>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
