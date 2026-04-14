import { StatCard } from "@/components/ui/stat-card";
import { FolderOpen, CheckCircle2, Clock, AlertTriangle, ArrowRight } from "lucide-react";
import { projects } from "@/data/mockData";
import { StatusBadge } from "@/components/ui/status-badge";
import { projectStatuses } from "@/data/mockData";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const clientProjects = projects.filter(p => p.client === "Grupo Ascend");

const checklist = [
  { label: "Dados da empresa completos", done: true },
  { label: "Briefing enviado", done: true },
  { label: "Reunião de kickoff realizada", done: true },
  { label: "Acesso às ferramentas liberado", done: false },
  { label: "Primeiro agente em teste", done: false },
];

const updates = [
  { date: "10 Abr", text: "Agente SDR configurado e em testes finais." },
  { date: "08 Abr", text: "Briefing aprovado pela equipe técnica." },
  { date: "05 Abr", text: "Reunião de kickoff realizada com sucesso." },
  { date: "01 Abr", text: "Conta ativada. Bem-vindo à NexusAI!" },
];

export default function ClientDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight mb-1">Bem-vindo, Fernanda</h1>
        <p className="text-muted-foreground text-sm">Acompanhe o andamento dos seus projetos e automações.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Projetos Ativos" value={clientProjects.length} icon={FolderOpen} />
        <StatCard title="Agentes Operando" value={1} icon={CheckCircle2} trend={{ value: "1 novo em testes", positive: true }} />
        <StatCard title="Health Score" value="92%" icon={Clock} />
        <StatCard title="Próximo Marco" value="15 Abr" subtitle="Ativação do Agente SDR" icon={AlertTriangle} />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Projects */}
        <div className="lg:col-span-2 glass rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">Projetos</h2>
            <Link href="/cliente/projetos"><Button variant="ghost" size="sm">Ver todos <ArrowRight className="ml-1 h-3.5 w-3.5" /></Button></Link>
          </div>
          <div className="space-y-3">
            {clientProjects.map(p => {
              const status = projectStatuses[p.status];
              return (
                <div key={p.id} className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors">
                  <div>
                    <p className="text-sm font-medium">{p.name}</p>
                    <p className="text-xs text-muted-foreground">{p.solution}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-20">
                      <div className="h-1.5 rounded-full bg-secondary">
                        <div className="h-1.5 rounded-full bg-gradient-primary" style={{ width: `${p.progress}%` }} />
                      </div>
                    </div>
                    {status && <StatusBadge label={status.label} color={status.color} />}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Checklist */}
          <div className="glass rounded-xl p-5">
            <h2 className="font-semibold mb-4">Onboarding</h2>
            <div className="space-y-2.5">
              {checklist.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className={cn("w-5 h-5 rounded-full flex items-center justify-center shrink-0", item.done ? "bg-success/20" : "border border-border")}>
                    {item.done && <CheckCircle2 className="h-3.5 w-3.5 text-success" />}
                  </div>
                  <span className={cn("text-sm", item.done ? "text-muted-foreground line-through" : "text-foreground")}>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div className="glass rounded-xl p-5">
            <h2 className="font-semibold mb-4">Atualizações</h2>
            <div className="space-y-3">
              {updates.map((u, i) => (
                <div key={i} className="flex gap-3">
                  <span className="text-xs text-muted-foreground w-12 shrink-0 pt-0.5">{u.date}</span>
                  <p className="text-sm text-muted-foreground">{u.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
