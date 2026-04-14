"use client";

import { useState } from "react";
import { useCompanyData } from "@/hooks/useCompanyData";
import { db } from "@/lib/firebase/firebase";
import { collection, query, where, addDoc, getDocs, serverTimestamp } from "firebase/firestore";
import { useQuery } from "@tanstack/react-query";
import { Users, Plus, Loader2, Search, Mail, Phone, MoreHorizontal, UserPlus, Tag, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { getModeById } from "@/lib/modes";

const MOCK_CONTACTS = [
  { id: "m1", name: "Ana Souza", email: "ana@empresa.com.br", phone: "+55 11 99999-0001", status: "qualificado", source: "Web", created_at: "2024-04-12" },
  { id: "m2", name: "Carlos Mendes", email: "carlos.mendes@gmail.com", phone: "+55 21 98888-0002", status: "novo", source: "WhatsApp", created_at: "2024-04-13" },
  { id: "m3", name: "Fernanda Lima", email: "fernanda@startup.io", phone: "+55 31 97777-0003", status: "em_contato", source: "API", created_at: "2024-04-11" },
  { id: "m4", name: "Roberto Alves", email: "roberto.alves@outlook.com", phone: "+55 41 96666-0004", status: "convertido", source: "Email", created_at: "2024-04-10" },
  { id: "m5", name: "Juliana Costa", email: "juh.costa@gmail.com", phone: "+55 51 95555-0005", status: "novo", source: "WhatsApp", created_at: "2024-04-14" },
];

const STATUS_CONFIG: Record<string, { label: string; color: string; bg: string }> = {
  novo: { label: "Novo", color: "text-blue-400", bg: "bg-blue-500/10" },
  em_contato: { label: "Em contato", color: "text-yellow-400", bg: "bg-yellow-500/10" },
  qualificado: { label: "Qualificado", color: "text-primary", bg: "bg-primary/10" },
  convertido: { label: "Convertido", color: "text-green-400", bg: "bg-green-500/10" },
  perdido: { label: "Perdido", color: "text-red-400", bg: "bg-red-500/10" },
};

const SOURCE_COLORS: Record<string, string> = {
  Web: "text-primary",
  WhatsApp: "text-green-400",
  Email: "text-cyan-400",
  API: "text-purple-400",
};

export default function AppContacts() {
  const { companyId, company } = useCompanyData();
  const { toast } = useToast();
  const modeConfig = getModeById((company as any)?.mode_id || "geral");

  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [newContact, setNewContact] = useState({ name: "", email: "", phone: "" });

  const { data: dbContacts, isLoading, refetch } = useQuery({
    queryKey: ["contacts", companyId],
    queryFn: async () => {
      if (!companyId) return [];
      try {
        const q = query(collection(db, "contacts"), where("company_id", "==", companyId));
        const snap = await getDocs(q);
        return snap.docs.map(d => ({ id: d.id, ...d.data() as any }));
      } catch { return []; }
    },
    enabled: !!companyId,
    retry: false,
  });

  const contacts = (dbContacts && dbContacts.length > 0) ? dbContacts : MOCK_CONTACTS;

  const filtered = contacts.filter((c: any) => {
    const matchSearch = !search || c.name?.toLowerCase().includes(search.toLowerCase()) || c.email?.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || c.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyId) return;
    setLoading(true);
    try {
      await addDoc(collection(db, "contacts"), {
        company_id: companyId,
        name: newContact.name,
        email: newContact.email || null,
        phone: newContact.phone || null,
        status: "novo",
        created_at: serverTimestamp(),
      });
      toast({ title: "✅ Contato adicionado!" });
      setIsOpen(false);
      setNewContact({ name: "", email: "", phone: "" });
      refetch();
    } catch (err: any) {
      toast({ title: "Erro ao criar", description: err.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  // Stats
  const total = contacts.length;
  const newCount = contacts.filter((c: any) => c.status === "novo").length;
  const qualified = contacts.filter((c: any) => c.status === "qualificado").length;
  const converted = contacts.filter((c: any) => c.status === "convertido").length;

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">{modeConfig.terminology.contacts}</h1>
          <p className="text-muted-foreground mt-1 text-sm">Contatos e leads gerenciados pelos seus agentes de IA</p>
        </div>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-primary shadow-glow-primary text-white font-semibold gap-2">
              <UserPlus className="h-4 w-4" /> Novo Contato
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-sm bg-card border border-white/10">
            <DialogHeader>
              <DialogTitle className="text-white">Adicionar Contato</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreate} className="space-y-4 pt-2">
              <div className="space-y-1.5">
                <Label className="text-sm font-medium">Nome Completo *</Label>
                <Input required value={newContact.name} onChange={e => setNewContact({ ...newContact, name: e.target.value })} placeholder="Nome do contato" className="bg-black/20 border-white/10" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-sm font-medium">Email</Label>
                <Input type="email" value={newContact.email} onChange={e => setNewContact({ ...newContact, email: e.target.value })} placeholder="email@empresa.com" className="bg-black/20 border-white/10" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-sm font-medium">Telefone / WhatsApp</Label>
                <Input value={newContact.phone} onChange={e => setNewContact({ ...newContact, phone: e.target.value })} placeholder="+55 11 99999-0000" className="bg-black/20 border-white/10" />
              </div>
              <Button type="submit" disabled={loading} className="w-full bg-gradient-primary text-white font-semibold">
                {loading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Plus className="h-4 w-4 mr-2" />}
                {loading ? "Salvando..." : "Adicionar Contato"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total de Contatos", value: total, icon: Users, color: "text-primary" },
          { label: "Novos Hoje", value: newCount, icon: Plus, color: "text-blue-400" },
          { label: "Qualificados", value: qualified, icon: TrendingUp, color: "text-yellow-400" },
          { label: "Convertidos", value: converted, icon: Tag, color: "text-green-400" },
        ].map(s => (
          <div key={s.label} className="glass rounded-2xl p-5 border border-white/5">
            <s.icon className={cn("h-4 w-4 mb-3", s.color)} />
            <p className="text-2xl font-bold text-white">{s.value}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar por nome ou email..." className="pl-9 bg-black/20 border-white/10" />
        </div>
        <div className="flex gap-1.5 flex-wrap">
          {["all", "novo", "em_contato", "qualificado", "convertido"].map(s => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={cn(
                "text-[11px] font-semibold px-3 py-1.5 rounded-xl border transition-all",
                statusFilter === s
                  ? "bg-primary/20 text-primary border-primary/30"
                  : "text-muted-foreground hover:text-white border-transparent hover:border-white/10 hover:bg-white/5"
              )}
            >
              {s === "all" ? "Todos" : STATUS_CONFIG[s]?.label || s}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      {isLoading ? (
        <div className="space-y-2">
          {[1, 2, 3].map(i => <div key={i} className="glass rounded-2xl h-16 animate-pulse border border-white/5" />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="glass rounded-2xl p-16 text-center border border-white/5 flex flex-col items-center">
          <div className="w-16 h-16 rounded-2xl bg-primary/5 border border-primary/10 flex items-center justify-center mb-5">
            <Users className="h-8 w-8 text-primary/40" />
          </div>
          <h3 className="font-bold text-lg text-white mb-2">Base de contatos vazia</h3>
          <p className="text-muted-foreground text-sm mb-6 max-w-sm">Adicione contatos manualmente ou ative seus agentes de IA para capturar leads automaticamente.</p>
          <Button onClick={() => setIsOpen(true)} className="bg-gradient-primary text-white font-semibold gap-2">
            <UserPlus className="h-4 w-4" /> Adicionar Primeiro Contato
          </Button>
        </div>
      ) : (
        <div className="glass rounded-2xl border border-white/5 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="text-left px-5 py-3.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Nome</th>
                  <th className="text-left px-5 py-3.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Contato</th>
                  <th className="text-left px-5 py-3.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Status</th>
                  <th className="text-left px-5 py-3.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden lg:table-cell">Origem</th>
                  <th className="px-5 py-3.5"></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((c: any, i: number) => {
                  const status = STATUS_CONFIG[c.status] || STATUS_CONFIG.novo;
                  return (
                    <tr key={c.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors group">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary/10 to-cyan-500/10 flex items-center justify-center text-sm font-bold text-primary border border-white/5 flex-shrink-0">
                            {c.name?.charAt(0).toUpperCase()}
                          </div>
                          <span className="font-semibold text-white text-sm">{c.name}</span>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <div className="space-y-0.5">
                          {c.email && (
                            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                              <Mail className="h-3 w-3 flex-shrink-0" /> {c.email}
                            </div>
                          )}
                          {c.phone && (
                            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                              <Phone className="h-3 w-3 flex-shrink-0" /> {c.phone}
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span className={cn("text-[11px] font-bold px-2.5 py-1 rounded-lg", status.color, status.bg)}>
                          {status.label}
                        </span>
                      </td>
                      <td className="px-5 py-4 hidden lg:table-cell">
                        <span className={cn("text-xs font-semibold", SOURCE_COLORS[c.source] || "text-muted-foreground")}>
                          {c.source || "—"}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <Button variant="ghost" size="sm" className="h-7 px-2 opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-white">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="px-5 py-3 border-t border-white/5 flex items-center justify-between">
            <span className="text-xs text-muted-foreground">{filtered.length} de {contacts.length} contatos</span>
          </div>
        </div>
      )}
    </div>
  );
}
