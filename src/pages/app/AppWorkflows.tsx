"use client";
import { GitBranch, Zap, ArrowRight, Plus, PlayCircle, LayoutGrid, Clock, Bot, MessageSquare, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";

const WORKFLOW_TEMPLATES = [
  {
    id: "1",
    name: "Qualificação de Leads",
    description: "Captura lead → qualifica via agente → notifica vendedor em tempo real.",
    steps: ["Lead recebido", "Agente SDR qualifica", "Score calculado", "Vendedor notificado"],
    trigger: "Novo contato",
    status: "template",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    icon: "💼",
  },
  {
    id: "2",
    name: "Agendamento Automático",
    description: "Cliente solicita via chat → agente verifica agenda → confirmação enviada.",
    steps: ["Mensagem recebida", "Agente verifica disponibilidade", "Confirma horário", "Lembrete programado"],
    trigger: "Mensagem inbound",
    status: "template",
    color: "text-teal-400",
    bg: "bg-teal-500/10",
    icon: "📅",
  },
  {
    id: "3",
    name: "Follow-up Inteligente",
    description: "Agente detecta conversa inativa → reenvolve com mensagem personalizada.",
    steps: ["Silêncio detectado (24h)", "IA gera mensagem contextual", "Mensagem enviada", "Resposta monitorada"],
    trigger: "Timeout de conversa",
    status: "template",
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    icon: "🔁",
  },
  {
    id: "4",
    name: "Coleta de Documentos",
    description: "Solicita, monitora e organiza automaticamente documentos dos clientes.",
    steps: ["Necessidade identificada", "Agente solicita docs", "Checklist monitorado", "Alerta no atraso"],
    trigger: "Prazo configurado",
    status: "template",
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    icon: "📄",
  },
];

const STATS = [
  { label: "Templates disponíveis", value: "12+", icon: LayoutGrid },
  { label: "Integrações suportadas", value: "8", icon: Zap },
  { label: "Economia de tempo média", value: "14h/sem", icon: Clock },
];

export default function AppWorkflows() {
  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Workflows</h1>
          <p className="text-muted-foreground mt-1 text-sm">Automatize processos conectando agentes, ações e integrações em fluxos inteligentes</p>
        </div>
        <Button className="bg-gradient-primary shadow-glow-primary text-white font-semibold gap-2" disabled>
          <Plus className="h-4 w-4" /> Criar Workflow
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {STATS.map((s, i) => (
          <div key={i} className="glass rounded-2xl p-5 border border-white/5">
            <s.icon className="h-5 w-5 text-primary mb-3" />
            <p className="text-2xl font-bold text-white">{s.value}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Coming Soon Banner */}
      <div className="glass rounded-2xl p-6 border border-primary/20 bg-primary/5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="p-3 rounded-xl bg-primary/20 flex-shrink-0">
          <GitBranch className="h-5 w-5 text-primary" />
        </div>
        <div className="flex-1">
          <p className="font-semibold text-white">Editor Visual de Workflows — Em Breve</p>
          <p className="text-sm text-muted-foreground mt-0.5">
            O construtor visual drag-and-drop está em desenvolvimento. Por enquanto, explore os templates abaixo e ative seus primeiros fluxos em breve.
          </p>
        </div>
        <div className="flex-shrink-0">
          <span className="flex items-center gap-1.5 text-xs font-bold text-primary px-3 py-1.5 rounded-xl bg-primary/10 border border-primary/20">
            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
            Em desenvolvimento
          </span>
        </div>
      </div>

      {/* Templates */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Templates Prontos</h2>
          <span className="text-xs text-muted-foreground">{WORKFLOW_TEMPLATES.length} disponíveis</span>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {WORKFLOW_TEMPLATES.map(wf => (
            <div key={wf.id} className="glass rounded-2xl border border-white/5 hover:border-white/10 transition-all overflow-hidden group">
              <div className="p-5">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center text-lg", wf.bg)}>
                      {wf.icon}
                    </div>
                    <div>
                      <p className="font-bold text-white text-sm">{wf.name}</p>
                      <p className={cn("text-[10px] font-semibold", wf.color)}>Trigger: {wf.trigger}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-white/5 text-muted-foreground border border-white/10 uppercase">Template</span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed mb-4">{wf.description}</p>

                {/* Flow Steps Preview */}
                <div className="flex items-center gap-1.5 flex-wrap">
                  {wf.steps.map((step, i) => (
                    <div key={i} className="flex items-center gap-1">
                      <span className="text-[10px] px-2 py-1 rounded-lg bg-white/5 text-muted-foreground border border-white/5 font-medium">{step}</span>
                      {i < wf.steps.length - 1 && <ArrowRight className="h-2.5 w-2.5 text-muted-foreground/30 flex-shrink-0" />}
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/5 px-5 py-3 flex items-center gap-3">
                <Button size="sm" variant="outline" className="bg-white/5 border-white/10 hover:bg-white/10 text-muted-foreground hover:text-white h-8 gap-2 text-xs flex-1" disabled>
                  <PlayCircle className="h-3.5 w-3.5" /> Ativar Template
                </Button>
                <Button size="sm" variant="outline" className="bg-white/5 border-white/10 hover:bg-white/10 text-muted-foreground hover:text-white h-8 gap-2 text-xs" disabled>
                  <Filter className="h-3.5 w-3.5" /> Personalizar
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Use Agents CTA */}
      <div className="glass rounded-2xl p-8 border border-white/5 text-center">
        <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-5">
          <Bot className="h-7 w-7 text-primary" />
        </div>
        <h3 className="font-bold text-white text-lg mb-2">Enquanto isso, comece com os Agentes</h3>
        <p className="text-muted-foreground text-sm mb-6 max-w-md mx-auto">
          Os Agentes de IA já funcionam de forma autônoma. Configure seus primeiros agentes e já automatize os fluxos mais importantes do seu negócio.
        </p>
        <Link href="/app/agents/new">
          <Button className="bg-gradient-primary shadow-glow-primary text-white font-semibold px-6">
            <Bot className="h-4 w-4 mr-2" /> Criar Meu Primeiro Agente
          </Button>
        </Link>
      </div>
    </div>
  );
}
