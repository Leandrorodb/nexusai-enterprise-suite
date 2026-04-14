import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Zap, LayoutDashboard, Bot, MessageSquare, Users, BookOpen, FileText,
  GitBranch, Plug, BarChart3, UsersRound, Settings, CreditCard, LogOut,
  ChevronDown, X, Home
} from "lucide-react";
import { getModeById } from "@/lib/modes";

const ICON_MAP: Record<string, any> = {
  dashboard: LayoutDashboard,
  agents: Bot,
  conversations: MessageSquare,
  contacts: Users,
  knowledge: BookOpen,
  documents: FileText,
  workflows: GitBranch,
  integrations: Plug,
  analytics: BarChart3,
  team: UsersRound,
  settings: Settings,
  billing: CreditCard,
};

const HREF_MAP: Record<string, string> = {
  dashboard: "/app",
  agents: "/app/agents",
  conversations: "/app/conversations",
  contacts: "/app/contacts",
  knowledge: "/app/knowledge",
  documents: "/app/documents",
  workflows: "/app/workflows",
  integrations: "/app/integrations",
  analytics: "/app/analytics",
  team: "/app/team",
  settings: "/app/settings",
  billing: "/app/billing",
};

// Keys that belong in the footer zone
const FOOTER_KEYS = new Set(["settings", "billing"]);

interface PremiumSidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (o: boolean) => void;
  company: any;
  handleSignOut: () => void;
}

