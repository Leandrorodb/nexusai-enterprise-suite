import { StatCard } from "@/components/ui/stat-card";
import { Users, UserCheck, FolderOpen, TrendingUp, DollarSign, AlertTriangle, BarChart3, CheckCircle2 } from "lucide-react";
import { leads, clients, projects, projectStatuses, leadStatuses } from "@/data/mockData";
import { StatusBadge } from "@/components/ui/status-badge";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function AdminDashboard() {
  const newLeads = leads.filter(l => l.status === "novo").length;
  const qualifiedLeads = leads.filter(l => l.status === "qualificado").length;
  const activeClients = clients.filter(c => c.status === "ativo").length;
  const activeProjects = projects.filter(p => ["ativo", "implantacao", "testes"].includes(p.status)).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight mb-1">Dashboard</h1>
        <p className="text-muted-foreground text-sm">Visão geral da operação NexusAI.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Leads Novos" value={newLeads} icon={Users} trend={{ value: "+3 esta semana", positive: true }} />
        <StatCard title="Leads Qualificados" value={qualifiedLeads} icon={TrendingUp} />
        <StatCard title="Clientes Ativos" value={activeClients} icon={UserCheck} />
        <StatCard title="Projetos em Andamento" value={activeProjects} icon={FolderOpen} />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Taxa de Conversão" value="60%" icon={BarChart3} />
        <StatCard title="Ticket Médio" value="R$ 3.200" icon={DollarSign} />
        <StatCard title="MRR Estimado" value="R$ 19.200" icon={DollarSign} trend={{ value: "+12% vs mês anterior", positive: true }} />
        <StatCard title="Tarefas Críticas" value={2} icon={AlertTriangle} subtitle="2 implantações com prazo próximo" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Leads */}
        <div className="glass rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">Leads Recentes</h2>
            <Link href="/admin/leads"><Button variant="ghost" size="sm">Ver todos <ArrowRight className="ml-1 h-3.5 w-3.5" /></Button></Link>
          </div>
          <div className="space-y-2">
            {leads.slice(0, 5).map(l => {
              const status = leadStatuses[l.status];
              return (
                <div key={l.id} className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors">
                  <div>
                    <p className="text-sm font-medium">{l.name}</p>
                    <p className="text-xs text-muted-foreground">{l.company} Â· {l.segment}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono text-primary">{l.score}</span>
                    {status && <StatusBadge label={status.label} color={status.color} />}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Active Projects */}
        <div className="glass rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">Projetos em Andamento</h2>
            <Link href="/admin/projetos"><Button variant="ghost" size="sm">Ver todos <ArrowRight className="ml-1 h-3.5 w-3.5" /></Button></Link>
          </div>
          <div className="space-y-2">
            {projects.filter(p => p.status !== "descoberta").slice(0, 5).map(p => {
              const status = projectStatuses[p.status];
              return (
                <div key={p.id} className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors">
                  <div>
                    <p className="text-sm font-medium">{p.name}</p>
                    <p className="text-xs text-muted-foreground">{p.client} Â· {p.responsible}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-16">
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
      </div>
    </div>
  );
}
