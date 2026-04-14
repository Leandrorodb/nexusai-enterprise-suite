"use client";
import { db } from "@/lib/firebase/firebase";
import { collection, getDocs } from "firebase/firestore";
import { useCompanyData } from "@/hooks/useCompanyData";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Bot, Plus, Search, MessageSquare, Settings2, Activity,
  TrendingUp, Zap, Copy, CheckCheck, Power, PauseCircle
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { getModeById } from "@/lib/modes";
import { useToast } from "@/hooks/use-toast";

const STATUS_CONFIG: Record<string, { label: string; styles: string; dot: string; dotAnim: boolean }> = {
  active: { label: "Ativo", styles: "bg-green-500/10 text-green-400 border-green-500/20", dot: "bg-green-400", dotAnim: true },
  draft: { label: "Rascunho", styles: "bg-white/5 text-muted-foreground border-white/10", dot: "bg-muted-foreground", dotAnim: false },
  paused: { label: "Pausado", styles: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20", dot: "bg-yellow-400", dotAnim: false },
  archived: { label: "Arquivado", styles: "bg-red-500/10 text-red-400 border-red-500/20", dot: "bg-red-400", dotAnim: false },
};

const MOCK_AGENTS = [
  { id: "m1", name: "Assistente Comercial", description: "Qualifica leads, apresenta produtos e agenda demonstrações 24/7.", status: "active", tone: "persuasivo", complex_tasks: false, conversations_count: 241 },
  { id: "m2", name: "Suporte Técnico N1", description: "Resolve dúvidas técnicas frequentes com base na documentação.", status: "active", tone: "técnico", complex_tasks: false, conversations_count: 178 },
  { id: "m3", name: "Triagem Inicial", description: "Coleta informações e direciona para o setor correto.", status: "draft", tone: "empático", complex_tasks: false, conversations_count: 0 },
];

export default function AppAgents() {
  const { companyId, company } = useCompanyData();
  const modeConf = getModeById((company as any)?.mode_id || "geral");
  const { toast } = useToast();
  const [search, setSearch] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const { data: dbAgents, isLoading } = useQuery({
    queryKey: ["agents", companyId],
    queryFn: async () => {
      if (!companyId) return [];
      try {
        const snap = await getDocs(collection(db, "companies", companyId, "agents"));
        return snap.docs.map(d => ({ id: d.id, ...d.data() as any }));
      } catch { return []; }
    },
    enabled: !!companyId,
    retry: false,
  });

  const agents = (dbAgents && dbAgents.length > 0) ? dbAgents : MOCK_AGENTS;
  const filtered = agents.filter((a: any) => a.name?.toLowerCase().includes(search.toLowerCase()));

  const handleCopyLink = (agentId: string) => {
    const link = `${typeof window !== "undefined" ? window.location.host : "nexusai.app"}/chat/${agentId}`;
    navigator.clipboard.writeText(link).then(() => {
      setCopiedId(agentId);
      toast({ title: "🔗 Link copiado!", description: "Compartilhe para ativar o chat público do agente." });
      setTimeout(() => setCopiedId(null), 2500);
    });
  };

  // Stats
  const activeCount = agents.filter((a: any) => a.status === "active").length;
  const draftCount = agents.filter((a: any) => a.status === "draft").length;
  const totalConversations = agents.reduce((acc: number, a: any) => acc + (a.conversations_count || 0), 0);

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Agentes de IA</h1>
          <p className="text-muted-foreground mt-1 text-sm">
            Seu time de inteligências autônomas — modo <span className={cn("font-semibold", modeConf.color)}>{modeConf.emoji} {modeConf.name}</span>
          </p>
        </div>
        <Link href="/app/agents/new">
          <Button className="bg-gradient-primary shadow-glow-primary text-white font-semibold gap-2">
            <Plus className="h-4 w-4" /> Novo Agente
          </Button>
        </Link>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Agentes Ativos", value: activeCount, icon: Power, color: "text-green-400", bg: "bg-green-500/10" },
          { label: "Em Rascunho", value: draftCount, icon: PauseCircle, color: "text-yellow-400", bg: "bg-yellow-500/10" },
          { label: "Total de Conversas", value: totalConversations.toLocaleString("pt-BR"), icon: MessageSquare, color: "text-primary", bg: "bg-primary/10" },
        ].map(s => (
          <div key={s.label} className="glass rounded-2xl p-5 border border-white/5">
            <div className={cn("p-2 rounded-xl w-fit mb-3", s.bg)}>
              <s.icon className={cn("h-4 w-4", s.color)} />
            </div>
            <p className="text-2xl font-bold text-white">{s.value}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Buscar agentes..."
          className="pl-9 bg-black/20 border-white/10"
        />
      </div>

      {/* Grid */}
      {isLoading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3].map(i => <div key={i} className="glass rounded-2xl h-56 animate-pulse border border-white/5" />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="glass rounded-2xl p-16 text-center border border-primary/20 bg-primary/5 flex flex-col items-center">
          <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 shadow-glow-primary">
            <Bot className="h-10 w-10 text-primary" />
          </div>
          <h3 className="font-bold text-xl mb-2 text-white">Nenhum agente criado</h3>
          <p className="text-muted-foreground mb-8 max-w-sm leading-relaxed text-sm">
            Crie seu primeiro funcionário digital especializado no modo <span className={cn("font-semibold", modeConf.color)}>{modeConf.name}</span> e automatize seus atendimentos agora.
          </p>
          <Link href="/app/agents/new">
            <Button className="bg-gradient-primary shadow-glow-primary text-white font-semibold px-8 gap-2">
              <Plus className="h-4 w-4" /> Criar meu primeiro agente
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((agent: any) => {
            const status = STATUS_CONFIG[agent.status || "active"];
            const copied = copiedId === agent.id;
            return (
              <div key={agent.id} className="glass rounded-2xl border border-white/5 hover:border-primary/30 transition-all group overflow-hidden flex flex-col">
                {/* Top accent line */}
                <div className={cn("h-0.5 w-full bg-gradient-to-r from-primary/60 via-cyan-500/40 to-transparent",
                  agent.status === "draft" && "opacity-30")} />

                <div className="p-5 flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <div className={cn("w-11 h-11 rounded-2xl flex items-center justify-center shadow-glow-primary group-hover:scale-105 transition-transform",
                      agent.status === "active" ? "bg-gradient-to-br from-primary/20 to-cyan-500/20" : "bg-white/5")}>
                      <Bot className={cn("h-5.5 w-5.5", agent.status === "active" ? "text-primary" : "text-muted-foreground")} />
                    </div>
                    <span className={cn("flex items-center gap-1.5 text-[10px] font-bold px-2.5 py-1 rounded-full border uppercase tracking-wide", status.styles)}>
                      <span className={cn("w-1.5 h-1.5 rounded-full flex-shrink-0", status.dot, status.dotAnim && "animate-pulse")} />
                      {status.label}
                    </span>
                  </div>

                  <h3 className="font-bold text-base text-white group-hover:text-primary transition-colors leading-tight mb-1.5">
                    {agent.name}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed mb-4">
                    {agent.description || "Sem descrição"}
                  </p>

                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-white/5 text-muted-foreground border border-white/5 capitalize">
                      {agent.tone || "Profissional"}
                    </span>
                    <span className={cn(
                      "text-[10px] font-bold px-2 py-0.5 rounded-md border uppercase",
                      agent.complex_tasks ? "bg-purple-500/10 text-purple-400 border-purple-500/20" : "bg-primary/10 text-primary border-primary/20"
                    )}>
                      {agent.complex_tasks ? "Gemini Pro" : "Flash"}
                    </span>
                    {(agent.conversations_count || 0) > 0 && (
                      <span className="flex items-center gap-1 text-[10px] text-muted-foreground ml-auto">
                        <Activity className="h-3 w-3" />
                        {agent.conversations_count}
                      </span>
                    )}
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="border-t border-white/5 px-4 py-3 flex items-center gap-2">
                  <Link href={`/app/agents/${agent.id}`} className="flex-1">
                    <Button size="sm" variant="outline"
                      className="w-full h-8 text-xs bg-white/3 border-white/10 hover:border-primary/40 hover:bg-primary/5 hover:text-primary text-muted-foreground transition-all gap-1.5">
                      <Settings2 className="h-3.5 w-3.5" /> Configurar
                    </Button>
                  </Link>
                  <Button
                    size="sm"
                    onClick={() => handleCopyLink(agent.id)}
                    className="h-8 px-3 bg-white/5 border border-white/10 hover:bg-primary/10 hover:border-primary/30 hover:text-primary text-muted-foreground transition-all text-xs gap-1.5"
                  >
                    {copied ? <CheckCheck className="h-3.5 w-3.5 text-green-400" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? "Copiado!" : "Link"}
                  </Button>
                </div>
              </div>
            );
          })}

          {/* Add CTA */}
          <Link href="/app/agents/new" className="glass rounded-2xl border border-dashed border-white/10 hover:border-primary/40 transition-all group flex flex-col items-center justify-center p-10 text-center min-h-[240px]">
            <div className="w-12 h-12 rounded-2xl bg-primary/5 border border-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:border-primary/30 transition-all">
              <Plus className="h-6 w-6 text-primary/50 group-hover:text-primary transition-colors" />
            </div>
            <p className="font-semibold text-muted-foreground group-hover:text-white transition-colors text-sm">Adicionar Agente</p>
            <p className="text-xs text-muted-foreground/60 mt-1">Novo funcionário digital</p>
          </Link>
        </div>
      )}
    </div>
  );
}
