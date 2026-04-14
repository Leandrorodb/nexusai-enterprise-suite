"use client";
import { useCompanyData } from "@/hooks/useCompanyData";
import { db } from "@/lib/firebase/firebase";
import { collection, getDocs, query, where } from "firebase/firestore";
import { useQuery } from "@tanstack/react-query";
import { BookOpen, Plus, FileText, Zap, ChevronDown, ChevronUp, Brain, Database, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { cn } from "@/lib/utils";

const MOCK_BASES = [
  { id: "1", name: "FAQ Global da Empresa", description: "Perguntas frequentes, políticas e processos internos", document_count: 24, updated_at: "2024-04-10" },
  { id: "2", name: "Catálogo de Produtos 2024", description: "Especificações técnicas, preços e condições comerciais", document_count: 18, updated_at: "2024-04-12" },
  { id: "3", name: "Protocolos de Atendimento", description: "Scripts, scripts de escalação e SLAs definidos", document_count: 11, updated_at: "2024-04-08" },
];

const HOW_IT_WORKS = [
  { icon: FileText, title: "1. Upload de Documentos", desc: "Faça upload de PDFs, DOCXs, CSVs ou cole texto diretamente no sistema." },
  { icon: Brain, title: "2. Vetorização Automática", desc: "O sistema processa e vetoriza semanticamente cada documento usando embeddings de última geração." },
  { icon: Search, title: "3. Recuperação Inteligente (RAG)", desc: "Quando um usuário interage, o agente busca automaticamente os trechos mais relevantes para responder com precisão." },
  { icon: Zap, title: "4. Respostas Fundamentadas", desc: "As respostas são baseadas nos seus documentos, eliminando alucinações e garantindo consistência." },
];

export default function AppKnowledge() {
  const { companyId } = useCompanyData();
  const [ragOpen, setRagOpen] = useState(false);

  const { data: dbBases, isLoading } = useQuery({
    queryKey: ["knowledge-bases", companyId],
    queryFn: async () => {
      if (!companyId) return [];
      try {
        const snap = await getDocs(query(collection(db, "knowledge_bases"), where("company_id", "==", companyId)));
        return snap.docs.map(d => ({ id: d.id, ...d.data() as any }));
      } catch {
        return [];
      }
    },
    enabled: !!companyId,
    retry: false,
  });

  const bases = (dbBases && dbBases.length > 0) ? dbBases : MOCK_BASES;
  const totalDocs = bases.reduce((acc: number, b: any) => acc + (b.document_count || 0), 0);

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Base de Conhecimento</h1>
          <p className="text-muted-foreground mt-1 text-sm">O cérebro dos seus agentes — organizado, indexado e sempre acessível</p>
        </div>
        <Button className="bg-gradient-primary shadow-glow-primary hover:opacity-95 transition-all text-white font-semibold">
          <Plus className="h-4 w-4 mr-2" /> Nova Base
        </Button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Bases Ativas", value: bases.length, icon: Database, color: "text-primary" },
          { label: "Documentos Indexados", value: totalDocs, icon: FileText, color: "text-cyan-400" },
          { label: "Motor de Busca", value: "RAG v2", icon: Brain, color: "text-purple-400" },
        ].map(s => (
          <div key={s.label} className="glass rounded-2xl p-5 border border-white/5">
            <s.icon className={cn("h-5 w-5 mb-3", s.color)} />
            <p className="text-2xl font-bold text-white">{s.value}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Como funciona — Accordion */}
      <div className="glass rounded-2xl border border-white/5 overflow-hidden">
        <button
          onClick={() => setRagOpen(v => !v)}
          className="w-full flex items-center justify-between p-5 hover:bg-white/[0.02] transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-primary/10">
              <Brain className="h-4 w-4 text-primary" />
            </div>
            <div className="text-left">
              <p className="font-semibold text-white text-sm">Como funciona o RAG (Retrieval-Augmented Generation)</p>
              <p className="text-xs text-muted-foreground">Entenda como seus documentos alimentam a inteligência dos agentes</p>
            </div>
          </div>
          {ragOpen ? <ChevronUp className="h-4 w-4 text-muted-foreground flex-shrink-0" /> : <ChevronDown className="h-4 w-4 text-muted-foreground flex-shrink-0" />}
        </button>
        {ragOpen && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 p-5 pt-0 border-t border-white/5">
            {HOW_IT_WORKS.map((step, i) => (
              <div key={i} className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                <step.icon className="h-5 w-5 text-primary mb-3" />
                <p className="text-sm font-semibold text-white mb-1">{step.title}</p>
                <p className="text-xs text-muted-foreground leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bases de Conhecimento */}
      <div>
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">Suas Bases</h2>
        {isLoading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map(i => <div key={i} className="glass rounded-2xl h-40 animate-pulse border border-white/5" />)}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {bases.map((base: any) => (
              <div key={base.id} className="glass rounded-2xl p-5 border border-white/5 hover:border-primary/30 hover:bg-primary/5 transition-all group cursor-pointer">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-2.5 rounded-xl bg-primary/10 group-hover:scale-110 transition-transform">
                    <BookOpen className="h-5 w-5 text-primary" />
                  </div>
                  <span className="text-[10px] font-bold px-2 py-1 rounded-lg bg-green-500/10 text-green-400 border border-green-500/20">
                    ATIVA
                  </span>
                </div>
                <h3 className="font-bold text-white group-hover:text-primary transition-colors mb-1">{base.name}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed mb-4">{base.description || "Sem descrição"}</p>
                <div className="flex items-center justify-between border-t border-white/5 pt-3">
                  <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                    <FileText className="h-3 w-3" />
                    {base.document_count || 0} documentos
                  </span>
                  <span className="text-[10px] text-muted-foreground/60">
                    {base.updated_at ? `Atualizado ${base.updated_at}` : "—"}
                  </span>
                </div>
              </div>
            ))}

            {/* Add New Card */}
            <button className="glass rounded-2xl p-5 border border-dashed border-white/10 hover:border-primary/30 hover:bg-primary/5 transition-all group flex flex-col items-center justify-center text-center h-full min-h-[180px]">
              <div className="w-10 h-10 rounded-xl bg-primary/5 border border-primary/10 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Plus className="h-5 w-5 text-primary/60 group-hover:text-primary transition-colors" />
              </div>
              <p className="text-sm font-semibold text-muted-foreground group-hover:text-white transition-colors">Nova Base</p>
              <p className="text-xs text-muted-foreground/60 mt-1">Adicionar fonte de conhecimento</p>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
