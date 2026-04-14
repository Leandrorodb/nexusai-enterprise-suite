"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { db } from "@/lib/firebase/firebase";
import { collection, doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";
import { useCompanyData } from "@/hooks/useCompanyData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import {
  Bot, Save, ArrowLeft, Loader2, Sparkles, Wand2,
  ChevronDown, ChevronUp, Zap, Brain, Thermometer,
  CheckCircle2, User2, Headphones, TrendingUp
} from "lucide-react";
import Link from "next/link";
import { PlaygroundChat } from "@/components/PlaygroundChat";
import { cn } from "@/lib/utils";
import { getModeById } from "@/lib/modes";

const AGENT_TEMPLATES = [
  {
    name: "Assistente de Vendas",
    description: "Qualifica leads e agenda demos automaticamente.",
    icon: TrendingUp,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
    system_instructions: "Você é um especialista de vendas imbatível. Seu objetivo é apresentar nossos produtos de forma persuasiva, contornar objeções com empatia e encaminhar o cliente diretamente para o fechamento ou agendamento de ligação. Seja cordial, enérgico e vá direto ao ponto.",
    tone: "Persuasivo",
  },
  {
    name: "Suporte Técnico",
    description: "Resolve dúvidas técnicas e roteiriza chamados com clareza.",
    icon: Headphones,
    color: "text-green-400",
    bg: "bg-green-500/10",
    border: "border-green-500/20",
    system_instructions: "Você é um analista de suporte técnico extremamente paciente e didático. Resolva problemas seguindo passos lógicos de troubleshooting. Se não conseguir resolver, colete todos os dados técnicos e repasse o ticket para um humano de forma estruturada.",
    tone: "Profissional",
  },
  {
    name: "SDR Qualificador",
    description: "Faz perguntas estratégicas para descobrir a dor do lead.",
    icon: User2,
    color: "text-violet-400",
    bg: "bg-violet-500/10",
    border: "border-violet-500/20",
    system_instructions: "Você é um SDR (Sales Development Representative) focado em prospecção. Faça perguntas abertas para entender a dor do cliente, qualifique o orçamento e o prazo dele. Não tente vender diretamente, apenas gere curiosidade e agende uma reunião para os vendedores oficiais.",
    tone: "Amigável",
  },
];

const TONE_OPTIONS = [
  { value: "Profissional", label: "Profissional" },
  { value: "Amigável", label: "Amigável" },
  { value: "Persuasivo", label: "Persuasivo (Vendas)" },
  { value: "Técnico", label: "Especialista Técnico" },
  { value: "Empático", label: "Empático (Saúde)" },
];

