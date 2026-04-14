import { projects, projectStatuses } from "@/data/mockData";
import { StatusBadge } from "@/components/ui/status-badge";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useState } from "react";

export default function AdminProjects() {
  const [search, setSearch] = useState("");
  const filtered = projects.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.client.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold tracking-tight">Projetos</h1>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Buscar projetos..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9" />
        </div>
      </div>
      <div className="glass rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-4 font-medium text-muted-foreground">Projeto</th>
                <th className="text-left p-4 font-medium text-muted-foreground hidden md:table-cell">Cliente</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Progresso</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Status</th>
                <th className="text-left p-4 font-medium text-muted-foreground hidden lg:table-cell">Responsável</th>
                <th className="text-left p-4 font-medium text-muted-foreground hidden md:table-cell">Prazo</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => {
                const status = projectStatuses[p.status];
                return (
                  <tr key={p.id} className="border-b border-border/50 hover:bg-secondary/30 transition-colors cursor-pointer">
                    <td className="p-4">
                      <p className="font-medium">{p.name}</p>
                      <p className="text-xs text-muted-foreground md:hidden">{p.client}</p>
                    </td>
                    <td className="p-4 hidden md:table-cell text-muted-foreground">{p.client}</td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 rounded-full bg-secondary">
                          <div className="h-1.5 rounded-full bg-gradient-primary" style={{ width: `${p.progress}%` }} />
                        </div>
                        <span className="text-xs font-mono">{p.progress}%</span>
                      </div>
                    </td>
                    <td className="p-4">{status && <StatusBadge label={status.label} color={status.color} />}</td>
                    <td className="p-4 hidden lg:table-cell text-muted-foreground">{p.responsible}</td>
                    <td className="p-4 hidden md:table-cell text-muted-foreground">{p.deadline}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
