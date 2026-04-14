import Link from "next/link";
import { Zap } from "lucide-react";

export function PublicFooter() {
  return (
    <footer className="border-t border-border/50 bg-gradient-hero">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="p-1.5 rounded-lg bg-gradient-primary">
                <Zap className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="text-lg font-bold">Nexus<span className="text-gradient-primary">AI</span></span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Agentes inteligentes que transformam operações empresariais com automação, escala e previsibilidade.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-3">Produto</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/solucoes" className="hover:text-foreground transition-colors">Soluções</Link></li>
              <li><Link href="/segmentos" className="hover:text-foreground transition-colors">Segmentos</Link></li>
              <li><Link href="/planos" className="hover:text-foreground transition-colors">Planos</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-3">Empresa</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/sobre" className="hover:text-foreground transition-colors">Sobre</Link></li>
              <li><Link href="/contato" className="hover:text-foreground transition-colors">Contato</Link></li>
              <li><Link href="/diagnostico" className="hover:text-foreground transition-colors">Diagnóstico</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-3">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-colors">Termos de Uso</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Política de Privacidade</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">LGPD</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border/50 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">Â© 2026 NexusAI. Todos os direitos reservados.</p>
          <p className="text-xs text-muted-foreground">Feito no Brasil ðŸ‡§ðŸ‡·</p>
        </div>
      </div>
    </footer>
  );
}
