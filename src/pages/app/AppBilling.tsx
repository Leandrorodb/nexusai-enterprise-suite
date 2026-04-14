"use client";
import { useCompanyData } from "@/hooks/useCompanyData";
import { CreditCard, Zap, Check, ArrowRight, Shield, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useState } from "react";
import Link from "next/link";

const PLANS = [
  {
    id: "starter",
    name: "Starter",
    price: 97,
    period: "/mês",
    description: "Para pequenas equipes começando com IA",
    color: "text-foreground",
    features: [
      "Até 3 agentes ativos",
      "1.000 interações por mês",
      "1 integração externa",
      "Base de conhecimento (RAG)",
      "Suporte por email",
    ],
    highlight: false,
  },
  {
    id: "pro",
    name: "Pro",
    price: 297,
    period: "/mês",
    description: "Para empresas que querem escalar resultados",
    color: "text-primary",
    features: [
      "Até 10 agentes ativos",
      "10.000 interações por mês",
      "Todas as integrações incluídas",
      "Analytics avançados",
      "Suporte prioritário",
      "Múltiplos usuários",
      "API de webhook",
    ],
    highlight: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: null,
    period: "",
    description: "Para operações complexas e multi-equipe",
    color: "text-purple-400",
    features: [
      "Agentes ilimitados",
      "Interações ilimitadas",
      "SLA garantido 99.9%",
      "Onboarding dedicado",
      "API completa + webhooks",
      "SSO empresarial",
      "Log de auditoria completo",
    ],
    highlight: false,
  },
];

export default function AppBilling() {
  const { company } = useCompanyData();
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");
  const currentPlanId = (company as any)?.plan_id || "starter";

  return (
    <div className="space-y-10 pb-16">
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Assinatura</h1>
          <p className="text-muted-foreground mt-1 text-sm">Gerencie seu plano e formas de pagamento</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 p-1 rounded-xl bg-white/5 border border-white/10">
            <button
              onClick={() => setBilling("monthly")}
              className={cn("px-4 py-1.5 rounded-lg text-xs font-semibold transition-all", billing === "monthly" ? "bg-white/10 text-white" : "text-muted-foreground hover:text-white")}
            >
              Mensal
            </button>
            <button
              onClick={() => setBilling("annual")}
              className={cn("px-4 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5", billing === "annual" ? "bg-white/10 text-white" : "text-muted-foreground hover:text-white")}
            >
              Anual
              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-md bg-green-500/20 text-green-400">–20%</span>
            </button>
          </div>
        </div>
      </div>

      {/* Current Plan Summary */}
      <div className="glass rounded-2xl p-6 border border-primary/20 bg-primary/5 flex flex-wrap items-center gap-6">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-primary/20">
            <CreditCard className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-0.5">Plano Atual</p>
            <p className="font-bold text-white text-lg capitalize">{(company as any)?.plan?.name || PLANS.find(p => p.id === currentPlanId)?.name || "Starter"}</p>
          </div>
        </div>
        <div className="h-px w-full sm:h-10 sm:w-px bg-white/10" />
        <div>
          <p className="text-xs text-muted-foreground mb-0.5">Próxima cobrança</p>
          <p className="font-semibold text-white text-sm">15 de Maio de 2026</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-0.5">Status</p>
          <span className="flex items-center gap-1.5 text-sm font-semibold text-green-400">
            <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
            Ativo
          </span>
        </div>
        <div className="ml-auto">
          <Button variant="outline" size="sm" className="bg-white/5 border-white/10 hover:bg-white/10 text-muted-foreground hover:text-white gap-2">
            Gerenciar Pagamento <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      {/* Plan Cards */}
      <div>
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-5">Planos Disponíveis</h2>
        <div className="grid sm:grid-cols-3 gap-5">
          {PLANS.map(plan => {
            const isCurrent = plan.id === currentPlanId;
            const displayPrice = plan.price
              ? billing === "annual"
                ? Math.floor(plan.price * 0.8)
                : plan.price
              : null;

            return (
              <div
                key={plan.id}
                className={cn(
                  "glass rounded-2xl border flex flex-col transition-all",
                  plan.highlight ? "border-primary/40 bg-primary/5 relative" : "border-white/5",
                  isCurrent && !plan.highlight && "border-white/15"
                )}
              >
                {plan.highlight && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="flex items-center gap-1.5 bg-gradient-primary text-white text-[11px] font-bold px-4 py-1 rounded-full shadow-glow-primary whitespace-nowrap">
                      <Star className="h-3 w-3 fill-white" />
                      Mais Popular
                    </span>
                  </div>
                )}

                <div className="p-6 flex-1">
                  <div className="mb-5">
                    <p className={cn("font-bold text-xl mb-0.5", plan.color)}>{plan.name}</p>
                    <p className="text-xs text-muted-foreground">{plan.description}</p>
                  </div>

                  <div className="mb-6">
                    {displayPrice ? (
                      <div className="flex items-end gap-1">
                        <p className={cn("text-4xl font-extrabold tracking-tight", plan.color)}>
                          R$ {displayPrice}
                        </p>
                        <span className="text-sm text-muted-foreground mb-1">{plan.period}</span>
                      </div>
                    ) : (
                      <p className="text-2xl font-bold text-purple-400">Sob consulta</p>
                    )}
                    {billing === "annual" && plan.price && (
                      <p className="text-xs text-green-400 font-semibold mt-1">
                        Economize R$ {Math.floor(plan.price * 0.2 * 12)}/ano
                      </p>
                    )}
                  </div>

                  <ul className="space-y-2.5 mb-6">
                    {plan.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <Check className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-muted-foreground">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="px-6 pb-6">
                  {isCurrent ? (
                    <Button disabled className="w-full bg-white/10 text-foreground border border-white/10 cursor-default" variant="outline">
                      <Check className="h-4 w-4 mr-2" /> Plano Atual
                    </Button>
                  ) : plan.price === null ? (
                    <Button className="w-full bg-purple-500/20 border border-purple-500/30 text-purple-400 hover:bg-purple-500/30 transition-all" variant="outline">
                      Falar com Vendas <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  ) : (
                    <Button className={cn("w-full font-semibold", plan.highlight ? "bg-gradient-primary shadow-glow-primary text-white" : "bg-white/5 border-white/10 hover:bg-white/10 text-white")} variant={plan.highlight ? "default" : "outline"}>
                      {plan.highlight ? <Zap className="h-4 w-4 mr-2" /> : null}
                      Fazer Upgrade
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Trust */}
      <div className="flex flex-wrap items-center justify-center gap-8 py-6 border-t border-white/5">
        {[
          { icon: Shield, label: "Sem contrato de fidelidade" },
          { icon: CreditCard, label: "Cancele quando quiser" },
          { icon: Zap, label: "Ativação imediata" },
        ].map((t, i) => (
          <div key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
            <t.icon className="h-4 w-4 text-primary/60" />
            {t.label}
          </div>
        ))}
      </div>
    </div>
  );
}
