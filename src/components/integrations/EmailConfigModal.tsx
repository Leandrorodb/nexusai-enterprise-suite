import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, CheckCircle2, RefreshCw, AlertCircle } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";

interface EmailConfigModalProps {
  companyId: string;
}

export function EmailConfigModal({ companyId }: EmailConfigModalProps) {
  const [host, setHost] = useState("smtp.gmail.com");
  const [port, setPort] = useState("587");
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [isTesting, setIsTesting] = useState(false);
  const [status, setStatus] = useState<{ type: "idle" | "success" | "error", message: string }>({ type: "idle", message: "" });
  const [etherealLink, setEtherealLink] = useState<string | null>(null);
  const queryClient = useQueryClient();

  const handleTestConnection = async (forceDemo: boolean = false) => {
    if (!forceDemo && (!host || !port || !user || !pass || !from)) {
      setStatus({ type: "error", message: "Preencha todos os campos do SMTP." });
      return;
    }

    setIsTesting(true);
    setStatus({ type: "idle", message: "" });
    setEtherealLink(null);

    try {
      const payload = forceDemo 
        ? { companyId, host: "demo-ethereal", port: 587, user: "demo", pass: "demo", from: "demo", to: "demo" }
        : { companyId, host, port: Number(port), user, pass, from, to };

      const res = await fetch(`/api/integrations/email/test`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Erro ao conectar com servidor SMTP");

      setStatus({ type: "success", message: data.message });
      if (data.etherealUrl) {
         setEtherealLink(data.etherealUrl);
      }
      queryClient.invalidateQueries({ queryKey: ["integrations"] });
    } catch (err: any) {
      setStatus({ type: "error", message: err.message });
    } finally {
      setIsTesting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-xl border border-white/5 bg-white/5 flex items-start gap-3">
        <Mail className="h-5 w-5 text-primary shrink-0 mt-0.5" />
        <div>
          <h4 className="text-sm font-semibold text-white">Configuração de Servidor de E-mail</h4>
          <p className="text-xs text-muted-foreground mt-1">
            Recomendamos utilizar uma App Password (Senha de Aplicativo) exclusiva se estiver usando Gmail ou Outlook.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">SMTP Host</label>
            <Input 
              value={host} 
              onChange={e => setHost(e.target.value)}
              placeholder="smtp.gmail.com"
              className="bg-black/40 border-white/10 text-white placeholder:text-muted-foreground/30"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Porta</label>
            <Input 
              type="number"
              value={port} 
              onChange={e => setPort(e.target.value)}
              placeholder="587"
              className="bg-black/40 border-white/10 text-white placeholder:text-muted-foreground/30"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Usuário SMTP (E-mail)</label>
          <Input 
            type="email"
            value={user} 
            onChange={e => setUser(e.target.value)}
            placeholder="seu-agente@empresa.com"
            className="bg-black/40 border-white/10 text-white placeholder:text-muted-foreground/30"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Senha ou App Password</label>
          <Input 
            type="password"
            value={pass} 
            onChange={e => setPass(e.target.value)}
            placeholder="••••••••••••••••"
            className="bg-black/40 border-white/10 text-white placeholder:text-muted-foreground/30"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Remetente (From)</label>
          <Input 
            value={from} 
            onChange={e => setFrom(e.target.value)}
            placeholder="Assistente de Vendas <agente@empresa.com>"
            className="bg-black/40 border-white/10 text-white placeholder:text-muted-foreground/30"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-widest flex justify-between">
            <span>Destinatário Teste (TO)</span>
            <span className="text-[10px] lowercase text-white/30">Opcional</span>
          </label>
          <Input 
            value={to} 
            onChange={e => setTo(e.target.value)}
            placeholder="Para quem enviar... (vazio = manda pra você mesmo)"
            className="bg-black/40 border-white/10 text-white placeholder:text-muted-foreground/30"
          />
        </div>
      </div>

      {status.message && (
        <div className={`p-3 rounded-xl border text-sm flex flex-col gap-2 ${status.type === "success" ? "bg-primary/10 border-primary/20 text-primary" : "bg-destructive/10 border-destructive/20 text-destructive"}`}>
          <div className="flex items-center gap-2">
            {status.type === "success" ? <CheckCircle2 className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
            {status.message}
          </div>
          {etherealLink && (
            <a href={etherealLink} target="_blank" rel="noreferrer" className="text-white underline font-semibold mt-1 hover:text-blue-400">
               👉 Clicar aqui para ler o E-mail Fantasma Gerado
            </a>
          )}
        </div>
      )}

      <div className="pt-4 border-t border-white/5 space-y-3">
        <Button 
          onClick={() => handleTestConnection(false)} 
          disabled={isTesting}
          className="w-full bg-gradient-primary shadow-glow-primary text-white font-semibold transition-all hover:scale-[1.02]"
        >
          {isTesting ? (
            <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
          ) : (
            <Mail className="h-4 w-4 mr-2" />
          )}
          {isTesting ? "Validando SMTP..." : "Salvar e Enviar E-mail de Teste"}
        </Button>

        <Button 
          variant="outline"
          onClick={() => handleTestConnection(true)} 
          disabled={isTesting}
          className="w-full bg-white/5 hover:bg-white/10 text-muted-foreground hover:text-white border-white/10"
        >
          {isTesting ? "Gerando Caixa Oculta..." : "Gerar Teste Automático (Faz pra mim!)"}
        </Button>
      </div>
    </div>
  );
}
