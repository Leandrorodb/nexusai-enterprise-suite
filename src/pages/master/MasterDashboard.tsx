"use client";
import { LayoutDashboard, Building2 } from "lucide-react";
import { db } from "@/lib/firebase/firebase";
import { collection, getCountFromServer, query } from "firebase/firestore";
import { useQuery } from "@tanstack/react-query";

export default function MasterDashboard() {
  const { data: companyCount } = useQuery({
    queryKey: ["master-companies-count"],
    queryFn: async () => { 
      const snap = await getCountFromServer(collection(db, "companies")); 
      return snap.data().count || 0; 
    },
  });
  const { data: agentCount } = useQuery({
    queryKey: ["master-agents-count"],
    queryFn: async () => { 
      const snap = await getCountFromServer(collection(db, "agents")); 
      return snap.data().count || 0; 
    },
  });
  const { data: leadCount } = useQuery({
    queryKey: ["master-leads-count"],
    queryFn: async () => { 
      const snap = await getCountFromServer(collection(db, "leads")); 
      return snap.data().count || 0; 
    },
  });    const stats = [     { label: "Empresas", value: companyCount || 0 },     { label: "Agentes", value: agentCount || 0 },     { label: "Leads", value: leadCount || 0 },   ];    return (     <div className="space-y-6">       <h1 className="text-2xl font-bold">Dashboard Master</h1>       <div className="grid grid-cols-3 gap-4">         {stats.map(s => (           <div key={s.label} className="glass rounded-xl p-5">             <p className="text-2xl font-bold">{s.value}</p>             <p className="text-sm text-muted-foreground">{s.label}</p>           </div>         ))}       </div>     </div>   ); }
