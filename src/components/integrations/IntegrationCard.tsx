import { IntegrationStatus, IntegrationStatusBadge } from "./IntegrationStatusBadge";
import { Button } from "@/components/ui/button";
import { LucideIcon, Settings, Link2, Activity, Play, Unplug } from "lucide-react";
import { cn } from "@/lib/utils";

export interface IntegrationData {
  id: string;
  type: string;
  name: string;
  description: string;
  icon: LucideIcon;
  status: IntegrationStatus;
  lastSyncAt?: string;
  externalAccountId?: string;
}

interface IntegrationCardProps {
  data: IntegrationData;
  onConnect: () => void;
  onConfigure: () => void;
  onDisconnect: () => void;
  onTest?: () => void;
}

export function IntegrationCard({ data, onConnect, onConfigure, onDisconnect, onTest }: IntegrationCardProps) {
  const isConnected = data.status === "connected" || data.status === "error" || data.status === "reconnect_required";

  return (
    <div className={cn(
      "glass rounded-2xl p-6 border transition-all duration-300 relative group overflow-hidden",
      isConnected ? "border-primary/20" : "border-white/5 hover:border-white/10"
    )}>
      {/* Background ambient glow if connected */}
      {isConnected && (
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-[50px] rounded-full pointer-events-none" />
      )}

      <div className="flex items-start justify-between mb-4 relative z-10">
        <div className="flex items-center gap-4">
          <div className={cn(
            "p-3 rounded-xl flex items-center justify-center",
            isConnected ? "bg-gradient-to-br from-primary/20 to-transparent text-primary shadow-inner" : "bg-white/5 text-muted-foreground"
          )}>
            <data.icon className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-semibold text-lg text-white">{data.name}</h3>
            <p className="text-sm text-muted-foreground">{data.description}</p>
          </div>
        </div>
      </div>

      <div className="mt-6 mb-6 space-y-3 relative z-10">
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground font-medium">Status da Conexão</span>
          <IntegrationStatusBadge status={data.status} />
        </div>
        
        {isConnected && data.lastSyncAt && (
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground font-medium">Última Sincronização</span>
            <span className="text-xs text-foreground font-mono">{new Date(data.lastSyncAt).toLocaleString()}</span>
          </div>
        )}

        {isConnected && data.externalAccountId && (
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground font-medium">ID Conta</span>
            <span className="text-xs text-foreground font-mono truncate max-w-[150px]">{data.externalAccountId}</span>
          </div>
        )}
      </div>

      <div className="flex items-center gap-2 mt-auto pt-4 border-t border-white/5 relative z-10">
        {!isConnected ? (
          <Button 
            className="w-full bg-white/5 hover:bg-primary/20 text-white hover:text-primary border border-white/5 hover:border-primary/50 transition-all"
            onClick={onConnect}
            disabled={data.status === "connecting"}
          >
            {data.status === "connecting" ? "Autenticando..." : "Conectar Nuvem"}
          </Button>
        ) : (
          <div className="flex items-center justify-between w-full gap-2">
            <Button variant="outline" size="sm" className="flex-1 bg-black/20 border-white/10 hover:border-white/20 text-muted-foreground hover:text-white" onClick={onConfigure}>
              <Settings className="h-4 w-4 mr-2" /> Contexto
            </Button>
            {onTest && (
              <Button variant="outline" size="icon" className="bg-black/20 border-white/10 hover:border-cyan-500/50 text-muted-foreground hover:text-cyan-400 shrink-0" onClick={onTest} title="Disparar Teste">
                <Play className="h-4 w-4" />
              </Button>
            )}
            <Button variant="outline" size="icon" className="bg-black/20 border-white/10 hover:border-destructive/50 text-muted-foreground hover:text-destructive shrink-0" onClick={onDisconnect} title="Desconectar Rota">
              <Unplug className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
