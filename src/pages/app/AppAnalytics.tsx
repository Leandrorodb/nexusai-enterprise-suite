"use client";
import { useCompanyData } from "@/hooks/useCompanyData";
import {
  BarChart3, MessageSquare, Bot, TrendingUp, Clock, Star,
  ArrowUpRight, ArrowDownRight, Zap, Filter, Download
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  RadialBarChart, RadialBar, Cell
} from "recharts";

const DAILY_DATA = [
  { day: "1 Abr", interacoes: 42, resolucoes: 39, leads: 12 },
  { day: "2 Abr", interacoes: 65, resolucoes: 61, leads: 18 },
  { day: "3 Abr", interacoes: 58, resolucoes: 52, leads: 14 },
  { day: "4 Abr", interacoes: 80, resolucoes: 77, leads: 22 },
  { day: "5 Abr", interacoes: 73, resolucoes: 68, leads: 19 },
  { day: "6 Abr", interacoes: 91, resolucoes: 88, leads: 28 },
  { day: "7 Abr", interacoes: 88, resolucoes: 82, leads: 25 },
  { day: "8 Abr", interacoes: 70, resolucoes: 64, leads: 17 },
  { day: "9 Abr", interacoes: 95, resolucoes: 91, leads: 31 },
  { day: "10 Abr", interacoes: 110, resolucoes: 104, leads: 35 },
  { day: "11 Abr", interacoes: 102, resolucoes: 97, leads: 30 },
  { day: "12 Abr", interacoes: 88, resolucoes: 82, leads: 24 },
  { day: "13 Abr", interacoes: 128, resolucoes: 122, leads: 42 },
  { day: "14 Abr", interacoes: 141, resolucoes: 135, leads: 48 },
];

const AGENTS_PERF = [
  { name: "Comercial", conversations: 241, resolved: 94, avgTime: "1m 42s", score: 4.8 },
  { name: "Suporte", conversations: 178, resolved: 88, avgTime: "3m 10s", score: 4.6 },
  { name: "Triagem", conversations: 132, resolved: 98, avgTime: "0m 55s", score: 4.9 },
  { name: "Financeiro", conversations: 97, resolved: 91, avgTime: "2m 20s", score: 4.7 },
];

const TOP_QUESTIONS = [
  { question: "Quais são os planos disponíveis?", count: 84 },
  { question: "Como funciona o período de teste?", count: 61 },
  { question: "Posso integrar com meu CRM?", count: 47 },
  { question: "Como treinar o agente?", count: 38 },
  { question: "Tempo de resposta médio?", count: 29 },
];

