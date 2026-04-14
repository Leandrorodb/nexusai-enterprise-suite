import { leads, leadStatuses } from "@/data/mockData";
import { StatusBadge } from "@/components/ui/status-badge";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useState } from "react";

export default function AdminLeads() {
  const [search, setSearch] = useState("");
  const filtered = leads.filter(l =>
    l.name.toLowerCase().includes(search.toLowerCase()) ||
    l.company.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold tracking-tight">Leads</h1>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Buscar leads..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9" />
        </div>
      </div>
      <div className="glass rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-4 font-medium text-muted-foreground">Nome</th>
                <th className="text-left p-4 font-medium text-muted-foreground hidden md:table-cell">Empresa</th>
                <th className="text-left p-4 font-medium text-muted-foreground hidden lg:table-cell">Segmento</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Score</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Status</th>
                <th className="text-left p-4 font-medium text-muted-foreground hidden lg:table-cell">Origem</th>
                <th className="text-left p-4 font-medium text-muted-foreground hidden md:table-cell">Data</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(l => {
                const status = leadStatuses[l.status];
                return (
                  <tr key={l.id} className="border-b border-border/50 hover:bg-secondary/30 transition-colors cursor-pointer">
                    <td className="p-4">
                      <p className="font-medium">{l.name}</p>
                      <p className="text-xs text-muted-foreground md:hidden">{l.company}</p>
                    </td>
                    <td className="p-4 hidden md:table-cell text-muted-foreground">{l.company}</td>
                    <td className="p-4 hidden lg:table-cell text-muted-foreground">{l.segment}</td>
                    <td className="p-4">
                      <span className={`font-mono font-semibold ${l.score >= 80 ? "text-success" : l.score >= 60 ? "text-warning" : "text-muted-foreground"}`}>
                        {l.score}
                      </span>
                    </td>
                    <td className="p-4">{status && <StatusBadge label={status.label} color={status.color} />}</td>
                    <td className="p-4 hidden lg:table-cell text-muted-foreground">{l.source}</td>
                    <td className="p-4 hidden md:table-cell text-muted-foreground">{l.createdAt}</td>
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
