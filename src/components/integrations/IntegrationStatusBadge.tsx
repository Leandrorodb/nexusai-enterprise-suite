import { cn } from "@/lib/utils";
import { CheckCircle2, XCircle, AlertCircle, RefreshCw, Clock } from "lucide-react";

export type IntegrationStatus = "not_connected" | "connecting" | "connected" | "error" | "reconnect_required";

interface IntegrationStatusBadgeProps {
  status: IntegrationStatus;
  className?: string;
}

export function IntegrationStatusBadge({ status, className }: IntegrationStatusBadgeProps) {
  const config = {
    not_connected: {
      label: "Não Conectado",
      icon: Clock,
      style: "bg-white/5 border-white/10 text-muted-foreground",
    },
    connecting: {
      label: "Conectando...",
      icon: RefreshCw,
      style: "bg-warning/10 border-warning/20 text-warning animate-pulse",
    },
    connected: {
      label: "Operacional",
      icon: CheckCircle2,
      style: "bg-primary/10 border-primary/20 text-primary shadow-glow-primary",
    },
    error: {
      label: "Erro Crítico",
      icon: XCircle,
      style: "bg-destructive/10 border-destructive/20 text-destructive",
    },
    reconnect_required: {
      label: "Sessão Expirada",
      icon: AlertCircle,
      style: "bg-orange-500/10 border-orange-500/20 text-orange-400",
    },
  };

  const { label, icon: Icon, style } = config[status];

  return (
    <div className={cn("inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-md border", style, className)}>
      <Icon className={cn("h-3 w-3", status === "connecting" && "animate-spin")} />
      {label}
    </div>
  );
}