const SATISFACTION_DATA = [
  { name: "5 estrelas", value: 68, fill: "hsl(210 100% 56%)" },
  { name: "4 estrelas", value: 22, fill: "hsl(185 80% 55%)" },
  { name: "3 estrelas", value: 7, fill: "hsl(45 100% 60%)" },
  { name: "1-2 estrelas", value: 3, fill: "hsl(0 70% 55%)" },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card/95 backdrop-blur-md border border-white/10 rounded-xl px-4 py-3 shadow-elevated text-sm">
        {label && <p className="text-muted-foreground text-xs mb-2 font-medium">{label}</p>}
        {payload.map((p: any, i: number) => (
          <div key={i} className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ background: p.color || p.fill }} />
            <span className="text-muted-foreground capitalize">
              {p.name === "interacoes" ? "Interações" : p.name === "resolucoes" ? "Resoluções" : p.name === "leads" ? "Leads" : p.name}:
            </span>
            <span className="font-bold text-white ml-1">{p.value}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const PERIODS = ["7 dias", "14 dias", "30 dias"];

export default function AppAnalytics() {
  const { company } = useCompanyData();
  const [period, setPeriod] = useState("14 dias");

  const kpis = [
    { label: "Total de Interações", value: "648", delta: "+18%", positive: true, icon: MessageSquare, color: "text-primary", bg: "bg-primary/10" },
    { label: "Taxa de Resolução", value: "93%", delta: "+4%", positive: true, icon: TrendingUp, color: "text-green-400", bg: "bg-green-500/10" },
    { label: "Tempo Médio de Resposta", value: "1m 58s", delta: "-12%", positive: true, icon: Clock, color: "text-cyan-400", bg: "bg-cyan-500/10" },
    { label: "Satisfação Média", value: "4.8 ★", delta: "+0.2", positive: true, icon: Star, color: "text-yellow-400", bg: "bg-yellow-500/10" },
  ];

  const agentBarData = AGENTS_PERF.map(a => ({ name: a.name, value: a.conversations }));

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Analytics de Performance</h1>
          <p className="text-muted-foreground mt-1 text-sm">Inteligência operacional em tempo real dos seus agentes</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 p-1 rounded-xl bg-white/5 border border-white/10">
            {PERIODS.map(p => (
              <button key={p} onClick={() => setPeriod(p)}
                className={cn("px-3 py-1.5 rounded-lg text-xs font-semibold transition-all",
                  period === p ? "bg-white/10 text-white" : "text-muted-foreground hover:text-white")}>
                {p}
              </button>
            ))}
          </div>
          <Button variant="outline" size="sm" className="bg-white/5 border-white/10 hover:bg-white/10 text-muted-foreground hover:text-white gap-2 h-9">
            <Download className="h-3.5 w-3.5" /> Exportar
          </Button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map(k => (
          <div key={k.label} className="glass rounded-2xl p-5 border border-white/5 group hover:border-white/10 transition-all">
            <div className="flex items-start justify-between mb-4">
              <div className={cn("p-2.5 rounded-xl", k.bg)}>
                <k.icon className={cn("h-5 w-5", k.color)} />
              </div>
              <span className={cn("flex items-center gap-0.5 text-xs font-semibold",
                k.positive ? "text-green-400" : "text-red-400")}>
                {k.positive ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
                {k.delta}
              </span>
            </div>
            <p className="text-3xl font-bold text-white tracking-tight">{k.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{k.label}</p>
          </div>
        ))}
      </div>

      {/* Main Charts Row */}
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Area Chart — Volume */}
        <div className="lg:col-span-8 glass rounded-2xl p-6 border border-white/5">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold text-white">Volume de Interações e Resoluções</h3>
              <p className="text-xs text-muted-foreground mt-0.5">Últimos 14 dias</p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5 text-primary"><span className="w-2 h-2 rounded-full bg-primary" /> Interações</span>
              <span className="flex items-center gap-1.5 text-green-400"><span className="w-2 h-2 rounded-full bg-green-400" /> Resoluções</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={DAILY_DATA} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="analyticsInteracoes" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(210 100% 56%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(210 100% 56%)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="analyticsResolucoes" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(142 71% 45%)" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="hsl(142 71% 45%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 30% 16%)" vertical={false} />
              <XAxis dataKey="day" tick={{ fill: "hsl(215 20% 45%)", fontSize: 10 }} axisLine={false} tickLine={false} interval={2} />
              <YAxis tick={{ fill: "hsl(215 20% 45%)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="interacoes" stroke="hsl(210 100% 56%)" strokeWidth={2} fill="url(#analyticsInteracoes)" dot={false} activeDot={{ r: 4, fill: "hsl(210 100% 56%)", stroke: "hsl(222 47% 6%)", strokeWidth: 2 }} />
              <Area type="monotone" dataKey="resolucoes" stroke="hsl(142 71% 45%)" strokeWidth={2} fill="url(#analyticsResolucoes)" dot={false} activeDot={{ r: 4, fill: "hsl(142 71% 45%)", stroke: "hsl(222 47% 6%)", strokeWidth: 2 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Top Questions */}
        <div className="lg:col-span-4 glass rounded-2xl p-6 border border-white/5">
          <h3 className="font-semibold text-white mb-1">Top Perguntas</h3>
          <p className="text-xs text-muted-foreground mb-5">Mais recebidas pelos agentes</p>
          <div className="space-y-4">
            {TOP_QUESTIONS.map((q, i) => (
              <div key={i} className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-[11px] font-bold text-primary/60 flex-shrink-0">#{i + 1}</span>
                    <p className="text-xs text-foreground truncate">{q.question}</p>
                  </div>
                  <span className="text-[10px] font-bold text-muted-foreground flex-shrink-0">{q.count}x</span>
                </div>
                <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-primary rounded-full transition-all duration-700"
                    style={{ width: `${(q.count / TOP_QUESTIONS[0].count) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Second Row: Agent Bar + Satisfaction */}
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Agent Bar Chart */}
        <div className="lg:col-span-7 glass rounded-2xl p-6 border border-white/5">
          <h3 className="font-semibold text-white mb-1">Conversas por Agente</h3>
          <p className="text-xs text-muted-foreground mb-5">Distribuição de volume nos últimos 14 dias</p>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={agentBarData} margin={{ top: 0, right: 0, left: -25, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 30% 16%)" horizontal vertical={false} />
              <XAxis dataKey="name" tick={{ fill: "hsl(215 20% 45%)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "hsl(215 20% 45%)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                {agentBarData.map((_, index) => (
                  <Cell key={index} fill={`hsl(210 100% ${56 - index * 5}%)`} fillOpacity={0.85} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Satisfaction Breakdown */}
        <div className="lg:col-span-5 glass rounded-2xl p-6 border border-white/5">
          <h3 className="font-semibold text-white mb-1">Distribuição de Satisfação</h3>
          <p className="text-xs text-muted-foreground mb-4">CSAT dos últimos 14 dias</p>
          <div className="space-y-3">
            {SATISFACTION_DATA.map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="text-xs text-muted-foreground w-20 flex-shrink-0">{item.name}</span>
                <div className="flex-1 h-3 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${item.value}%`, background: item.fill, opacity: 0.8 }} />
                </div>
                <span className="text-xs font-bold text-white w-8 text-right">{item.value}%</span>
              </div>
            ))}
          </div>
          <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between">
            <span className="text-xs text-muted-foreground">NPS Score</span>
            <span className="text-2xl font-extrabold text-primary">78</span>
          </div>
        </div>
      </div>

      {/* Agent Performance Table */}
      <div className="glass rounded-2xl border border-white/5 overflow-hidden">
        <div className="p-6 border-b border-white/5 flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-white">Performance Detalhada por Agente</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Métricas dos últimos 14 dias</p>
          </div>
          <span className="text-[11px] font-semibold px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-muted-foreground">
            {AGENTS_PERF.length} agentes
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5">
                {["Agente", "Conversas", "Resolução", "Tempo Médio", "CSAT"].map(h => (
                  <th key={h} className={cn("px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider",
                    h === "Agente" ? "text-left" : "text-right")}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {AGENTS_PERF.map((agent, i) => (
                <tr key={i} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
                        <Bot className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-white text-sm">{agent.name}</p>
                        <div className="flex items-center gap-1 mt-0.5">
                          <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                          <span className="text-[10px] text-green-400">Online</span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right font-bold text-white">{agent.conversations}</td>
                  <td className="px-6 py-4 text-right">
                    <span className={cn("text-xs font-bold px-2.5 py-1 rounded-lg",
                      agent.resolved >= 95 ? "bg-green-500/10 text-green-400" :
                        agent.resolved >= 85 ? "bg-blue-500/10 text-blue-400" :
                          "bg-yellow-500/10 text-yellow-400")}>
                      {agent.resolved}%
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right text-muted-foreground text-sm">{agent.avgTime}</td>
                  <td className="px-6 py-4 text-right">
                    <span className="flex items-center justify-end gap-1 text-yellow-400 font-bold text-sm">
                      <Star className="h-3.5 w-3.5 fill-yellow-400" />
                      {agent.score}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
