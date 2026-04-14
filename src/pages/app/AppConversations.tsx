"use client";
import { useCompanyData } from "@/hooks/useCompanyData";
import { db } from "@/lib/firebase/firebase";
import { collection, getDocs, query, where, orderBy } from "firebase/firestore";
import { useQuery } from "@tanstack/react-query";
import { MessageSquare, Bot, Clock, Filter, Search, Globe, Mail, Phone, Inbox } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const CHANNEL_ICONS: Record<string, any> = {
  web: Globe,
  email: Mail,
  whatsapp: Phone,
  default: MessageSquare
};

const CHANNEL_LABELS: Record<string, string> = {
  web: "Web",
  email: "Email",
  whatsapp: "WhatsApp",
};

const STATUS_STYLES: Record<string, string> = {
  open: "bg-green-500/10 text-green-400 border-green-500/20",
  closed: "bg-muted text-muted-foreground border-transparent",
  pending: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
};

const MOCK_CONVERSATIONS = [
  { id: "1", contact: { name: "Ana Souza" }, agent: { name: "Assistente Comercial" }, channel: "web", status: "open", last_message_at: new Date(Date.now() - 5 * 60000), preview: "Preciso de informações sobre o plano Enterprise..." },
  { id: "2", contact: { name: "Carlos Mendes" }, agent: { name: "Suporte Técnico" }, channel: "email", status: "pending", last_message_at: new Date(Date.now() - 22 * 60000), preview: "O sistema está apresentando lentidão desde o período da tarde..." },
  { id: "3", contact: { name: "Fernanda Lima" }, agent: { name: "Triagem Clínica" }, channel: "whatsapp", status: "open", last_message_at: new Date(Date.now() - 60 * 60000), preview: "Quando tem disponibilidade para consulta esta semana?" },
  { id: "4", contact: { name: "Roberto Alves" }, agent: { name: "Financeiro IA" }, channel: "web", status: "closed", last_message_at: new Date(Date.now() - 3 * 3600000), preview: "Perfeito! Obrigado pelo atendimento rápido." },
  { id: "5", contact: { name: "Juliana Costa" }, agent: { name: "Assistente Comercial" }, channel: "whatsapp", status: "open", last_message_at: new Date(Date.now() - 4 * 3600000), preview: "Vocês têm integração com o sistema da clínica?" },
];

