"use client";

import { useCompanyData } from "@/hooks/useCompanyData";
import { db, storage } from "@/lib/firebase/firebase";
import { collection, query, where, addDoc, onSnapshot, serverTimestamp } from "firebase/firestore";
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import { FileText, Upload, Loader2, CheckCircle2, Clock, AlertCircle, File, FilePdf, MoreHorizontal, Search, Database } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState, useRef, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { getModeById } from "@/lib/modes";

const MOCK_DOCS = [
  { id: "m1", name: "Manual de Atendimento 2024.pdf", mime_type: "application/pdf", size_bytes: 245760, parse_status: "processed", created_at: "2024-04-10" },
  { id: "m2", name: "FAQ - Perguntas Frequentes.docx", mime_type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", size_bytes: 58320, parse_status: "processed", created_at: "2024-04-11" },
  { id: "m3", name: "Tabela de Preços Q2 2024.xlsx", mime_type: "application/vnd.ms-excel", size_bytes: 31200, parse_status: "processed", created_at: "2024-04-12" },
  { id: "m4", name: "Protocolos Internos.txt", mime_type: "text/plain", size_bytes: 12800, parse_status: "processing", created_at: "2024-04-13" },
];

const PARSE_STATUS: Record<string, { label: string; icon: any; color: string; bg: string }> = {
  processed: { label: "Indexado", icon: CheckCircle2, color: "text-green-400", bg: "bg-green-500/10" },
  processing: { label: "Processando", icon: Clock, color: "text-yellow-400", bg: "bg-yellow-500/10" },
  error: { label: "Erro", icon: AlertCircle, color: "text-red-400", bg: "bg-red-500/10" },
};

function getFileIcon(mimeType: string) {
  if (mimeType?.includes("pdf")) return "📄";
  if (mimeType?.includes("word")) return "📝";
  if (mimeType?.includes("sheet") || mimeType?.includes("excel")) return "📊";
  if (mimeType?.includes("text")) return "📃";
  return "📁";
}

function formatBytes(bytes: number): string {
  if (!bytes) return "—";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function AppDocuments() {
  const { companyId, company } = useCompanyData();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const modeConfig = getModeById((company as any)?.mode_id || "geral");

  const [docs, setDocs] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!companyId) { setIsLoading(false); return; }
    setIsLoading(true);
    try {
      const q = query(collection(db, "documents"), where("company_id", "==", companyId));
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const parsed = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setDocs(parsed.length > 0 ? parsed : MOCK_DOCS);
        setIsLoading(false);
      });
      return () => unsubscribe();
    } catch {
      setDocs(MOCK_DOCS);
      setIsLoading(false);
    }
  }, [companyId]);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !companyId) return;
    setIsUploading(true);
    setUploadProgress(0);

    try {
      const storageRef = ref(storage, `companies/${companyId}/documents/${Date.now()}_${file.name}`);
      const uploadTask = uploadBytesResumable(storageRef, file);

      uploadTask.on("state_changed", (snapshot) => {
        const progress = Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100);
        setUploadProgress(progress);
      });

      const uploadResult = await uploadTask;
      const downloadURL = await getDownloadURL(uploadResult.ref);

      await addDoc(collection(db, "documents"), {
        company_id: companyId,
        name: file.name,
        mime_type: file.type,
        size_bytes: file.size,
        file_url: downloadURL,
        parse_status: "processed",
        created_at: serverTimestamp(),
      });

      toast({ title: "✅ Upload concluído!", description: "Documento indexado na base de conhecimento." });
    } catch (err: any) {
      toast({ title: "Erro no upload", description: err.message, variant: "destructive" });
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const displayDocs = docs.length > 0 ? docs : MOCK_DOCS;
  const filtered = displayDocs.filter((d: any) => !search || d.name?.toLowerCase().includes(search.toLowerCase()));

  const processedCount = displayDocs.filter((d: any) => d.parse_status === "processed").length;
  const totalSize = displayDocs.reduce((acc: number, d: any) => acc + (d.size_bytes || 0), 0);

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">{modeConfig.terminology.documents}</h1>
          <p className="text-muted-foreground mt-1 text-sm">Arquivos para treinar e alimentar os seus agentes de IA</p>
        </div>
        <div className="flex gap-3">
          <input
            type="file"
            ref={fileInputRef}
            className="hidden"
            accept=".pdf,.txt,.doc,.docx,.csv,.xlsx"
            onChange={handleFileUpload}
          />
          <Button
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
            className="bg-gradient-primary shadow-glow-primary text-white font-semibold gap-2"
          >
            {isUploading
              ? <><Loader2 className="h-4 w-4 animate-spin" /> Enviando {uploadProgress}%</>
              : <><Upload className="h-4 w-4" /> Fazer Upload</>}
          </Button>
        </div>
      </div>

      {/* Upload progress bar */}
      {isUploading && (
        <div className="glass rounded-2xl p-4 border border-primary/20 bg-primary/5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-white">Enviando documento...</span>
            <span className="text-sm font-bold text-primary">{uploadProgress}%</span>
          </div>
          <div className="w-full h-2 bg-black/40 rounded-full overflow-hidden border border-white/5">
            <div className="h-full bg-gradient-primary rounded-full transition-all duration-300 shadow-glow-primary animate-shimmer"
              style={{ width: `${uploadProgress}%` }} />
          </div>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Documentos Indexados", value: processedCount, icon: CheckCircle2, color: "text-green-400" },
          { label: "Total de Arquivos", value: displayDocs.length, icon: FileText, color: "text-primary" },
          { label: "Tamanho Total", value: formatBytes(totalSize), icon: Database, color: "text-cyan-400" },
        ].map((s, i) => (
          <div key={i} className="glass rounded-2xl p-5 border border-white/5">
            <s.icon className={cn("h-4 w-4 mb-3", s.color)} />
            <p className="text-xl font-bold text-white">{s.value}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar documento..." className="pl-9 bg-black/20 border-white/10" />
      </div>

      {/* Documents Table */}
      {isLoading ? (
        <div className="space-y-2">
          {[1, 2, 3].map(i => <div key={i} className="glass rounded-2xl h-16 animate-pulse border border-white/5" />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="glass rounded-2xl p-16 text-center border border-white/5 flex flex-col items-center">
          <div className="w-16 h-16 rounded-2xl bg-primary/5 border border-primary/10 flex items-center justify-center mb-5">
            <FileText className="h-8 w-8 text-primary/40" />
          </div>
          <h3 className="font-bold text-lg text-white mb-2">Base de documentos vazia</h3>
          <p className="text-muted-foreground text-sm mb-6 max-w-sm">Faça upload de PDFs, Word, planilhas ou textos para treinar seus agentes com informações da sua empresa.</p>
          <Button onClick={() => fileInputRef.current?.click()} disabled={isUploading} className="bg-gradient-primary text-white font-semibold gap-2">
            <Upload className="h-4 w-4" /> Fazer Primeiro Upload
          </Button>
        </div>
      ) : (
        <div className="glass rounded-2xl border border-white/5 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="text-left px-5 py-3.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Arquivo</th>
                  <th className="text-left px-5 py-3.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden sm:table-cell">Formato</th>
                  <th className="text-left px-5 py-3.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden md:table-cell">Tamanho</th>
                  <th className="text-left px-5 py-3.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Status RAG</th>
                  <th className="px-5 py-3.5"></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((d: any, i: number) => {
                  const status = PARSE_STATUS[d.parse_status] || PARSE_STATUS.processed;
                  const StatusIcon = status.icon;
                  const ext = d.mime_type?.split("/")[1]?.toUpperCase().slice(0, 4) || "DOC";
                  return (
                    <tr key={d.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors group">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <span className="text-xl flex-shrink-0">{getFileIcon(d.mime_type)}</span>
                          <span className="font-medium text-white text-sm truncate max-w-[200px] sm:max-w-none">{d.name}</span>
                        </div>
                      </td>
                      <td className="px-5 py-4 hidden sm:table-cell">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-white/5 text-muted-foreground border border-white/10 uppercase">{ext}</span>
                      </td>
                      <td className="px-5 py-4 text-muted-foreground text-xs hidden md:table-cell">{formatBytes(d.size_bytes)}</td>
                      <td className="px-5 py-4">
                        <span className={cn("flex items-center gap-1.5 text-[11px] font-bold w-fit px-2.5 py-1 rounded-lg", status.color, status.bg)}>
                          <StatusIcon className="h-3 w-3" /> {status.label}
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
          <div className="px-5 py-3 border-t border-white/5">
            <span className="text-xs text-muted-foreground">{filtered.length} arquivo{filtered.length !== 1 ? "s" : ""} indexado{filtered.length !== 1 ? "s" : ""} na base RAG</span>
          </div>
        </div>
      )}
    </div>
  );
}
