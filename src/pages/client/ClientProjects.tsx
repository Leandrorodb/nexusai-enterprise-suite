import { projects, projectStatuses } from "@/data/mockData";
import { StatusBadge } from "@/components/ui/status-badge";

const clientProjects = projects.filter(p => p.client === "Grupo Ascend");

export default function ClientProjects() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Projetos</h1>
      <div className="space-y-4">
        {clientProjects.map(p => {
          const status = projectStatuses[p.status];
          return (
            <div key={p.id} className="glass rounded-xl p-6 hover:border-primary/20 transition-all">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-semibold mb-1">{p.name}</h3>
                  <p className="text-sm text-muted-foreground">{p.solution} Â· Responsável: {p.responsible}</p>
                </div>
                {status && <StatusBadge label={status.label} color={status.color} />}
              </div>
              <div className="mt-4 flex items-center gap-4">
                <div className="flex-1">
                  <div className="h-2 rounded-full bg-secondary">
                    <div className="h-2 rounded-full bg-gradient-primary transition-all" style={{ width: `${p.progress}%` }} />
                  </div>
                </div>
                <span className="text-sm font-medium">{p.progress}%</span>
              </div>
              <div className="mt-3 flex gap-4 text-xs text-muted-foreground">
                <span>Prazo: {p.deadline}</span>
                <span>Prioridade: {p.priority}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
