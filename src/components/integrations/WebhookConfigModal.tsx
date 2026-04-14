import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Copy, RefreshCw, Send, CheckCircle2, ShieldAlert } from "lucide-react";

interface WebhookConfigModalProps {
  apiKey: string;
  endpoint: string;
  onRegenerateKey: () => void;
  onSendTest: () => void;
  isTesting: boolean;
}

export function WebhookConfigModal({ apiKey, endpoint, onRegenerateKey, onSendTest, isTesting }: WebhookConfigModalProps) {
  const [copiedKey, setCopiedKey] = useState(false);
  const [copiedEndpoint, setCopiedEndpoint] = useState(false);

  const handleCopy = (text: string, type: "key" | "endpoint") => {
    navigator.clipboard.writeText(text);
    if (type === "key") {
      setCopiedKey(true);
      setTimeout(() => setCopiedKey(false), 2000);
    } else {
      setCopiedEndpoint(true);
      setTimeout(() => setCopiedEndpoint(false), 2000);
    }
  };

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-xl border border-warning/20 bg-warning/5 flex items-start gap-3">
        <ShieldAlert className="h-5 w-5 text-warning shrink-0 mt-0.5" />
        <div>
          <h4 className="text-sm font-semibold text-warning">Tráfego de Dados Sensível</h4>
          <p className="text-xs text-muted-foreground mt-1">Nunca compartilhe sua Webhook Secret publicamente. Se comprometida, regenere imediatamente para invalidar requisições ativas.</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Webhook Endpoint</label>
          <div className="flex items-center gap-2">
            <Input 
              value={endpoint} 
              readOnly 
              className="font-mono text-xs bg-black/40 border-white/10 text-white"
            />
            <Button 
              size="icon" 
              variant="outline" 
              onClick={() => handleCopy(endpoint, "endpoint")}
              className="shrink-0 bg-white/5 border-white/10 hover:bg-white/10"
            >
              {copiedEndpoint ? <CheckCircle2 className="h-4 w-4 text-primary" /> : <Copy className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Signature Secret</label>
          <div className="flex items-center gap-2">
            <Input 
              value={apiKey} 
              readOnly 
              type="password"
              className="font-mono text-xs bg-black/40 border-white/10 text-white"
            />
            <Button 
              size="icon" 
              variant="outline" 
              onClick={() => handleCopy(apiKey, "key")}
              className="shrink-0 bg-white/5 border-white/10 hover:bg-white/10"
            >
              {copiedKey ? <CheckCircle2 className="h-4 w-4 text-primary" /> : <Copy className="h-4 w-4" />}
            </Button>
            <Button 
              size="icon" 
              variant="outline" 
              onClick={onRegenerateKey}
              title="Regerar Secret"
              className="shrink-0 bg-white/5 border-white/10 hover:bg-white/10 hover:text-white"
            >
              <RefreshCw className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-white/5">
        <h4 className="text-sm font-semibold text-white mb-2">Simulador de Eventos</h4>
        <p className="text-xs text-muted-foreground mb-4">Dispare um payload de teste para garantir que sua rota está recebendo tráfego adequadamente.</p>
        <Button 
          onClick={onSendTest} 
          disabled={isTesting}
          className="w-full bg-gradient-to-r from-primary/20 to-primary/10 border border-primary/30 text-primary hover:bg-primary/30 hover:border-primary/50 transition-all shadow-glow-primary"
        >
          {isTesting ? (
            <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
          ) : (
            <Send className="h-4 w-4 mr-2" />
          )}
          {isTesting ? "Injetando Payload..." : "Disparar Webhook Push"}
        </Button>
      </div>
    </div>
  );
}
