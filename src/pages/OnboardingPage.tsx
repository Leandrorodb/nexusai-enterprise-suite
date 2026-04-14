"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { db } from "@/lib/firebase/firebase";
import { collection, doc, setDoc, getDocs, query } from "firebase/firestore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import { Zap, Loader2, Check, ArrowRight, ArrowLeft, Building2, Layers, CreditCard, Users, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { MODES, type ModeConfig } from "@/lib/modes";

const STEPS = [
  { icon: Building2, label: "Empresa" },
  { icon: Layers, label: "Modo" },
  { icon: CreditCard, label: "Plano" },
  { icon: Users, label: "Equipe" },
];

const PLANS = [
  {
    id: "starter",
    name: "Starter",
    price: 97,
    description: "Para pequenas equipes começando com IA",
    features: ["Até 3 agentes ativos", "1.000 interações/mês", "1 integração", "Suporte por email"],
  },
  {
    id: "pro",
    name: "Pro",
    price: 297,
    description: "Para empresas que querem escalar resultados",
    features: ["Até 10 agentes ativos", "10.000 interações/mês", "Todas as integrações", "Suporte prioritário", "Analytics avançados"],
    highlight: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: null,
    description: "Para operações complexas e multiequipe",
    features: ["Agentes ilimitados", "Interações ilimitadas", "SLA garantido", "Onboarding dedicado", "API completa"],
  },
];

