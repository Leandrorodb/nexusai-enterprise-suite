import { useRouter } from "next/navigation";
import { Zap, LayoutDashboard, FolderOpen, FileText, MessageSquare, Files, Settings, LogOut, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const navItems = [
  { label: "Dashboard", href: "/cliente", icon: LayoutDashboard },
  { label: "Projetos", href: "/cliente/projetos", icon: FolderOpen },
  { label: "Briefings", href: "/cliente/briefings", icon: FileText },
  { label: "Atualizações", href: "/cliente/atualizacoes", icon: MessageSquare },
  { label: "Documentos", href: "/cliente/documentos", icon: Files },
  { label: "Conta", href: "/cliente/conta", icon: Settings },
];

export function ClientLayout() {
  const location = usePathname();
  const navigate = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-background">
      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-40 w-64 bg-card border-r border-border flex flex-col transition-transform md:relative md:translate-x-0",
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex items-center justify-between h-16 px-5 border-b border-border">
          <Link href="/" className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-gradient-primary"><Zap className="h-4 w-4 text-primary-foreground" /></div>
            <span className="font-bold">Nexus<span className="text-gradient-primary">AI</span></span>
          </Link>
          <button onClick={() => setSidebarOpen(false)} className="md:hidden text-muted-foreground"><X className="h-5 w-5" /></button>
        </div>
        <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
          {navItems.map(item => (
            <Link
              key={item.href}
              to={item.href}
              onClick={() => setSidebarOpen(false)}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors",
                (location.pathname === item.href || (item.href !== "/cliente" && location.pathname.startsWith(item.href)))
                  ? "bg-primary/10 text-primary font-medium"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="p-3 border-t border-border">
          <Button variant="ghost" size="sm" className="w-full justify-start text-muted-foreground" onClick={() => router.push("/login")}>
            <LogOut className="h-4 w-4 mr-2" /> Sair
          </Button>
        </div>
      </aside>

      {sidebarOpen && <div className="fixed inset-0 bg-background/60 z-30 md:hidden" onClick={() => setSidebarOpen(false)} />}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 flex items-center gap-4 px-4 md:px-6 border-b border-border bg-card">
          <button onClick={() => setSidebarOpen(true)} className="md:hidden text-muted-foreground"><Menu className="h-5 w-5" /></button>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">Portal do Cliente</span>
            <span className="text-muted-foreground">Â·</span>
            <span className="font-medium">Grupo Ascend</span>
          </div>
        </header>
        <main className="flex-1 p-4 md:p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
