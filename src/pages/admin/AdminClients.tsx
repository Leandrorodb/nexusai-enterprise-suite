import { clients } from "@/data/mockData";
import { StatusBadge } from "@/components/ui/status-badge";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useState } from "react";

const statusMap: Record<string, { label: string; color: string }> = {
  ativo: { label: "Ativo", color: "bg-success/20 text-success" },
  onboarding: { label: "Onboarding", color: "bg-primary/20 text-primary" },
  inativo: { label: "Inativo", color: "bg-muted text-muted-foreground" },
};

export default function AdminClients() {
  const [search, setSearch] = useState("");
  const filtered = clients.filter(c =>
    c.company.toLowerCase().includes(search.toLowerCase()) ||
    c.contact.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold tracking-tight">Clientes</h1>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Buscar clientes..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9" />
        </div>
      </div>
      <div className="glass rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-4 font-medium text-muted-foreground">Empresa</th>
                <th className="text-left p-4 font-medium text-muted-foreground hidden md:table-cell">Contato</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Plano</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Health</th>
                <th className="text-left p-4 font-medium text-muted-foreground hidden lg:table-cell">Projetos</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(c => {
                const status = statusMap[c.status];
                return (
                  <tr key={c.id} className="border-b border-border/50 hover:bg-secondary/30 transition-colors cursor-pointer">
                    <td className="p-4 font-medium">{c.company}</td>
                    <td className="p-4 hidden md:table-cell text-muted-foreground">{c.contact}</td>
                    <td className="p-4">
                      <span className="capitalize text-xs font-medium px-2 py-0.5 rounded-full bg-secondary">{c.plan}</span>
                    </td>
                    <td className="p-4">
                      <span className={`font-mono font-semibold ${c.healthScore >= 85 ? "text-success" : c.healthScore >= 70 ? "text-warning" : "text-destructive"}`}>
                        {c.healthScore}%
                      </span>
                    </td>
                    <td className="p-4 hidden lg:table-cell text-muted-foreground">{c.projects}</td>
                    <td className="p-4">{status && <StatusBadge label={status.label} color={status.color} />}</td>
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
