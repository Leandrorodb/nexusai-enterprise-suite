"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { useCompanyData } from "@/hooks/useCompanyData";
import { getModeById } from "@/lib/modes";

// Premium Components
import { PremiumSidebar } from "./PremiumSidebar";
import { DashboardHeader } from "./DashboardHeader";
import { Loader2 } from "lucide-react";

export function AppLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { signOut, profile } = useAuth();
  const { company, isLoading } = useCompanyData();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    router.push("/login");
  };

  // Resolve mode eagerly — NEVER leave it undefined.
  // Use the company's mode_id if available, else "geral" as bulletproof fallback.
  const resolvedModeId =
    (company as any)?.mode_id ||
    (company as any)?.modeId ||
    (company as any)?.mode?.id ||
    "geral";

  // Enrich the company object we pass down so every child always has a valid mode_id
  const enrichedCompany = company
    ? { ...company, mode_id: resolvedModeId }
    : isLoading
      ? null          // still fetching — children handle their own skeleton
      : { mode_id: "geral" }; // no company found — safe default

  return (
    // ── Root shell: full viewport, no overflow ──
    <div className="relative h-screen flex overflow-hidden bg-background selection:bg-primary/30">

      {/* Ambient background — fixed, behind everything */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] right-[-10%] w-[50vw] h-[50vw] bg-primary/5 blur-[120px] rounded-full opacity-60 mix-blend-screen" />
        <div className="absolute bottom-[-10%] left-[10%] w-[40vw] h-[40vw] bg-cyan-500/5 blur-[100px] rounded-full opacity-50 mix-blend-screen" />
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.015] bg-[length:32px_32px]" />
      </div>

      {/* ── Sidebar: always h-full relative to h-screen parent ── */}
      <PremiumSidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        company={enrichedCompany}
        handleSignOut={handleSignOut}
      />

      {/* ── Main area: flex-col, fills remaining width ── */}
      <div className="flex-1 flex flex-col min-w-0 relative z-10 overflow-hidden">
        <DashboardHeader
          setSidebarOpen={setSidebarOpen}
          company={enrichedCompany}
          profile={profile}
        />

        {/* ── Scrollable content area ── */}
        <main className="flex-1 overflow-y-auto scrollbar-hide">
          <div className="p-6 lg:p-10 max-w-[1600px] mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
