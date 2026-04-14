"use client";
import { useState } from "react";
import { useCompanyData } from "@/hooks/useCompanyData";
import { useAuth } from "@/contexts/AuthContext";
import {
  Settings, Building2, User, Cpu, Plug, Shield,
  ChevronRight, Edit3, Zap, CheckCircle2, Layers,
  AlertTriangle, Loader2, RefreshCw
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { MODES, getModeById } from "@/lib/modes";
import { useToast } from "@/hooks/use-toast";

function Section({ icon: Icon, title, subtitle, children, accent }: {
  icon: any; title: string; subtitle?: string; children: React.ReactNode; accent?: string;
}) {
  return (
    <div className="glass rounded-2xl border border-white/5 overflow-hidden">
      <div className={cn("p-5 border-b border-white/5 flex items-center gap-3", accent && `bg-gradient-to-r ${accent} to-transparent`)}>
        <div className="p-2 rounded-xl bg-primary/10 flex-shrink-0">
          <Icon className="h-4 w-4 text-primary" />
        </div>
        <div>
          <p className="font-semibold text-white text-sm">{title}</p>
          {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
        </div>
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}

function InfoRow({ label, value, mono = false }: { label: string; value?: string | null; mono?: boolean }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className={cn("text-sm font-semibold text-foreground", mono && "font-mono text-xs text-muted-foreground")}>
        {value || "—"}
      </span>
    </div>
  );
}

function ComingSoon({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-white/5 last:border-0 opacity-50">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-white/5 text-muted-foreground border border-white/10">
        Enterprise
      </span>
    </div>
  );
}

export default function AppSettings() {
  const { company, companyId, updateCompanyMode } = useCompanyData();
  const { profile, currentMembership } = useAuth();
  const { toast } = useToast();

  const currentModeId = (company as any)?.mode_id || "geral";
  const currentMode = getModeById(currentModeId);
  const planName = (company as any)?.plan?.name || (company as any)?.plan_id || "Enterprise";
  const isOwnerOrAdmin = currentMembership?.role === "owner" || currentMembership?.role === "admin";

  // Mode change flow state
  const [pendingModeId, setPendingModeId] = useState<string | null>(null);
  const [showModeConfirm, setShowModeConfirm] = useState(false);
  const [modeChanging, setModeChanging] = useState(false);

  const handleSelectMode = (modeId: string) => {
    if (modeId === currentModeId) return;
    setPendingModeId(modeId);
    setShowModeConfirm(true);
  };

  const handleConfirmModeChange = async () => {
    if (!pendingModeId) return;
    setModeChanging(true);
    try {
      await updateCompanyMode(pendingModeId);
      const newMode = getModeById(pendingModeId);
      toast({
        title: `✅ Modo alterado para ${newMode.emoji} ${newMode.name}`,
        description: "Sidebar, dashboard e labels foram atualizados.",
      });
      setShowModeConfirm(false);
      setPendingModeId(null);
    } catch (err: any) {
      toast({ title: "Erro ao alterar o modo", description: err.message, variant: "destructive" });
    } finally {
      setModeChanging(false);
    }
  };

  const pendingMode = pendingModeId ? getModeById(pendingModeId) : null;

  return (
    <div className="space-y-6 pb-12 max-w-3xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white">Configurações</h1>
        <p className="text-muted-foreground mt-1 text-sm">Gerencie seu workspace, modo operacional e integrações</p>
      </div>

      {/* Workspace */}
      <Section icon={Building2} title="Dados da Empresa" subtitle="Informações institucionais do seu workspace">
        <InfoRow label="Nome da Empresa" value={company?.name} />
        <InfoRow label="Website" value={(company as any)?.website} />
        <InfoRow label="Segmento" value={(company as any)?.segment} />
        <InfoRow label="Colaboradores" value={(company as any)?.employee_count ? String((company as any).employee_count) : undefined} />
        <InfoRow label="ID do Workspace" value={companyId} mono />
        <div className="pt-4">
          <Button variant="outline" size="sm" className="bg-white/5 border-white/10 hover:bg-white/10 text-muted-foreground hover:text-white">
            <Edit3 className="h-3.5 w-3.5 mr-2" /> Editar Dados
          </Button>
        </div>
      </Section>

      {/* Mode Section — the key new feature */}
      <Section icon={Layers} title="Modo Operacional" subtitle="Adapta toda a experiência do sistema ao seu segmento">
        {/* Current mode display */}
        <div className={cn("flex items-center gap-4 p-4 rounded-xl border mb-5", currentMode.bg, currentMode.border)}>
          <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0", currentMode.bg)}>
            {currentMode.emoji}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <p className={cn("font-bold text-base", currentMode.color)}>{currentMode.name}</p>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-green-500/10 text-green-400 border border-green-500/20">Ativo</span>
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">{currentMode.subtitle}</p>
            <p className="text-xs text-muted-foreground mt-1 leading-relaxed line-clamp-1">{currentMode.description}</p>
          </div>
          <CheckCircle2 className={cn("h-5 w-5 flex-shrink-0", currentMode.color)} />
        </div>

        {/* Mode grid — only admins can change */}
        {isOwnerOrAdmin ? (
          <div className="space-y-3">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Trocar para outro modo</p>
            <div className="grid sm:grid-cols-2 gap-2">
              {MODES.map(m => {
                const isActive = m.id === currentModeId;
                const isPending = m.id === pendingModeId;
                return (
                  <button
                    key={m.id}
                    onClick={() => handleSelectMode(m.id)}
                    disabled={isActive || modeChanging}
                    className={cn(
                      "flex items-center gap-3 p-3 rounded-xl border text-left transition-all group",
                      isActive
                        ? `${m.bg} ${m.border} cursor-default`
                        : isPending
                          ? `${m.bg} ${m.border} ring-1 ring-current`
                          : "bg-white/[0.02] border-white/5 hover:border-white/15 hover:bg-white/5 cursor-pointer"
                    )}
                  >
                    <span className="text-lg flex-shrink-0">{m.emoji}</span>
                    <div className="flex-1 min-w-0">
                      <p className={cn("text-sm font-semibold leading-none", isActive || isPending ? m.color : "text-white")}>{m.name}</p>
                      <p className="text-[10px] text-muted-foreground mt-0.5 truncate">{m.subtitle}</p>
                    </div>
                    {isActive && <CheckCircle2 className={cn("h-4 w-4 flex-shrink-0", m.color)} />}
                  </button>
                );
              })}
            </div>

            {/* Confirmation Dialog */}
            {showModeConfirm && pendingMode && (
              <div className={cn("mt-4 p-4 rounded-xl border", pendingMode.bg, pendingMode.border)}>
                <div className="flex items-start gap-3">
                  <AlertTriangle className="h-4 w-4 text-yellow-400 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-white mb-1">
                      Alterar para {pendingMode.emoji} {pendingMode.name}?
                    </p>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Isso vai atualizar a sidebar, labels, dashboard e quick actions de todo o workspace.
                      Seus agentes e dados não serão afetados.
                    </p>
                    <div className="flex gap-2 mt-3">
                      <Button
                        size="sm"
                        onClick={handleConfirmModeChange}
                        disabled={modeChanging}
                        className={cn("h-8 text-xs font-semibold gap-1.5 text-white", pendingMode.bg, pendingMode.border, "bg-gradient-to-r from-current/20 to-transparent border")}
                        style={{ background: `hsl(var(--primary))` }}
                      >
                        {modeChanging
                          ? <><Loader2 className="h-3 w-3 animate-spin" /> Alterando...</>
                          : <><RefreshCw className="h-3 w-3" /> Confirmar troca</>}
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => { setShowModeConfirm(false); setPendingModeId(null); }}
                        disabled={modeChanging}
                        className="h-8 text-xs text-muted-foreground hover:text-white"
                      >
                        Cancelar
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="p-3 rounded-xl bg-white/3 border border-white/5 text-sm text-muted-foreground">
            Apenas o proprietário ou administradores podem alterar o modo do workspace.
          </div>
        )}
      </Section>

      {/* Profile */}
      <Section icon={User} title="Seu Perfil" subtitle="Dados do administrador atual">
        <InfoRow label="Nome Completo" value={profile?.full_name} />
        <InfoRow label="E-mail" value={profile?.email} />
        <InfoRow label="Cargo" value={profile?.job_title || "Administrador"} />
        <InfoRow label="Função no Workspace" value={currentMembership?.role?.toUpperCase()} />
        <div className="pt-4">
          <Button variant="outline" size="sm" className="bg-white/5 border-white/10 hover:bg-white/10 text-muted-foreground hover:text-white">
            <Edit3 className="h-3.5 w-3.5 mr-2" /> Editar Perfil
          </Button>
        </div>
      </Section>

      {/* AI Architecture */}
      <Section icon={Cpu} title="Arquitetura de IA" subtitle="Motor de inteligência ativo neste workspace">
        <div className="flex items-center justify-between py-3 border-b border-white/5">
          <span className="text-sm text-muted-foreground">Plano Atual</span>
          <span className="flex items-center gap-1.5 text-sm font-bold text-white">
            <Zap className="h-3.5 w-3.5 text-yellow-400" />
            {planName}
          </span>
        </div>
        <div className="flex items-center justify-between py-3 border-b border-white/5">
          <span className="text-sm text-muted-foreground">Modelo Principal</span>
          <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-primary/10 text-primary border border-primary/20">
            Gemini 2.0 Flash
          </span>
        </div>
        <div className="flex items-center justify-between py-3">
          <span className="text-sm text-muted-foreground">Modelo Avançado</span>
          <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/20">
            Gemini 2.5 Pro
          </span>
        </div>
      </Section>

      {/* Integrations */}
      <Section icon={Plug} title="Integrações Ativas" subtitle="Conexões externas configuradas para este workspace">
        <div className="flex items-center justify-between py-3">
          <span className="text-sm text-muted-foreground">Ver e gerenciar integrações</span>
          <Link href="/app/integrations">
            <Button variant="outline" size="sm" className="bg-white/5 border-white/10 hover:bg-white/10 text-muted-foreground hover:text-white gap-2">
              Gerenciar <ChevronRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      </Section>

      {/* Security */}
      <Section icon={Shield} title="Segurança & Avançado" subtitle="Controles de acesso e configurações avançadas">
        <InfoRow label="Autenticação Multi-Fator" value="Ativa (Google)" />
        <ComingSoon label="SSO Empresarial (SAML 2.0)" />
        <ComingSoon label="Log de Auditoria Completo" />
        <ComingSoon label="Retenção de Dados Customizada" />
        <ComingSoon label="IP Allowlist" />
      </Section>
    </div>
  );
}
