import { Globe, FileText, MessageSquare, HelpCircle, Star } from "lucide-react";

const sections = [
  { icon: Globe, title: "Hero & Página Inicial", desc: "Headline, subheadline, CTAs e indicadores de confiança." },
  { icon: FileText, title: "Soluções", desc: "Descrições, benefícios e preços dos agentes disponíveis." },
  { icon: MessageSquare, title: "Depoimentos", desc: "Gerenciar depoimentos e provas sociais exibidas no site." },
  { icon: HelpCircle, title: "FAQ", desc: "Perguntas frequentes exibidas na página inicial." },
  { icon: Star, title: "Segmentos", desc: "Nichos de mercado atendidos e suas descrições." },
];

export default function AdminContent() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Conteúdo do Site</h1>
      <p className="text-sm text-muted-foreground">Gerencie os conteúdos exibidos nas páginas públicas.</p>
      <div className="space-y-3">
        {sections.map((s, i) => (
          <div key={i} className="glass rounded-xl p-5 flex items-center justify-between hover:border-primary/20 transition-all cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="p-2 rounded-lg bg-primary/10"><s.icon className="h-5 w-5 text-primary" /></div>
              <div>
                <p className="font-medium text-sm">{s.title}</p>
                <p className="text-xs text-muted-foreground">{s.desc}</p>
              </div>
            </div>
            <span className="text-xs text-primary font-medium">Editar â†’</span>
          </div>
        ))}
      </div>
    </div>
  );
}