export default function OnboardingPage() {
  const { user, refreshProfile } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);

  const [companyName, setCompanyName] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState("");
  const [companySegment, setCompanySegment] = useState("");
  const [employeeCount, setEmployeeCount] = useState("");
  const [selectedMode, setSelectedMode] = useState<string | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [inviteEmails, setInviteEmails] = useState("");

  const handleFinish = async () => {
    if (!user || !companyName || !selectedMode || !selectedPlan) return;
    setLoading(true);
    try {
      const slug = companyName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      const companyId = "comp_" + Date.now().toString(36);

      await setDoc(doc(db, "companies", companyId), {
        name: companyName,
        slug: slug + "-" + Date.now().toString(36),
        website: companyWebsite || null,
        segment: companySegment || null,
        employee_count: employeeCount || null,
        mode_id: selectedMode,
        plan_id: selectedPlan,
        owner_user_id: user.uid,
        onboarding_completed: true,
        created_at: new Date().toISOString()
      });

      await setDoc(doc(db, "memberships", `${user.uid}_${companyId}`), {
        company_id: companyId,
        user_id: user.uid,
        role: "owner",
        status: "active",
      });

      await refreshProfile();
      toast({ title: "🚀 Workspace criado!", description: "Seu sistema de agentes está pronto." });
      router.push("/app");
    } catch (err: any) {
      toast({ title: "Erro ao criar workspace", description: err.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col"
      style={{ background: "radial-gradient(ellipse at top left, hsl(210 100% 56% / 0.05) 0%, transparent 50%), hsl(222 47% 6%)" }}>

      {/* Header */}
      <div className="h-16 flex items-center justify-between px-6 border-b border-white/5 bg-background/60 backdrop-blur-md">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-xl bg-gradient-primary shadow-glow-primary">
            <Zap className="h-4 w-4 text-white" />
          </div>
          <span className="font-bold text-base">Nexus<span className="text-primary">AI</span></span>
        </div>
        <p className="text-xs text-muted-foreground hidden sm:block">Configuração do Workspace — Passo {step + 1} de {STEPS.length}</p>
      </div>

      {/* Step Indicator */}
      <div className="flex justify-center py-10">
        <div className="flex items-center gap-0">
          {STEPS.map((s, i) => (
            <div key={i} className="flex items-center">
              <div className="flex flex-col items-center gap-2">
                <div className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 border-2",
                  i < step ? "bg-primary border-primary text-white shadow-glow-primary" :
                  i === step ? "bg-primary/10 border-primary text-primary" :
                  "bg-white/5 border-white/10 text-muted-foreground"
                )}>
                  {i < step ? <Check className="h-4 w-4" /> : <s.icon className="h-4 w-4" />}
                </div>
                <span className={cn("text-[11px] font-semibold hidden sm:block",
                  i === step ? "text-primary" : i < step ? "text-foreground/70" : "text-muted-foreground")}>
                  {s.label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div className={cn("w-16 sm:w-24 h-0.5 mb-4 mx-1 transition-all", i < step ? "bg-primary" : "bg-white/10")} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex justify-center px-4 pb-16">
        <div className="w-full max-w-2xl">

          {/* STEP 0: Company */}
          {step === 0 && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="text-center">
                <h2 className="text-3xl font-extrabold text-white tracking-tight">Dados da sua empresa</h2>
                <p className="text-muted-foreground mt-2">Vamos configurar seu workspace em menos de 2 minutos.</p>
              </div>
              <div className="glass-strong rounded-2xl p-8 border border-white/5 space-y-5">
                <div className="space-y-2">
                  <Label className="text-sm font-semibold">Nome da Empresa *</Label>
                  <Input value={companyName} onChange={e => setCompanyName(e.target.value)} placeholder="Ex: Clínica Saúde Total" className="h-11 bg-black/20 border-white/10" />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold">Website</Label>
                    <Input value={companyWebsite} onChange={e => setCompanyWebsite(e.target.value)} placeholder="www.empresa.com.br" className="h-11 bg-black/20 border-white/10" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold">Segmento</Label>
                    <Input value={companySegment} onChange={e => setCompanySegment(e.target.value)} placeholder="Ex: Saúde, Varejo, Serviços" className="h-11 bg-black/20 border-white/10" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-semibold">Número de Colaboradores</Label>
                  <Input value={employeeCount} onChange={e => setEmployeeCount(e.target.value)} placeholder="Ex: 10-50" className="h-11 bg-black/20 border-white/10" />
                </div>
              </div>
              <div className="flex justify-end">
                <Button onClick={() => setStep(1)} disabled={!companyName} className="bg-gradient-primary shadow-glow-primary h-12 px-8 font-semibold text-white">
                  Continuar <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          )}

          {/* STEP 1: Mode */}
          {step === 1 && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="text-center">
                <h2 className="text-3xl font-extrabold text-white tracking-tight">Escolha o modo do sistema</h2>
                <p className="text-muted-foreground mt-2 max-w-md mx-auto">O modo adapta todo o sistema para o seu segmento — agentes, dashboard, terminologia e automações iniciais.</p>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {MODES.map(mode => {
                  const ModeIcon = mode.icon;
                  const isSelected = selectedMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      onClick={() => setSelectedMode(mode.id)}
                      className={cn(
                        "relative glass rounded-2xl p-5 text-left transition-all duration-200 border group",
                        isSelected
                          ? `${mode.border} ${mode.bg} ring-1 ring-current`
                          : "border-white/5 hover:border-white/15 hover:bg-white/[0.02]"
                      )}
                    >
                      {isSelected && (
                        <div className="absolute top-3 right-3">
                          <CheckCircle2 className={cn("h-5 w-5", mode.color)} />
                        </div>
                      )}
                      <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center mb-4", mode.bg, `bg-gradient-to-br ${mode.gradient}`)}>
                        <span className="text-lg">{mode.emoji}</span>
                      </div>
                      <div className="pr-6">
                        <p className={cn("font-bold text-base mb-0.5", isSelected ? mode.color : "text-white")}>{mode.name}</p>
                        <p className="text-xs text-muted-foreground font-medium mb-2">{mode.subtitle}</p>
                        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">{mode.description}</p>
                      </div>
                      {isSelected && (
                        <div className="mt-3 pt-3 border-t border-white/5 flex flex-wrap gap-1">
                          {mode.agentTemplates.slice(0, 2).map((t, i) => (
                            <span key={i} className={cn("text-[10px] font-semibold px-2 py-0.5 rounded-md border", mode.color, mode.bg, mode.border)}>
                              {t.name}
                            </span>
                          ))}
                          {mode.agentTemplates.length > 2 && (
                            <span className="text-[10px] text-muted-foreground px-1">+{mode.agentTemplates.length - 2} agentes</span>
                          )}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
              <div className="flex justify-between">
                <Button variant="ghost" onClick={() => setStep(0)} className="text-muted-foreground hover:text-white gap-2">
                  <ArrowLeft className="h-4 w-4" /> Voltar
                </Button>
                <Button onClick={() => setStep(2)} disabled={!selectedMode} className="bg-gradient-primary shadow-glow-primary h-12 px-8 font-semibold text-white">
                  Continuar <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          )}

          {/* STEP 2: Plan */}
          {step === 2 && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="text-center">
                <h2 className="text-3xl font-extrabold text-white tracking-tight">Escolha seu plano</h2>
                <p className="text-muted-foreground mt-2">Sem compromisso — você pode mudar ou cancelar quando quiser.</p>
              </div>
              <div className="grid sm:grid-cols-3 gap-4">
                {PLANS.map(plan => (
                  <button
                    key={plan.id}
                    onClick={() => setSelectedPlan(plan.id)}
                    className={cn(
                      "relative glass rounded-2xl p-6 text-left transition-all duration-200 border",
                      selectedPlan === plan.id
                        ? "border-primary/50 bg-primary/5 ring-1 ring-primary/40"
                        : "border-white/5 hover:border-white/15",
                      plan.highlight && selectedPlan !== plan.id && "border-primary/20"
                    )}
                  >
                    {plan.highlight && (
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-primary text-white text-[10px] font-bold px-3 py-0.5 rounded-full shadow-glow-primary whitespace-nowrap">
                        ✦ Mais Popular
                      </span>
                    )}
                    {selectedPlan === plan.id && (
                      <div className="absolute top-4 right-4">
                        <CheckCircle2 className="h-4 w-4 text-primary" />
                      </div>
                    )}
                    <div className="mb-4">
                      <p className="font-bold text-lg text-white">{plan.name}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{plan.description}</p>
                    </div>
                    <div className="mb-4">
                      {plan.price ? (
                        <p className="text-2xl font-extrabold text-primary">
                          R$ {plan.price}<span className="text-sm font-normal text-muted-foreground">/mês</span>
                        </p>
                      ) : (
                        <p className="text-lg font-bold text-foreground">Sob consulta</p>
                      )}
                    </div>
                    <ul className="space-y-2">
                      {plan.features.map((f, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className="h-3.5 w-3.5 text-primary mt-0.5 flex-shrink-0" />
                          <span className="text-xs text-muted-foreground">{f}</span>
                        </li>
                      ))}
                    </ul>
                  </button>
                ))}
              </div>
              <div className="flex justify-between">
                <Button variant="ghost" onClick={() => setStep(1)} className="text-muted-foreground hover:text-white gap-2">
                  <ArrowLeft className="h-4 w-4" /> Voltar
                </Button>
                <Button onClick={() => setStep(3)} disabled={!selectedPlan} className="bg-gradient-primary shadow-glow-primary h-12 px-8 font-semibold text-white">
                  Continuar <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          )}

          {/* STEP 3: Team */}
          {step === 3 && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="text-center">
                <h2 className="text-3xl font-extrabold text-white tracking-tight">Convide sua equipe</h2>
                <p className="text-muted-foreground mt-2">Opcional. Você pode convidar membros a qualquer momento depois.</p>
              </div>
              <div className="glass-strong rounded-2xl p-8 border border-white/5 space-y-5">
                <div className="space-y-2">
                  <Label className="text-sm font-semibold">E-mails dos convidados</Label>
                  <Input
                    value={inviteEmails}
                    onChange={e => setInviteEmails(e.target.value)}
                    placeholder="joao@empresa.com, maria@empresa.com"
                    className="h-11 bg-black/20 border-white/10"
                  />
                  <p className="text-xs text-muted-foreground">Separe múltiplos e-mails com vírgula</p>
                </div>

                {/* Summary */}
                <div className="rounded-xl bg-white/3 border border-white/5 p-5 space-y-3">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Resumo do Workspace</p>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { label: "Empresa", value: companyName },
                      { label: "Modo", value: MODES.find(m => m.id === selectedMode)?.name || selectedMode },
                      { label: "Plano", value: PLANS.find(p => p.id === selectedPlan)?.name || selectedPlan },
                      { label: "Plano", value: PLANS.find(p => p.id === selectedPlan)?.price ? `R$ ${PLANS.find(p => p.id === selectedPlan)?.price}/mês` : "Sob consulta" },
                    ].slice(0, 3).map((item, i) => (
                      <div key={i}>
                        <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1">{item.label}</p>
                        <p className="text-sm font-semibold text-white">{item.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex justify-between">
                <Button variant="ghost" onClick={() => setStep(2)} className="text-muted-foreground hover:text-white gap-2">
                  <ArrowLeft className="h-4 w-4" /> Voltar
                </Button>
                <Button onClick={handleFinish} disabled={loading} className="bg-gradient-primary shadow-glow-primary h-12 px-8 font-semibold text-white">
                  {loading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Zap className="h-4 w-4 mr-2" />}
                  {loading ? "Criando workspace..." : "Criar Workspace"}
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