export function PremiumSidebar({ sidebarOpen, setSidebarOpen, company, handleSignOut }: PremiumSidebarProps) {
  const pathname = usePathname();

  // Resolve mode — bulletproof: company may be null during loading
  const modeId =
    (company as any)?.mode_id ||
    (company as any)?.modeId ||
    (company as any)?.mode?.id ||
    "geral";
  const modeConf = getModeById(modeId);

  const mainItems = modeConf.sidebarModules
    .filter(m => !FOOTER_KEYS.has(m.key))
    .map(m => ({
      key: m.key,
      label: m.label,
      href: HREF_MAP[m.key] ?? "/app",
      icon: ICON_MAP[m.key] ?? LayoutDashboard,
    }));

  const footerItems = modeConf.sidebarModules
    .filter(m => FOOTER_KEYS.has(m.key))
    .map(m => ({
      key: m.key,
      label: m.label,
      href: HREF_MAP[m.key] ?? "/app",
      icon: ICON_MAP[m.key] ?? Settings,
    }));

  if (!footerItems.find(i => i.key === "settings")) {
    footerItems.unshift({ key: "settings", label: "Configurações", href: "/app/settings", icon: Settings });
  }

  const isActive = (href: string) =>
    href === "/app" ? pathname === "/app" : pathname.startsWith(href);

  return (
    <>
      {/*
        ─── Sidebar ───
        Desktop: relative, h-full (fills the h-screen flex parent in AppLayout)
        Mobile:  fixed inset-y-0, translate-x trick for slide-in
      */}
      <aside
        className={cn(
          // Layout
          "flex flex-col h-full w-[252px] flex-shrink-0",
          // Desktop: in-flow (relative inside flex row)
          "md:relative md:translate-x-0",
          // Mobile: fixed overlay
          "fixed inset-y-0 left-0 z-40",
          sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0",
          // Styling
          "bg-[hsl(222_47%_4.5%/0.96)] backdrop-blur-3xl",
          "border-r border-white/[0.06]",
          "transition-transform duration-300"
        )}
      >
        {/* Subtle top glow inside sidebar */}
        <div className="absolute top-0 left-0 right-0 h-48 bg-gradient-to-b from-primary/8 to-transparent pointer-events-none" />

        {/* ══ ZONE 1 — Branding (fixed 60px) ══ */}
        <div className="flex items-center justify-between h-[60px] px-4 border-b border-white/[0.06] flex-shrink-0 relative">
          <Link href="/app" onClick={() => setSidebarOpen(false)} className="flex items-center gap-2.5 group">
            <div className="p-1.5 rounded-lg bg-gradient-to-br from-primary to-cyan-500 shadow-glow-primary group-hover:scale-105 transition-transform flex-shrink-0">
              <Zap className="h-[14px] w-[14px] text-white" />
            </div>
            <span className="font-bold text-[15px] tracking-tight">
              Nexus<span className="text-primary font-normal">AI</span>
            </span>
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="md:hidden p-1.5 rounded-lg text-muted-foreground hover:bg-white/5 hover:text-white transition-all"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* ══ ZONE 2 — Workspace + Mode badge (fixed ~64px) ══ */}
        {company?.name && (
          <div className="px-3 pt-3 pb-2 flex-shrink-0 border-b border-white/[0.06]">
            <Link href="/app/settings" onClick={() => setSidebarOpen(false)}>
              <div className={cn(
                "flex items-center gap-2.5 px-2.5 py-2 rounded-xl border cursor-pointer group transition-all hover:bg-white/[0.04]",
                modeConf.bg, modeConf.border
              )}>
                <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center text-[18px] flex-shrink-0", modeConf.bg)}>
                  {modeConf.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-semibold text-white truncate leading-none mb-[3px] group-hover:text-primary transition-colors">
                    {company.name}
                  </p>
                  <span className={cn("text-[10px] font-bold", modeConf.color)}>
                    {modeConf.emoji} {modeConf.name}
                  </span>
                </div>
                <ChevronDown className="h-3.5 w-3.5 text-muted-foreground/40 flex-shrink-0" />
              </div>
            </Link>
          </div>
        )}

        {/* ══ ZONE 3 — Main navigation (flex-1, scrollable) ══ */}
        <nav className="flex-1 overflow-y-auto scrollbar-hide px-3 py-3 min-h-0">
          <div className="space-y-0.5">
            {mainItems.map(item => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={cn(
                    "relative flex items-center gap-2.5 px-2.5 py-[9px] rounded-xl text-[13px] font-medium transition-all duration-150 group",
                    active
                      ? "text-white bg-white/[0.08]"
                      : "text-[hsl(215_20%_50%)] hover:text-white hover:bg-white/[0.04]"
                  )}
                >
                  {active && (
                    <span className={cn(
                      "absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full",
                      "bg-primary shadow-glow-primary"
                    )} />
                  )}
                  <item.icon className={cn(
                    "h-[16px] w-[16px] flex-shrink-0 transition-colors",
                    active ? modeConf.color : "group-hover:text-white"
                  )} />
                  <span className="truncate">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>

        {/* ══ ZONE 4 — Footer (flex-shrink-0, always visible at bottom) ══ */}
        <div className="flex-shrink-0 px-3 py-3 border-t border-white/[0.06] space-y-0.5">
          {footerItems.map(item => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  "flex items-center gap-2.5 px-2.5 py-[8px] rounded-xl text-[13px] font-medium transition-all",
                  active
                    ? "text-white bg-white/[0.08]"
                    : "text-[hsl(215_20%_45%)] hover:text-white hover:bg-white/[0.04]"
                )}
              >
                <item.icon className={cn("h-[15px] w-[15px] flex-shrink-0", active && modeConf.color)} />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}

          {/* Back to Landing */}
          <Link href="/" onClick={() => setSidebarOpen(false)}>
            <div className="flex items-center gap-2.5 px-2.5 py-[8px] rounded-xl text-[12px] font-medium text-muted-foreground/40 hover:text-muted-foreground/70 hover:bg-white/[0.03] transition-all cursor-pointer group">
              <Home className="h-[14px] w-[14px] flex-shrink-0 group-hover:text-primary transition-colors" />
              <span>Página Inicial</span>
            </div>
          </Link>

          {/* Sign Out */}
          <button
            onClick={handleSignOut}
            className="w-full flex items-center gap-2.5 px-2.5 py-[8px] rounded-xl text-[12px] font-medium text-muted-foreground/40 hover:text-red-400 hover:bg-red-400/8 transition-all"
          >
            <LogOut className="h-[14px] w-[14px] flex-shrink-0" />
            <span>Sair do sistema</span>
          </button>
        </div>
      </aside>

      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </>
  );
}
