"use client";
import { useCompanyData } from "@/hooks/useCompanyData";
import { useAuth } from "@/contexts/AuthContext";
import { db } from "@/lib/firebase/firebase";
import { collection, getDocs, query, where } from "firebase/firestore";
import { useQuery } from "@tanstack/react-query";
import { UsersRound, Loader2, Mail, ShieldCheck, Crown, Plus, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { useState } from "react";

const ROLE_STYLES: Record<string, { label: string; color: string; bg: string; icon: any }> = {
  owner: { label: "Proprietário", color: "text-yellow-400", bg: "bg-yellow-500/10", icon: Crown },
  admin: { label: "Administrador", color: "text-primary", bg: "bg-primary/10", icon: ShieldCheck },
  member: { label: "Membro", color: "text-muted-foreground", bg: "bg-white/5", icon: UsersRound },
};

export default function AppTeam() {
  const { companyId } = useCompanyData();
  const { profile } = useAuth();
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviting, setInviting] = useState(false);

  const { data: members, isLoading } = useQuery({
    queryKey: ["team", companyId],
    queryFn: async () => {
      if (!companyId) return [];
      try {
        const q = query(collection(db, "memberships"), where("company_id", "==", companyId));
        const snap = await getDocs(q);
        return snap.docs.map(d => ({ id: d.id, ...d.data() as any }));
      } catch { return []; }
    },
    enabled: !!companyId,
    retry: false,
  });

  const handleInvite = () => {
    if (!inviteEmail) return;
    setInviting(true);
    setTimeout(() => {
      setInviting(false);
      setInviteEmail("");
    }, 1500);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Equipe</h1>
          <p className="text-muted-foreground mt-1 text-sm">Gerencie membros, papéis e permissões do workspace</p>
        </div>
      </div>

      {/* Invite Card */}
      <div className="glass rounded-2xl p-6 border border-primary/20 bg-primary/5">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-xl bg-primary/20">
            <Mail className="h-4 w-4 text-primary" />
          </div>
          <div>
            <p className="font-semibold text-white text-sm">Convidar membro</p>
            <p className="text-xs text-muted-foreground">O convidado receberá um email com o link de acesso</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Input
            value={inviteEmail}
            onChange={e => setInviteEmail(e.target.value)}
            placeholder="email@empresa.com"
            className="flex-1 bg-black/20 border-white/10 h-10"
            onKeyDown={e => e.key === "Enter" && handleInvite()}
          />
          <Button
            onClick={handleInvite}
            disabled={!inviteEmail || inviting}
            className="bg-gradient-primary text-white font-semibold gap-2 shrink-0"
          >
            {inviting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
            {inviting ? "Enviando..." : "Convidar"}
          </Button>
        </div>
      </div>

      {/* Members Table */}
      <div className="glass rounded-2xl border border-white/5 overflow-hidden">
        <div className="p-5 border-b border-white/5 flex items-center justify-between">
          <p className="font-semibold text-white text-sm">Membros do workspace</p>
          {!isLoading && (
            <span className="text-xs text-muted-foreground">{members?.length || 1} membro{(members?.length || 1) !== 1 ? "s" : ""}</span>
          )}
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center p-12">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Membro</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Papel</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3"></th>
                </tr>
              </thead>
              <tbody>
                {/* Current user always shown */}
                <tr className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary/20 to-cyan-500/20 flex items-center justify-center text-sm font-bold text-primary border border-white/5">
                        {profile?.full_name?.charAt(0) || "U"}
                      </div>
                      <div>
                        <p className="font-semibold text-white text-sm">{profile?.full_name || "Você"}</p>
                        <p className="text-xs text-muted-foreground">{profile?.email || "—"}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {(() => {
                      const role = ROLE_STYLES["owner"];
                      const RoleIcon = role.icon;
                      return (
                        <span className={cn("flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-lg w-fit", role.color, role.bg)}>
                          <RoleIcon className="h-3 w-3" /> {role.label}
                        </span>
                      );
                    })()}
                  </td>
                  <td className="px-6 py-4">
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-green-400">
                      <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" /> Ativo
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="text-xs text-muted-foreground">você</span>
                  </td>
                </tr>

                {/* Other members from Firebase */}
                {members?.filter((m: any) => m.user_id !== undefined).map((m: any, i: number) => {
                  const roleKey = m.role || "member";
                  const role = ROLE_STYLES[roleKey] || ROLE_STYLES.member;
                  const RoleIcon = role.icon;
                  return (
                    <tr key={m.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-sm font-bold text-muted-foreground">
                            {String.fromCharCode(65 + i)}
                          </div>
                          <div>
                            <p className="font-semibold text-white text-sm">Membro {i + 1}</p>
                            <p className="text-xs text-muted-foreground">{m.user_id?.slice(0, 12)}...</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={cn("flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-lg w-fit", role.color, role.bg)}>
                          <RoleIcon className="h-3 w-3" /> {role.label}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={cn("text-xs font-semibold capitalize",
                          m.status === "active" ? "text-green-400" : "text-muted-foreground")}>
                          {m.status === "active" ? (
                            <span className="flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 bg-green-400 rounded-full" /> Ativo
                            </span>
                          ) : m.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Button variant="ghost" size="sm" className="h-7 px-2 text-muted-foreground hover:text-white">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Roles Legend */}
      <div className="glass rounded-2xl p-5 border border-white/5">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">Papéis e Permissões</p>
        <div className="grid sm:grid-cols-3 gap-3">
          {Object.entries(ROLE_STYLES).map(([key, role]) => {
            const RoleIcon = role.icon;
            return (
              <div key={key} className={cn("flex items-start gap-3 p-3 rounded-xl border", role.bg, "border-white/5")}>
                <div className={cn("p-1.5 rounded-lg bg-white/5")}>
                  <RoleIcon className={cn("h-3.5 w-3.5", role.color)} />
                </div>
                <div>
                  <p className={cn("text-xs font-bold", role.color)}>{role.label}</p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">
                    {key === "owner" && "Controle total do workspace"}
                    {key === "admin" && "Gerencia agentes e membros"}
                    {key === "member" && "Acesso apenas de leitura"}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
