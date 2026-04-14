import { Bell, Menu, Search, X, Activity, Bot, MessageSquare, Zap, ArrowLeft } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { getModeById } from "@/lib/modes";

interface DashboardHeaderProps {
  setSidebarOpen: (o: boolean) => void;
  company: any;
  profile: any;
}

const MOCK_NOTIFICATIONS = [
  { icon: Bot, label: "Agente Comercial iniciou 3 conversas", time: "5 min atrás", color: "text-primary", bg: "bg-primary/10" },
  { icon: MessageSquare, label: "Lead qualificado com score 94", time: "23 min atrás", color: "text-green-400", bg: "bg-green-500/10" },
  { icon: Zap, label: "Integração de Email validada com sucesso", time: "2h atrás", color: "text-cyan-400", bg: "bg-cyan-500/10" },
];

function getModeDisplay(company: any): { label: string; color: string } | null {
  const modeId = company?.mode_id || company?.mode?.id;
  if (!modeId) return null;
  const m = getModeById(modeId);
  return { label: `${m.emoji} ${m.name}`, color: `${m.color} ${m.bg} ${m.border}` };
}

export function DashboardHeader({ setSidebarOpen, company, profile }: DashboardHeaderProps) {
  const [notifOpen, setNotifOpen] = useState(false);
  const modeDisplay = getModeDisplay(company);

  return (
    <header className="h-18 flex items-center justify-between gap-4 px-6 border-b border-white/5 bg-background/40 backdrop-blur-3xl sticky top-0 z-20" style={{ height: "72px" }}>

      {/* Left */}
      <div className="flex items-center gap-4 flex-1">
        <button
          onClick={() => setSidebarOpen(true)}
          className="md:hidden p-2 -ml-2 rounded-lg text-muted-foreground hover:bg-white/5 transition-colors"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="hidden lg:flex items-center gap-3 w-full max-w-sm relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar por agentes, leads ou documentos..."
            className="w-full pl-9 bg-white/[0.02] border-white/5 focus-visible:ring-1 focus-visible:ring-primary/50 rounded-xl h-9"
          />
        </div>

        {/* Mode Badge */}
        {modeDisplay && (
          <div className={cn(
            "hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold",
            modeDisplay.color
          )}>
            <Activity className="h-3 w-3" />
            {modeDisplay.label}
          </div>
        )}
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
        {/* Back to Landing — discrete */}
        <Link href="/" className="hidden md:flex items-center gap-1.5 text-xs text-muted-foreground/60 hover:text-muted-foreground transition-colors group">
          <ArrowLeft className="h-3.5 w-3.5 group-hover:-translate-x-0.5 transition-transform" />
          <span>Início</span>
        </Link>
        <div className="h-5 w-px bg-white/10 hidden md:block" />
        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => setNotifOpen(v => !v)}
            className="relative p-2 rounded-xl text-muted-foreground hover:text-white hover:bg-white/5 transition-all"
          >
            <Bell className="h-[18px] w-[18px]" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full shadow-glow-primary border-2 border-background" />
          </button>

          {/* Notification Panel */}
          {notifOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setNotifOpen(false)} />
              <div className="absolute right-0 top-full mt-2 w-80 z-50 glass-strong rounded-2xl border border-white/10 shadow-elevated overflow-hidden">
                <div className="p-4 border-b border-white/5 flex items-center justify-between">
                  <p className="text-sm font-semibold text-white">Notificações</p>
                  <button onClick={() => setNotifOpen(false)} className="text-muted-foreground hover:text-white transition-colors">
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="divide-y divide-white/5">
                  {MOCK_NOTIFICATIONS.map((n, i) => (
                    <div key={i} className="flex items-start gap-3 p-4 hover:bg-white/3 transition-colors cursor-pointer">
                      <div className={cn("p-2 rounded-xl flex-shrink-0", n.bg)}>
                        <n.icon className={cn("h-3.5 w-3.5", n.color)} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-foreground leading-snug">{n.label}</p>
                        <p className="text-[10px] text-muted-foreground mt-1">{n.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-3 border-t border-white/5 text-center">
                  <button className="text-xs text-primary hover:text-primary/80 font-semibold transition-colors">
                    Ver todas as notificações
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="h-8 w-px bg-white/10 hidden sm:block" />

        {/* User */}
        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors leading-none">
              {profile?.full_name || "Usuário VIP"}
            </p>
            <p className="text-xs text-muted-foreground mt-1 leading-none">Administrador</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-cyan-500/20 flex items-center justify-center text-sm font-bold text-primary border border-white/5 relative overflow-hidden group-hover:border-primary/30 transition-all">
            <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-20 transition-opacity" />
            {profile?.full_name?.charAt(0) || "U"}
          </div>
        </div>
      </div>
    </header>
  );
}
