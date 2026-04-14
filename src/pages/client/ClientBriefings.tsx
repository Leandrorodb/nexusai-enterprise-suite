import { FileText, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/status-badge";

const briefings = [
  { id: "1", title: "Briefing â€” Agente SDR", status: "aprovado", date: "05 Abr 2026", version: "v2" },
  { id: "2", title: "Briefing â€” Agente Comercial", status: "em_analise", date: "08 Abr 2026", version: "v1" },
];

const statusMap: Record<string, { label: string; color: string }> = {
  aprovado: { label: "Aprovado", color: "bg-success/20 text-success" },
  em_analise: { label: "Em Análise", color: "bg-warning/20 text-warning" },
  rascunho: { label: "Rascunho", color: "bg-muted text-muted-foreground" },
};

export default function ClientBriefings() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Briefings</h1>
        <Button size="sm" className="bg-gradient-primary text-primary-foreground hover:opacity-90">
          <Plus className="h-4 w-4 mr-1" /> Novo Briefing
        </Button>
      </div>
      <div className="space-y-3">
        {briefings.map(b => {
          const status = statusMap[b.status];
          return (
            <div key={b.id} className="glass rounded-xl p-5 flex items-center justify-between hover:border-primary/20 transition-all">
              <div className="flex items-center gap-4">
                <div className="p-2 rounded-lg bg-primary/10"><FileText className="h-5 w-5 text-primary" /></div>
                <div>
                  <p className="font-medium text-sm">{b.title}</p>
                  <p className="text-xs text-muted-foreground">{b.date} Â· {b.version}</p>
                </div>
              </div>
              {status && <StatusBadge label={status.label} color={status.color} />}
            </div>
          );
        })}
      </div>
    </div>
  );
}
