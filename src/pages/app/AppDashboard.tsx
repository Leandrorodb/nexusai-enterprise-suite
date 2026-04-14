"use client";

import { useCompanyData } from "@/hooks/useCompanyData";
import { useAuth } from "@/contexts/AuthContext";
import { db } from "@/lib/firebase/firebase";
import { collection, query, where, getCountFromServer } from "firebase/firestore";
import { useQuery } from "@tanstack/react-query";
import { getModeById, getModeColor } from "@/lib/modes";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend
} from "recharts";
import {
  Bot, MessageSquare, Users, FileText, Zap, Sparkles, Activity,
  CheckCircle2, Clock, ArrowRight, TrendingUp
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { cn } from "@/lib/utils";

// Seeded realistic data for demo
const AREA_DATA = [
  { day: "1 Abr", interacoes: 42, leads: 12 },
  { day: "2 Abr", interacoes: 65, leads: 18 },
  { day: "3 Abr", interacoes: 58, leads: 14 },
  { day: "4 Abr", interacoes: 80, leads: 22 },
  { day: "5 Abr", interacoes: 73, leads: 19 },
  { day: "6 Abr", interacoes: 91, leads: 28 },
  { day: "7 Abr", interacoes: 88, leads: 25 },
  { day: "8 Abr", interacoes: 70, leads: 17 },
  { day: "9 Abr", interacoes: 95, leads: 31 },
  { day: "10 Abr", interacoes: 110, leads: 35 },
  { day: "11 Abr", interacoes: 102, leads: 30 },
  { day: "12 Abr", interacoes: 88, leads: 24 },
  { day: "13 Abr", interacoes: 128, leads: 42 },
  { day: "14 Abr", interacoes: 141, leads: 48 },
];

const AGENT_BAR_DATA = [
  { name: "Assistente Comercial", conversas: 241, resolucao: 94 },
  { name: "Suporte Técnico", conversas: 178, resolucao: 88 },
  { name: "Triagem", conversas: 132, resolucao: 98 },
  { name: "Financeiro", conversas: 97, resolucao: 91 },
];

const CHANNEL_PIE = [
  { name: "Web", value: 42, color: "hsl(210 100% 56%)" },
  { name: "WhatsApp", value: 31, color: "hsl(142 71% 45%)" },
  { name: "Email", value: 18, color: "hsl(185 80% 55%)" },
  { name: "API", value: 9, color: "hsl(270 70% 60%)" },
];

// Custom Tooltip
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card/95 backdrop-blur-md border border-white/10 rounded-xl px-4 py-3 shadow-elevated text-sm">
        <p className="text-muted-foreground text-xs mb-2 font-medium">{label}</p>
        {payload.map((p: any, i: number) => (
          <div key={i} className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ background: p.color }} />
            <span className="text-muted-foreground capitalize">{p.name === "interacoes" ? "Interações" : p.name === "leads" ? "Leads" : p.name}:</span>
            <span className="font-bold text-white ml-1">{p.value}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function AppDashboard() {
  const { profile, currentMembership } = useAuth();
  const { company, companyId } = useCompanyData();

  const rawModeId = (company as any)?.mode_id || (company as any)?.mode?.id || "geral";
  const modeConfig = getModeById(rawModeId);

  const { data: agentCount = 0 } = useQuery({
    queryKey: ["agent-count", companyId],
    queryFn: async () => {
      if (!companyId) return 0;
      try {
        const snap = await getCountFromServer(query(collection(db, "agents"), where("company_id", "==", companyId)));
        return snap.data().count;
      } catch { return 0; }
    },
    enabled: !!companyId,
  });

  const { data: conversationCount = 0 } = useQuery({
    queryKey: ["conversation-count", companyId],
    queryFn: async () => {
      if (!companyId) return 0;
      try {
        const snap = await getCountFromServer(query(collection(db, "conversations"), where("company_id", "==", companyId)));
        return snap.data().count;
      } catch { return 0; }
    },
    enabled: !!companyId,
  });

  const { data: contactCount = 0 } = useQuery({
    queryKey: ["contact-count", companyId],
    queryFn: async () => {
      if (!companyId) return 0;
      try {
        const snap = await getCountFromServer(query(collection(db, "contacts"), where("company_id", "==", companyId)));
        return snap.data().count;
      } catch { return 0; }
    },
    enabled: !!companyId,
  });

  const { data: documentCount = 0 } = useQuery({
    queryKey: ["document-count", companyId],
    queryFn: async () => {
      if (!companyId) return 0;
      try {
        const snap = await getCountFromServer(query(collection(db, "documents"), where("company_id", "==", companyId)));
        return snap.data().count;
      } catch { return 0; }
    },
    enabled: !!companyId,
  });

  const realStats = [
    { label: modeConfig.terminology.contacts, value: contactCount, icon: Users, href: "/app/contacts", color: "text-cyan-400", grad: "from-cyan-500/20" },
    { label: modeConfig.terminology.conversations, value: conversationCount, icon: MessageSquare, href: "/app/conversations", color: "text-primary", grad: "from-primary/20" },
    { label: "Agentes Ativos", value: agentCount, icon: Bot, href: "/app/agents", color: "text-purple-400", grad: "from-purple-500/20" },
    { label: modeConfig.terminology.documents, value: documentCount, icon: FileText, href: "/app/documents", color: "text-green-400", grad: "from-green-500/20" },
  ];

  const onboardingChecklist = [
    { label: "Configurar workspace da empresa", done: true },
    { label: `Selecionar modo (${modeConfig.name})`, done: !!company?.mode_id },
    { label: "Criar primeiro Agente Autônomo", done: agentCount > 0 },
    { label: "Fazer upload na Base de Conhecimento", done: documentCount > 0 },
    { label: "Executar primeira simulação de chat", done: conversationCount > 0 },
  ];
  const progress = Math.round((onboardingChecklist.filter(c => c.done).length / onboardingChecklist.length) * 100);
  const ModeIcon = modeConfig.icon;

  return (
    <div className="space-y-8 pb-16">

      {/* Hero Header */}
      <div className="relative p-8 rounded-3xl overflow-hidden border border-white/5"
        style={{ background: "linear-gradient(135deg, hsl(222 44% 9%) 0%, hsl(222 44% 7%) 100%)" }}>
        <div className="absolute inset-0 bg-gradient-to-r from-primary/8 via-transparent to-transparent pointer-events-none" />
        <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-primary/5 blur-[100px] pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-4 flex-wrap">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold">
                <Sparkles className="h-3.5 w-3.5" />
                Workspace Operacional
              </div>
              {modeConfig.id !== "geral" && (
                <div className={cn("inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-semibold", modeConfig.color, modeConfig.bg, modeConfig.border)}>
                  <ModeIcon className="h-3.5 w-3.5" />
                  {modeConfig.emoji} {modeConfig.name} — {modeConfig.subtitle}
                </div>
              )}
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white mb-2">
              Bom dia, {profile?.full_name?.split(' ')[0] || "Administrador"}.
            </h1>
            <p className="text-muted-foreground max-w-xl text-sm leading-relaxed">
              Painel central do <span className="text-foreground font-semibold">{company?.name || "seu workspace"}</span>. Sistema operacional — todos os agentes online e prontos.
            </p>
          </div>
          <div className="shrink-0 flex gap-3">
            <Link href="/app/analytics">
              <Button variant="outline" className="bg-white/5 border-white/10 hover:bg-white/10 text-muted-foreground hover:text-white gap-2">
                <TrendingUp className="h-4 w-4" /> Analytics
              </Button>
            </Link>
            <Link href="/app/agents/new">
              <Button className="bg-gradient-primary shadow-glow-primary hover:scale-[1.02] transition-transform text-white font-semibold px-6">
                <Zap className="mr-2 h-4 w-4" /> Novo Agente
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Real KPI Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {realStats.map(s => (
          <Link key={s.label} href={s.href} className="group">
            <div className="glass rounded-2xl p-5 border border-white/5 group-hover:border-white/10 group-hover:-translate-y-0.5 transition-all">
              <div className="flex items-start justify-between mb-4">
                <div className={cn("p-2.5 rounded-xl bg-gradient-to-br to-transparent", s.grad)}>
                  <s.icon className={cn("h-5 w-5", s.color)} />
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground/30 group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
              </div>
              <p className="text-3xl font-bold text-white tracking-tight leading-none mb-2">{s.value}</p>
              <p className="text-xs font-medium text-muted-foreground">{s.label}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Area Chart — Interações */}
        <div className="lg:col-span-8 glass rounded-2xl p-6 border border-white/5">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold text-white">Volume de Interações & Leads</h3>
              <p className="text-xs text-muted-foreground mt-0.5">Últimos 14 dias</p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5 text-primary"><span className="w-2.5 h-2.5 rounded-full bg-primary" /> Interações</span>
              <span className="flex items-center gap-1.5 text-cyan-400"><span className="w-2.5 h-2.5 rounded-full bg-cyan-400" /> Leads</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={AREA_DATA} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="gradInteracoes" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(210 100% 56%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(210 100% 56%)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradLeads" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(185 80% 55%)" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="hsl(185 80% 55%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 30% 16%)" vertical={false} />
              <XAxis dataKey="day" tick={{ fill: "hsl(215 20% 45%)", fontSize: 11 }} axisLine={false} tickLine={false} interval={2} />
              <YAxis tick={{ fill: "hsl(215 20% 45%)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="interacoes" stroke="hsl(210 100% 56%)" strokeWidth={2} fill="url(#gradInteracoes)" dot={false} activeDot={{ r: 5, fill: "hsl(210 100% 56%)", stroke: "hsl(222 47% 6%)", strokeWidth: 2 }} />
              <Area type="monotone" dataKey="leads" stroke="hsl(185 80% 55%)" strokeWidth={2} fill="url(#gradLeads)" dot={false} activeDot={{ r: 5, fill: "hsl(185 80% 55%)", stroke: "hsl(222 47% 6%)", strokeWidth: 2 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart — Canais */}
        <div className="lg:col-span-4 glass rounded-2xl p-6 border border-white/5">
          <h3 className="font-semibold text-white mb-1">Distribuição por Canal</h3>
          <p className="text-xs text-muted-foreground mb-4">Período atual</p>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={CHANNEL_PIE} cx="50%" cy="50%" innerRadius={45} outerRadius={72} paddingAngle={3} dataKey="value">
                {CHANNEL_PIE.map((entry, index) => (
                  <Cell key={index} fill={entry.color} opacity={0.85} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-3">
            {CHANNEL_PIE.map((c, i) => (
              <div key={i} className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="w-2 h-2 rounded-full" style={{ background: c.color }} />
                  {c.name}
                </span>
                <span className="text-xs font-bold text-white">{c.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Agent Bar Chart + Quick Actions */}
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Bar Chart — Agentes */}
        <div className="lg:col-span-7 glass rounded-2xl p-6 border border-white/5">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold text-white">Performance por Agente</h3>
              <p className="text-xs text-muted-foreground mt-0.5">Conversas nos últimos 14 dias</p>
            </div>
            <Link href="/app/analytics">
              <Button variant="ghost" size="sm" className="text-xs text-muted-foreground hover:text-white h-8 gap-1">
                Ver tudo <ArrowRight className="h-3 w-3" />
              </Button>
            </Link>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={AGENT_BAR_DATA} margin={{ top: 0, right: 0, left: -25, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 30% 16%)" horizontal={true} vertical={false} />
              <XAxis dataKey="name" tick={{ fill: "hsl(215 20% 45%)", fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "hsl(215 20% 45%)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="conversas" fill="hsl(210 100% 56%)" radius={[6, 6, 0, 0]} fillOpacity={0.85} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Status + Quick Actions */}
        <div className="lg:col-span-5 space-y-4">
          {/* System Status */}
          <div className="glass rounded-2xl p-5 border border-white/5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-white text-sm">Status Operacional</h3>
              <span className="flex items-center gap-1.5 text-xs text-green-400 font-semibold">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                Online
              </span>
            </div>
            <div className="space-y-2.5">
              {modeConfig.statusItems.map((item, i) => (
                <div key={i} className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">{item.label}</span>
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-white">
                    <span className={cn("w-1.5 h-1.5 rounded-full", getModeColor(item.status))} />
                    {item.value}
                  </span>
                </div>
              ))}
              <div className="flex items-center justify-between pt-1 border-t border-white/5">
                <span className="text-xs text-muted-foreground">Motor de IA</span>
                <span className="text-xs font-bold text-primary px-2 py-0.5 rounded-md bg-primary/10 border border-primary/20">Gemini</span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="glass rounded-2xl p-5 border border-white/5">
            <h3 className="font-semibold text-white text-sm mb-4">Ações Rápidas</h3>
            <div className="space-y-1.5">
              {modeConfig.quickActions.slice(0, 3).map((action, i) => (
                <Link key={i} href={action.href}>
                  <div className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-all group cursor-pointer">
                    <div className="p-1.5 rounded-lg bg-primary/10">
                      <action.icon className="h-3.5 w-3.5 text-primary" />
                    </div>
                    <span className="text-xs font-medium text-muted-foreground group-hover:text-white transition-colors">{action.label}</span>
                    <ArrowRight className="h-3 w-3 text-muted-foreground/30 group-hover:text-primary ml-auto transition-all" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Onboarding + Activity */}
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Onboarding — only show if not complete */}
        {progress < 100 && (
          <div className="lg:col-span-5 glass-strong rounded-2xl p-6 border border-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 blur-[60px] rounded-full pointer-events-none" />
            <div className="relative z-10">
              <div className="flex items-end justify-between mb-5">
                <div>
                  <h3 className="font-bold text-white">Configuração do Workspace</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">Complete para ativar toda a IA</p>
                </div>
                <span className="text-2xl font-bold text-primary">{progress}%</span>
              </div>
              <div className="w-full h-1.5 bg-black/40 rounded-full mb-5 overflow-hidden border border-white/5">
                <div className="h-full bg-gradient-primary rounded-full transition-all duration-1000 shadow-glow-primary" style={{ width: `${progress}%` }} />
              </div>
              <div className="space-y-2">
                {onboardingChecklist.map((item, i) => (
                  <div key={i} className={cn("flex items-center gap-3 p-2.5 rounded-xl", item.done ? "opacity-40" : "hover:bg-white/3")}>
                    <div className={cn("w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 border",
                      item.done ? "bg-primary/20 border-primary/50 text-primary" : "border-white/20")}>
                      {item.done ? <CheckCircle2 className="h-3 w-3" /> : <span className="text-[10px] text-muted-foreground">{i + 1}</span>}
                    </div>
                    <span className={cn("text-xs font-medium", item.done ? "line-through text-muted-foreground/50" : "text-foreground")}>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Activity Feed */}
        <div className={cn("glass rounded-2xl p-6 border border-white/5", progress < 100 ? "lg:col-span-7" : "lg:col-span-12")}>
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-primary" />
              <h3 className="font-semibold text-white">Atividade Recente</h3>
            </div>
            <Link href="/app/conversations">
              <Button variant="ghost" size="sm" className="text-xs text-muted-foreground hover:text-white h-7 gap-1">
                Ver tudo <ArrowRight className="h-3 w-3" />
              </Button>
            </Link>
          </div>
          <div className={cn("space-y-1", progress >= 100 && "grid sm:grid-cols-2 gap-1 space-y-0")}>
            {modeConfig.activityItems.map((item, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/3 transition-colors group">
                <div className="p-1.5 rounded-lg bg-white/5 flex-shrink-0">
                  <item.icon className={cn("h-3.5 w-3.5", item.color)} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-foreground leading-snug">{item.label}</p>
                  <p className="text-[10px] text-muted-foreground mt-0.5 truncate">{item.detail}</p>
                </div>
                <div className="flex items-center gap-1 text-[10px] text-muted-foreground/50 flex-shrink-0">
                  <Clock className="h-2.5 w-2.5" />
                  {item.time}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
