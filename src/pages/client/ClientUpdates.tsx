import { MessageSquare } from "lucide-react";

const updates = [
  { id: "1", date: "10 Abr 2026", title: "Agente SDR em fase final de testes", content: "O agente de pré-vendas está configurado e passando pelos testes de qualidade. Previsão de ativação: 15 de abril.", type: "projeto" },
  { id: "2", date: "08 Abr 2026", title: "Briefing aprovado", content: "O briefing do Agente SDR foi aprovado pela equipe técnica e já está em implementação.", type: "briefing" },
  { id: "3", date: "05 Abr 2026", title: "Kickoff realizado", content: "A reunião de alinhamento foi concluída com sucesso. Próximos passos definidos no cronograma.", type: "geral" },
  { id: "4", date: "01 Abr 2026", title: "Bem-vindo à NexusAI!", content: "Sua conta foi ativada. Você pode acompanhar o andamento dos seus projetos por aqui.", type: "geral" },
];

export default function ClientUpdates() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Atualizações</h1>
      <div className="space-y-4">
        {updates.map(u => (
          <div key={u.id} className="glass rounded-xl p-5">
            <div className="flex items-start gap-4">
              <div className="p-2 rounded-lg bg-primary/10 mt-0.5"><MessageSquare className="h-4 w-4 text-primary" /></div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-medium text-sm">{u.title}</h3>
                  <span className="text-xs text-muted-foreground">{u.date}</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{u.content}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
