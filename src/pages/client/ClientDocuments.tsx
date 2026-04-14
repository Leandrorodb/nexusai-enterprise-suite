import { Files, FileText, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

const docs = [
  { id: "1", name: "Proposta Comercial â€” Agente SDR.pdf", type: "Proposta", date: "02 Abr 2026", size: "1.2 MB" },
  { id: "2", name: "Escopo Técnico â€” Pré-Vendas.pdf", type: "Escopo", date: "04 Abr 2026", size: "890 KB" },
  { id: "3", name: "Guia de Uso â€” Painel de Métricas.pdf", type: "Guia", date: "09 Abr 2026", size: "2.1 MB" },
];

export default function ClientDocuments() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Documentos</h1>
      <div className="space-y-3">
        {docs.map(d => (
          <div key={d.id} className="glass rounded-xl p-5 flex items-center justify-between hover:border-primary/20 transition-all">
            <div className="flex items-center gap-4">
              <div className="p-2 rounded-lg bg-primary/10"><FileText className="h-5 w-5 text-primary" /></div>
              <div>
                <p className="font-medium text-sm">{d.name}</p>
                <p className="text-xs text-muted-foreground">{d.type} Â· {d.date} Â· {d.size}</p>
              </div>
            </div>
            <Button variant="ghost" size="sm"><Download className="h-4 w-4" /></Button>
          </div>
        ))}
      </div>
    </div>
  );
}
