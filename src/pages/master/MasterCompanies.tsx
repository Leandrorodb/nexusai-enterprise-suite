"use client";
import { db } from "@/lib/firebase/firebase";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { useQuery } from "@tanstack/react-query";
import { Building2 } from "lucide-react";

export default function MasterCompanies() {
  const { data: companies } = useQuery({
    queryKey: ["master-companies"],
    queryFn: async () => { 
      const q = query(collection(db, "companies"));
      const snap = await getDocs(q);
      return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    },
  });    return (     <div className="space-y-6">       <h1 className="text-2xl font-bold">Empresas</h1>       <div className="glass rounded-xl overflow-hidden">         <table className="w-full text-sm">           <thead><tr className="border-b border-border"><th className="p-4 text-left font-medium text-muted-foreground">Empresa</th><th className="p-4 text-left font-medium text-muted-foreground">Plano</th><th className="p-4 text-left font-medium text-muted-foreground">Modo</th><th className="p-4 text-left font-medium text-muted-foreground">Status</th></tr></thead>           <tbody>             {companies?.map(c => (               <tr key={c.id} className="border-b border-border/50">                 <td className="p-4 font-medium">{c.name}</td>                 <td className="p-4 text-muted-foreground">{(c as any).plan?.name || "â€”"}</td>                 <td className="p-4 text-muted-foreground">{(c as any).mode?.name || "â€”"}</td>                 <td className="p-4"><span className="text-xs capitalize px-2 py-0.5 rounded-full bg-primary/10 text-primary">{c.status}</span></td>               </tr>             ))}           </tbody>         </table>       </div>     </div>   ); }
