import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import {
  Zap, LayoutDashboard, Building2, CreditCard, Layers, Package, BarChart3,
  DollarSign, ScrollText, LifeBuoy, Settings, Menu, X, LogOut, Shield,
} from "lucide-react";

const navGroups = [
  {
    label: "Principal",
    items: [
      { label: "Dashboard", href: "/master", icon: LayoutDashboard },
      { label: "Empresas", href: "/master/companies", icon: Building2 },
    ],
  },
  {
    label: "Catálogo",
    items: [
      { label: "Planos", href: "/master/plans", icon: CreditCard },
      { label: "Modos", href: "/master/modes", icon: Layers },
      { label: "Templates", href: "/master/templates", icon: Package },
    ],
  },
  {
    label: "Operação",
    items: [
      { label: "Uso", href: "/master/usage", icon: BarChart3 },
      { label: "Custos", href: "/master/costs", icon: DollarSign },
      { label: "Logs", href: "/master/logs", icon: ScrollText },
      { label: "Suporte", href: "/master/support", icon: LifeBuoy },
    ],
  },
  {
    label: "Sistema",
    items: [
      { label: "Configurações", href: "/master/settings", icon: Settings },
    ],
  },
];

export function MasterLayout() {
  const location = usePathname();
  const navigate = useRouter();
  const { signOut } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    router.push("/login");
  };

  return (
    <div className="min-h-screen flex bg-background">
      <aside className={cn(
        "fixed inset-y-0 left-0 z-40 w-64 bg-card border-r border-border flex flex-col transition-transform md:relative md:translate-x-0",
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex items-center justify-between h-16 px-5 border-b border-border">
          <Link href="/master" className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-gradient-to-br from-orange-500 to-red-500">
              <Shield className="h-4 w-4 text-white" />
            </div>
            <span className="font-bold text-sm">NexusAI <span className="text-xs font-normal text-muted-foreground">Master</span></span>
          </Link>
          <button onClick={() => setSidebarOpen(false)} className="md:hidden text-muted-foreground"><X className="h-5 w-5" /></button>
        </div>
        <nav className="flex-1 p-3 overflow-y-auto space-y-5">
          {navGroups.map(group => (
            <div key={group.label}>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-3 mb-2">{group.label}</p>
              <div className="space-y-0.5">
                {group.items.map(item => (
                  <Link
                    key={item.href}
                    to={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors",
                      (location.pathname === item.href || (item.href !== "/master" && location.pathname.startsWith(item.href)))
                        ? "bg-primary/10 text-primary font-medium"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                    )}
                  >
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </nav>
        <div className="p-3 border-t border-border">
          <Button variant="ghost" size="sm" className="w-full justify-start text-muted-foreground" onClick={handleSignOut}>
            <LogOut className="h-4 w-4 mr-2" /> Sair
          </Button>
        </div>
      </aside>

      {sidebarOpen && <div className="fixed inset-0 bg-background/60 z-30 md:hidden" onClick={() => setSidebarOpen(false)} />}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 flex items-center gap-4 px-4 md:px-6 border-b border-border bg-card">
          <button onClick={() => setSidebarOpen(true)} className="md:hidden text-muted-foreground"><Menu className="h-5 w-5" /></button>
          <span className="text-sm text-muted-foreground">Painel Master</span>
        </header>
        <main className="flex-1 p-4 md:p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