export default function AgentBuilder({ agentId }: { agentId?: string }) {
  const { companyId, company } = useCompanyData();
  const modeConf = getModeById((company as any)?.mode_id || "geral");
  const router = useRouter();
  const { toast } = useToast();

  const isNew = !agentId || agentId === "new";
  const [loading, setLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(!isNew);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [charCount, setCharCount] = useState(0);

  const [agent, setAgent] = useState({
    name: "",
    description: "",
    system_instructions: "",
    tone: "Profissional",
    temperature: 0.7,
    complex_tasks: false,
    status: "active",
  });

  useEffect(() => {
    async function loadAgent() {
      if (isNew || !companyId) { setIsFetching(false); return; }
      try {
        const snap = await getDoc(doc(db, "companies", companyId, "agents", agentId));
        if (snap.exists()) setAgent(prev => ({ ...prev, ...snap.data() }));
      } catch (err) {
        console.error("Failed to load agent:", err);
      } finally {
        setIsFetching(false);
      }
    }
    loadAgent();
  }, [agentId, companyId, isNew]);

  useEffect(() => {
    setCharCount(agent.system_instructions.length);
  }, [agent.system_instructions]);

  const handleSave = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!companyId) return;
    setLoading(true);
    try {
      const actualAgentId = isNew ? ("agent_" + Date.now().toString(36)) : agentId;
      await setDoc(doc(db, "companies", companyId, "agents", actualAgentId), {
        ...agent,
        company_id: companyId,
        updated_at: serverTimestamp(),
        ...(isNew ? { created_at: serverTimestamp(), conversations_count: 0 } : {}),
      }, { merge: true });

      toast({ title: "✅ Agente salvo!", description: "O agente está online e pronto para atender." });
      if (isNew) router.push("/app/agents");
    } catch (err: any) {
      toast({ title: "Erro ao salvar", description: err.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const applyTemplate = (tpl: typeof AGENT_TEMPLATES[0]) => {
    setAgent(prev => ({ ...prev, name: tpl.name, description: tpl.description, system_instructions: tpl.system_instructions, tone: tpl.tone }));
    toast({ title: "✨ Template aplicado!", description: "Personalize as instruções conforme necessário." });
  };

  if (isFetching) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground">Carregando configurações do agente...</p>
        </div>
      </div>
    );
  }

  // Mode-specific templates if available
  const modeTemplates = modeConf.agentTemplates.map(t => ({
    ...t,
    icon: Bot,
    color: modeConf.color,
    bg: modeConf.bg,
    border: modeConf.border,
  }));

  const templates = isNew ? (modeTemplates.length > 0 ? modeTemplates : AGENT_TEMPLATES) : [];

  return (
    <div className="space-y-6 pb-16">
      {/* Breadcrumb Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <Link href="/app/agents">
            <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground hover:text-white hover:bg-white/5">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground mb-0.5">
              <span>Agentes</span>
              <span>→</span>
              <span className="text-white">{isNew ? "Novo Agente" : agent.name || "Editar"}</span>
            </div>
            <h1 className="text-xl font-bold text-white leading-none">
              {isNew ? "Criar Funcionário Digital" : `Editar: ${agent.name}`}
            </h1>
          </div>
        </div>
        <Button
          onClick={handleSave}
          disabled={loading || !agent.name || !agent.system_instructions}
          className="bg-gradient-primary shadow-glow-primary text-white font-semibold gap-2"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          {loading ? "Salvando..." : "Salvar Agente"}
        </Button>
      </div>

      {/* Templates */}
      {isNew && templates.length > 0 && (
        <div className={cn("rounded-2xl p-5 border", modeConf.bg, modeConf.border)}>
          <div className="flex items-center gap-2 mb-4">
            <Wand2 className={cn("h-4 w-4", modeConf.color)} />
            <p className="font-semibold text-white text-sm">
              Predefinições para {modeConf.name}
            </p>
            <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wide", modeConf.color, modeConf.bg, modeConf.border)}>
              {modeConf.emoji} {templates.length} templates
            </span>
          </div>
          <div className="grid sm:grid-cols-3 gap-3">
            {templates.map((tpl, i) => {
              const TplIcon = (tpl as any).icon || Bot;
              const isApplied = agent.name === tpl.name;
              return (
                <button
                  key={i}
                  onClick={() => applyTemplate(tpl as any)}
                  className={cn(
                    "glass rounded-xl p-4 text-left transition-all group border",
                    isApplied
                      ? `${modeConf.border} ${modeConf.bg} ring-1 ring-current`
                      : "border-white/5 hover:border-white/15 hover:bg-white/3"
                  )}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className={cn("p-2 rounded-lg", modeConf.bg)}>
                      <TplIcon className={cn("h-4 w-4", modeConf.color)} />
                    </div>
                    {isApplied && <CheckCircle2 className={cn("h-4 w-4", modeConf.color)} />}
                  </div>
                  <p className="font-semibold text-white text-sm mb-1">{tpl.name}</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">{tpl.description}</p>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Main Layout */}
      <div className="grid xl:grid-cols-5 gap-6">
        {/* LEFT: Form */}
        <div className="xl:col-span-3 space-y-4">
          {/* Identity */}
          <div className="glass rounded-2xl p-6 border border-white/5 space-y-5">
            <div className="flex items-center gap-2 mb-1">
              <div className="p-1.5 rounded-lg bg-primary/10">
                <Bot className="h-4 w-4 text-primary" />
              </div>
              <p className="font-semibold text-white text-sm">Identidade do Agente</p>
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-medium">Nome *</Label>
              <Input
                required
                value={agent.name}
                onChange={e => setAgent({ ...agent, name: e.target.value })}
                placeholder="Ex: Recepcionista Virtual"
                className="bg-black/20 border-white/10 focus-visible:ring-primary/50 h-11"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-medium">Descrição Curta</Label>
              <Input
                value={agent.description}
                onChange={e => setAgent({ ...agent, description: e.target.value })}
                placeholder="O que este agente faz em uma linha?"
                className="bg-black/20 border-white/10 focus-visible:ring-primary/50 h-11"
              />
            </div>
          </div>

          {/* System Instructions */}
          <div className="glass rounded-2xl p-6 border border-white/5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-primary/10">
                  <Sparkles className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-white text-sm">Instruções do Sistema</p>
                  <p className="text-[11px] text-muted-foreground">Define a personalidade, objetivos e limites da IA</p>
                </div>
              </div>
              <span className={cn("text-[10px] font-semibold px-2 py-0.5 rounded-md",
                charCount > 100 ? "text-green-400 bg-green-500/10" : "text-muted-foreground bg-white/5")}>
                {charCount} chars
              </span>
            </div>
            <Textarea
              required
              value={agent.system_instructions}
              onChange={e => setAgent({ ...agent, system_instructions: e.target.value })}
              placeholder={`Você é um ${modeConf.terminology.conversations.toLowerCase()} especializado em ${modeConf.name}. Seu objetivo é...\n\nDiretrizes:\n• Seja sempre cordial e profissional\n• Nunca forneça informações fora do seu escopo\n• Se não souber, encaminhe para um humano`}
              className="h-52 resize-none font-mono text-sm bg-black/20 border-white/10 focus-visible:ring-primary/50 leading-relaxed"
            />
            <div className="flex items-start gap-2 p-3 rounded-xl bg-primary/5 border border-primary/10">
              <Sparkles className="h-3.5 w-3.5 text-primary flex-shrink-0 mt-0.5" />
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                <span className="font-semibold text-primary">Dica:</span> Seja específico. Diga quem é o agente, o que ele pode e não pode fazer, e como deve agir em casos extremos.
              </p>
            </div>
          </div>

          {/* Tom de Voz */}
          <div className="glass rounded-2xl p-6 border border-white/5 space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-cyan-500/10">
                <Brain className="h-4 w-4 text-cyan-400" />
              </div>
              <p className="font-semibold text-white text-sm">Comportamento & Modelo</p>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Tom de Voz</Label>
                <select
                  value={agent.tone}
                  onChange={e => setAgent({ ...agent, tone: e.target.value })}
                  className="flex h-10 w-full rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-primary/50"
                >
                  {TONE_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Modelo de IA</Label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { value: false, label: "Flash", desc: "Rápido", color: "text-primary", bg: "bg-primary/10", border: "border-primary/30" },
                    { value: true, label: "Pro", desc: "Avançado", color: "text-purple-400", bg: "bg-purple-500/10", border: "border-purple-500/30" },
                  ].map(opt => (
                    <button
                      key={String(opt.value)}
                      onClick={() => setAgent({ ...agent, complex_tasks: opt.value })}
                      className={cn(
                        "p-3 rounded-xl border text-left transition-all",
                        agent.complex_tasks === opt.value
                          ? `${opt.bg} ${opt.border} ring-1 ring-current`
                          : "bg-white/3 border-white/5 hover:border-white/10"
                      )}
                    >
                      <p className={cn("text-sm font-bold", agent.complex_tasks === opt.value ? opt.color : "text-white")}>{opt.label}</p>
                      <p className="text-[10px] text-muted-foreground">{opt.desc}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Advanced */}
            <button
              onClick={() => setShowAdvanced(v => !v)}
              className="flex items-center gap-2 text-xs text-muted-foreground hover:text-white transition-colors w-full text-left"
            >
              {showAdvanced ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
              Configurações avançadas
            </button>
            {showAdvanced && (
              <div className="space-y-3 pt-2 border-t border-white/5">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                      <Thermometer className="h-3.5 w-3.5" /> Temperatura
                    </Label>
                    <span className="text-xs font-bold text-primary">{agent.temperature}</span>
                  </div>
                  <input
                    type="range" min="0" max="1" step="0.1"
                    value={agent.temperature}
                    onChange={e => setAgent({ ...agent, temperature: parseFloat(e.target.value) })}
                    className="w-full accent-primary"
                  />
                  <div className="flex justify-between text-[10px] text-muted-foreground">
                    <span>Preciso (0.0)</span>
                    <span>Criativo (1.0)</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Status</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {["active", "draft"].map(s => (
                      <button
                        key={s}
                        onClick={() => setAgent({ ...agent, status: s })}
                        className={cn(
                          "p-2.5 rounded-xl border text-center text-xs font-semibold transition-all",
                          agent.status === s
                            ? s === "active" ? "bg-green-500/10 border-green-500/30 text-green-400"
                              : "bg-yellow-500/10 border-yellow-500/30 text-yellow-400"
                            : "bg-white/3 border-white/5 text-muted-foreground hover:border-white/10"
                        )}
                      >
                        {s === "active" ? "🟢 Ativo" : "🟡 Rascunho"}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <Button
            onClick={handleSave}
            disabled={loading || !agent.name || !agent.system_instructions}
            className="w-full bg-gradient-primary shadow-glow-primary text-white font-semibold h-12 text-base"
          >
            {loading ? <Loader2 className="h-5 w-5 mr-2 animate-spin" /> : <Save className="h-5 w-5 mr-2" />}
            {loading ? "Salvando agente..." : isNew ? "Ativar Agente" : "Salvar Alterações"}
          </Button>
        </div>

        {/* RIGHT: Playground */}
        <div className="xl:col-span-2 space-y-4">
          <div className="glass rounded-2xl border border-white/5 overflow-hidden sticky top-6">
            <div className="p-4 border-b border-white/5 bg-gradient-to-r from-primary/5 to-transparent">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-primary/20 flex items-center justify-center">
                  <Zap className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">Playground</p>
                  <p className="text-[11px] text-muted-foreground">Teste em tempo real</p>
                </div>
                {agent.name && (
                  <span className="ml-auto text-[10px] font-bold px-2 py-0.5 rounded-md bg-primary/10 text-primary border border-primary/20 truncate max-w-[100px]">
                    {agent.name}
                  </span>
                )}
              </div>
            </div>
            <div className="p-4">
              {agent.system_instructions ? (
                <PlaygroundChat agentConfig={agent} />
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-4">
                    <Bot className="h-7 w-7 text-muted-foreground/40" />
                  </div>
                  <p className="text-sm font-semibold text-white mb-1">Configure as instruções</p>
                  <p className="text-xs text-muted-foreground">Preencha o System Prompt ao lado para ativar o playground.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
