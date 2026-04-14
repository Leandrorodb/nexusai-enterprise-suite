import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function AdminSettings() {
  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="text-2xl font-bold tracking-tight">Configurações</h1>
      <div className="glass rounded-xl p-6 space-y-5">
        <h2 className="font-semibold">Dados da Empresa</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div><Label>Nome</Label><Input value="NexusAI" readOnly className="mt-1.5" /></div>
          <div><Label>Site</Label><Input value="www.nexusai.com.br" readOnly className="mt-1.5" /></div>
          <div><Label>E-mail</Label><Input value="contato@nexusai.com.br" readOnly className="mt-1.5" /></div>
          <div><Label>WhatsApp</Label><Input value="(11) 99999-0000" readOnly className="mt-1.5" /></div>
        </div>
      </div>
      <div className="glass rounded-xl p-6 space-y-4">
        <h2 className="font-semibold">Branding</h2>
        <p className="text-sm text-muted-foreground">Cores, logo e textos padrão podem ser configurados aqui.</p>
        <div className="flex gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-primary" title="Primária" />
          <div className="w-10 h-10 rounded-lg bg-gradient-accent" title="Accent" />
          <div className="w-10 h-10 rounded-lg bg-card border border-border" title="Card" />
        </div>
      </div>
      <div className="glass rounded-xl p-6 space-y-4">
        <h2 className="font-semibold">LGPD & Políticas</h2>
        <p className="text-sm text-muted-foreground">Links para termos de uso, política de privacidade e conformidade com LGPD estão ativos no rodapé do site.</p>
      </div>
    </div>
  );
}