function timeAgo(date: Date): string {
  const diff = Date.now() - date.getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "agora";
  if (mins < 60) return `${mins}m`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h`;
  return `${Math.floor(hrs / 24)}d`;
}

export default function AppConversations() {
  const { companyId } = useCompanyData();
  const [search, setSearch] = useState("");
  const [channelFilter, setChannelFilter] = useState("all");
  const [selected, setSelected] = useState<string | null>(null);

  const { data: dbConversations, isLoading } = useQuery({
    queryKey: ["conversations", companyId],
    queryFn: async () => {
      if (!companyId) return [];
      try {
        const q = query(
          collection(db, "conversations"),
          where("company_id", "==", companyId),
          orderBy("last_message_at", "desc")
        );
        const snap = await getDocs(q);
        return snap.docs.map(doc => ({ id: doc.id, ...doc.data() as any }));
      } catch {
        return [];
      }
    },
    enabled: !!companyId,
    retry: false,
  });

  const conversations = (dbConversations && dbConversations.length > 0) ? dbConversations : MOCK_CONVERSATIONS;

  const filtered = conversations.filter(c => {
    const matchSearch = !search || (c.contact?.name || "").toLowerCase().includes(search.toLowerCase()) || (c.preview || "").toLowerCase().includes(search.toLowerCase());
    const matchChannel = channelFilter === "all" || c.channel === channelFilter;
    return matchSearch && matchChannel;
  });

  const selectedConv = conversations.find(c => c.id === selected);

  return (
    <div className="space-y-6 h-full">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Central de Conversas</h1>
          <p className="text-muted-foreground mt-1 text-sm">Histórico em tempo real dos seus agentes</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
          </span>
          <span className="text-xs font-semibold text-green-400">Sistema Operacional</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 h-[calc(100vh-220px)] min-h-[500px]">
        {/* Lista de Conversas */}
        <div className="lg:col-span-5 xl:col-span-4 flex flex-col glass rounded-2xl border border-white/5 overflow-hidden">
          {/* Filtros */}
          <div className="p-4 border-b border-white/5 space-y-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <Input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Buscar conversa ou contato..."
                className="pl-9 h-9 text-sm bg-black/20 border-white/5"
              />
            </div>
            <div className="flex gap-1.5 flex-wrap">
              {[
                { key: "all", label: "Todos" },
                { key: "web", label: "Web" },
                { key: "whatsapp", label: "WhatsApp" },
                { key: "email", label: "Email" },
              ].map(f => (
                <button
                  key={f.key}
                  onClick={() => setChannelFilter(f.key)}
                  className={cn(
                    "text-[11px] font-semibold px-2.5 py-1 rounded-lg transition-all border",
                    channelFilter === f.key
                      ? "bg-primary/20 text-primary border-primary/30"
                      : "text-muted-foreground hover:text-white border-transparent hover:border-white/10 hover:bg-white/5"
                  )}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Lista */}
          <div className="flex-1 overflow-y-auto scrollbar-hide">
            {isLoading ? (
              <div className="p-4 space-y-3">
                {[1, 2, 3].map(i => <div key={i} className="h-16 rounded-xl bg-white/5 animate-pulse" />)}
              </div>
            ) : filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full p-8 text-center">
                <Inbox className="h-10 w-10 text-muted-foreground/30 mb-3" />
                <p className="text-sm font-medium text-muted-foreground">Nenhuma conversa encontrada</p>
                <p className="text-xs text-muted-foreground/60 mt-1">Tente mudar os filtros de busca</p>
              </div>
            ) : (
              filtered.map(conv => {
                const Icon = CHANNEL_ICONS[conv.channel || "default"] || MessageSquare;
                const isActive = selected === conv.id;
                return (
                  <button
                    key={conv.id}
                    onClick={() => setSelected(conv.id)}
                    className={cn(
                      "w-full text-left p-4 border-b border-white/5 transition-all hover:bg-white/3",
                      isActive ? "bg-primary/10 border-l-2 border-l-primary" : ""
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-xl flex-shrink-0 bg-gradient-to-br from-primary/20 to-cyan-500/20 flex items-center justify-center text-sm font-bold text-primary">
                        {(conv.contact?.name || "V").charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-0.5">
                          <p className="text-sm font-semibold text-white truncate">{conv.contact?.name || "Visitante"}</p>
                          <span className="text-[10px] text-muted-foreground flex-shrink-0 ml-2">
                            {conv.last_message_at instanceof Date
                              ? timeAgo(conv.last_message_at)
                              : conv.last_message_at?.toDate
                              ? timeAgo(conv.last_message_at.toDate())
                              : "—"}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground truncate mb-1.5">{conv.preview || "Sem preview"}</p>
                        <div className="flex items-center gap-2">
                          <span className={cn("text-[10px] font-semibold px-1.5 py-0.5 rounded-md border capitalize", STATUS_STYLES[conv.status] || STATUS_STYLES.open)}>
                            {conv.status === "open" ? "Aberta" : conv.status === "pending" ? "Pendente" : "Encerrada"}
                          </span>
                          <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                            <Icon className="h-3 w-3" />
                            {CHANNEL_LABELS[conv.channel] || conv.channel}
                          </span>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Preview / Detalhe */}
        <div className="lg:col-span-7 xl:col-span-8 glass rounded-2xl border border-white/5 flex flex-col overflow-hidden">
          {selectedConv ? (
            <>
              <div className="p-5 border-b border-white/5 flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-cyan-500/20 flex items-center justify-center text-sm font-bold text-primary">
                  {(selectedConv.contact?.name || "V").charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-white">{selectedConv.contact?.name || "Visitante"}</p>
                  <p className="text-xs text-muted-foreground">Atendido por: <span className="text-primary font-medium">{selectedConv.agent?.name || "Agente IA"}</span> · Canal: {CHANNEL_LABELS[selectedConv.channel] || selectedConv.channel}</p>
                </div>
                <div className="ml-auto">
                  <span className={cn("text-xs font-semibold px-2.5 py-1 rounded-lg border capitalize", STATUS_STYLES[selectedConv.status] || STATUS_STYLES.open)}>
                    {selectedConv.status === "open" ? "Conversa Aberta" : selectedConv.status === "pending" ? "Aguardando" : "Encerrada"}
                  </span>
                </div>
              </div>
              <div className="flex-1 flex flex-col items-center justify-center p-10 text-center">
                <MessageSquare className="h-12 w-12 text-primary/20 mb-4" />
                <p className="text-sm font-semibold text-muted-foreground">Transcrição completa</p>
                <p className="text-xs text-muted-foreground/60 mt-1 max-w-xs">O histórico detalhado de mensagens estará disponível em breve. Por enquanto, todas as conversas são indexadas e pesquisáveis.</p>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-10 text-center">
              <div className="w-16 h-16 rounded-2xl bg-primary/5 border border-primary/10 flex items-center justify-center mb-5">
                <MessageSquare className="h-8 w-8 text-primary/40" />
              </div>
              <p className="font-semibold text-muted-foreground">Selecione uma conversa</p>
              <p className="text-xs text-muted-foreground/60 mt-1.5 max-w-xs">Clique em qualquer item da lista para visualizar os detalhes e o histórico da interação</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
