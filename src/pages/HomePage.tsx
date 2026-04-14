"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { motion } from "framer-motion";
import {
  Zap, Clock, TrendingUp, Shield, ArrowRight, CheckCircle2,
  Headphones, Target, DollarSign, Calendar, Heart, LifeBuoy, Settings, ShoppingCart,
  ChevronDown, Star, Building, GraduationCap, Scale, Briefcase, Factory, Landmark,
  Users, BarChart3, Bot, Sparkles
} from "lucide-react";
import { solutions, plans, testimonials, faqs, segments } from "@/data/mockData";
import { useState } from "react";
import { cn } from "@/lib/utils";

const iconMap: Record<string, any> = {
  "headphones": Headphones, "trending-up": TrendingUp, "target": Target,
  "life-buoy": LifeBuoy, "dollar-sign": DollarSign, "heart": Heart,
  "calendar": Calendar, "settings": Settings,
  "heart-pulse": Heart, "building": Building, "graduation-cap": GraduationCap,
  "scale": Scale, "shopping-cart": ShoppingCart, "briefcase": Briefcase,
  "factory": Factory, "landmark": Landmark,
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="overflow-hidden">
      {/* HERO */}
      <section className="relative py-20 md:py-32 lg:py-40">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse-glow" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan/5 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1.5s' }} />
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            className="max-w-4xl mx-auto text-center"
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
          >
            <motion.div variants={fadeUp} custom={0}>
              <span className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 text-xs font-semibold tracking-wider uppercase rounded-full bg-primary/10 text-primary border border-primary/20">
                <Sparkles className="h-3.5 w-3.5" />
                Plataforma de Agentes de IA para Negócios
              </span>
            </motion.div>
            <motion.h1
              variants={fadeUp} custom={1}
              className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.1]"
            >
              Agentes de IA que{" "}
              <span className="text-gradient-primary">atendem, vendem</span>{" "}
              e operam por você
            </motion.h1>
            <motion.p
              variants={fadeUp} custom={2}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed"
            >
              Implante automações inteligentes em atendimento, vendas, cobrança e operações.
              Menos tarefas repetitivas. Mais escala, velocidade e previsibilidade.
            </motion.p>
            <motion.div variants={fadeUp} custom={3} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/diagnostico">
                <Button size="lg" className="bg-gradient-primary text-primary-foreground hover:opacity-90 shadow-glow-primary px-8 h-12 text-base">
                  Solicitar Diagnóstico Gratuito
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/solucoes">
                <Button variant="outline" size="lg" className="h-12 text-base border-border/60 hover:bg-secondary/50">
                  Ver Soluções
                </Button>
              </Link>
            </motion.div>
            <motion.div variants={fadeUp} custom={4} className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-16 max-w-3xl mx-auto">
              {[
                { icon: Clock, label: "Implantação em até 7 dias", value: "7 dias" },
                { icon: TrendingUp, label: "Produtividade", value: "3x mais" },
                { icon: Bot, label: "Automações possíveis", value: "50+" },
                { icon: Shield, label: "Disponibilidade", value: "24/7" },
              ].map((stat, i) => (
                <div key={i} className="glass rounded-xl p-4 text-center">
                  <stat.icon className="h-5 w-5 text-primary mx-auto mb-2" />
                  <p className="text-xl font-bold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 md:py-28 border-t border-border/30">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading
            badge="Processo"
            title="Como funciona"
            subtitle="Da análise à operação contínua em quatro etapas claras e previsíveis."
          />
          <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              { step: "01", title: "Diagnóstico", desc: "Mapeamos seus processos, gargalos e oportunidades de automação com IA." },
              { step: "02", title: "Desenho da Solução", desc: "Definimos fluxos, integrações e a arquitetura dos agentes sob medida." },
              { step: "03", title: "Implantação", desc: "Configuramos, testamos e ativamos os agentes nos seus canais de operação." },
              { step: "04", title: "Otimização Contínua", desc: "Monitoramos, ajustamos e evoluímos os agentes com base em dados reais." },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i}
                className="glass rounded-xl p-6 relative group hover:border-primary/30 transition-all"
              >
                <span className="text-4xl font-black text-primary/10 group-hover:text-primary/20 transition-colors">{item.step}</span>
                <h3 className="text-lg font-semibold mt-2 mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SOLUTIONS */}
      <section className="py-20 md:py-28 border-t border-border/30">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading
            badge="Soluções"
            title="Agentes para cada área do seu negócio"
            subtitle="Automações especializadas que operam com consistência, escala e inteligência."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {solutions.map((sol, i) => {
              const Icon = iconMap[sol.icon] || Zap;
              return (
                <motion.div
                  key={sol.id}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  custom={i}
                  className="glass rounded-xl p-6 hover:border-primary/30 transition-all group cursor-pointer"
                >
                  <div className="p-2.5 rounded-lg bg-primary/10 w-fit mb-4 group-hover:bg-primary/20 transition-colors">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{sol.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">{sol.description}</p>
                  <p className="text-xs font-medium text-primary">{sol.priceFrom}</p>
                </motion.div>
              );
            })}
          </div>
          <div className="text-center mt-10">
            <Link href="/solucoes">
              <Button variant="outline" className="border-border/60">
                Ver todas as soluções <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* SEGMENTS */}
      <section className="py-20 md:py-28 border-t border-border/30">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading
            badge="Segmentos"
            title="IA aplicada ao seu mercado"
            subtitle="Soluções adaptadas para os desafios específicos de cada setor."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
            {segments.map((seg, i) => {
              const Icon = iconMap[seg.icon] || Briefcase;
              return (
                <motion.div
                  key={seg.id}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  custom={i}
                  className="glass rounded-xl p-5 hover:border-primary/30 transition-all text-center"
                >
                  <Icon className="h-6 w-6 text-primary mx-auto mb-3" />
                  <h3 className="font-semibold text-sm mb-1">{seg.name}</h3>
                  <p className="text-xs text-muted-foreground">{seg.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* MODES — The Heart of the Product */}
      <section className="py-20 md:py-28 border-t border-border/30">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          >
            <motion.div variants={fadeUp} custom={0} className="text-center mb-14">
              <span className="inline-flex items-center gap-2 mb-4 px-3 py-1 text-xs font-semibold tracking-wider uppercase rounded-full bg-primary/10 text-primary border border-primary/20">
                <Sparkles className="h-3.5 w-3.5" /> Modos do Sistema
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white mb-4">
                Um produto diferente para{" "}
                <span className="text-gradient-primary">cada nicho de negócio</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
                O NexusAI se adapta ao seu segmento — agentes, dashboard, automações e terminologia mudam completamente conforme o modo escolhido.
              </p>
            </motion.div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 max-w-7xl mx-auto">
              {[
                { emoji: "🏥", name: "Clínica", subtitle: "Saúde & Consultórios", desc: "Recepcionista virtual, triagem e lembretes de consulta.", agents: ["Recepcionista Virtual", "Triagem Inicial", "Lembrete de Consulta"], color: "text-teal-400", bg: "bg-teal-500/10", border: "border-teal-500/20" },
                { emoji: "📊", name: "Contabilidade", subtitle: "Escritórios Contábeis", desc: "Coleta documentos e monitora prazos automaticamente.", agents: ["Assistente Fiscal", "Coletor de Documentos"], color: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/20" },
                { emoji: "💼", name: "Vendas", subtitle: "CRM & Time Comercial", desc: "SDR autônomo que qualifica leads e faz follow-up 24/7.", agents: ["SDR Qualificador", "Follow-up Auto"], color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/20" },
                { emoji: "⚖️", name: "Jurídico", subtitle: "Escritórios & Departamentos", desc: "Triagem de casos, classificação e atendimento inicial.", agents: ["Triagem Jurídica", "Classificador de Caso"], color: "text-violet-400", bg: "bg-violet-500/10", border: "border-violet-500/20" },
                { emoji: "🎧", name: "Suporte", subtitle: "Help Desk & Atendimento", desc: "Resolve até 80% dos tickets sem intervenção humana.", agents: ["Atendimento N1", "Escalonador"], color: "text-green-400", bg: "bg-green-500/10", border: "border-green-500/20" },
                { emoji: "🏠", name: "Imobiliária", subtitle: "Imóveis & Corretoras", desc: "Qualifica compradores e agenda visitas automaticamente.", agents: ["Consultor de Imóveis", "Agendador"], color: "text-orange-400", bg: "bg-orange-500/10", border: "border-orange-500/20" },
                { emoji: "⚡", name: "Geral", subtitle: "Qualquer negócio", desc: "Totalmente customizável para qualquer tipo de operação.", agents: ["Assistente Geral"], color: "text-primary", bg: "bg-primary/10", border: "border-primary/20" },
              ].map((mode, i) => (
                <motion.div
                  key={mode.name}
                  variants={fadeUp}
                  custom={i}
                  className={cn("glass rounded-2xl p-5 border transition-all group hover:-translate-y-1 cursor-pointer", mode.border)}
                  style={{ borderColor: undefined }}
                  onClick={() => {}}
                >
                  <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center text-xl mb-4", mode.bg)}>
                    {mode.emoji}
                  </div>
                  <p className={cn("font-bold text-base mb-0.5", mode.color)}>{mode.name}</p>
                  <p className="text-[11px] font-semibold text-muted-foreground mb-2">{mode.subtitle}</p>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-4">{mode.desc}</p>
                  <div className="flex flex-wrap gap-1">
                    {mode.agents.map((a, ai) => (
                      <span key={ai} className={cn("text-[9px] font-bold px-2 py-0.5 rounded-md border uppercase tracking-wide", mode.color, mode.bg, mode.border)}>
                        {a}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
            <motion.div variants={fadeUp} custom={8} className="text-center mt-10">
              <Link href="/login">
                <Button className="bg-gradient-primary shadow-glow-primary text-white font-semibold px-8 h-12">
                  Escolher meu modo e começar <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* PLANS */}
      <section className="py-20 md:py-28 border-t border-border/30">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading
            badge="Planos"
            title="Escolha o plano ideal"
            subtitle="Do primeiro agente à automação completa da sua operação."
          />
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {plans.map((plan, i) => (
              <motion.div
                key={plan.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i}
                className={cn(
                  "rounded-xl p-6 md:p-8 transition-all relative",
                  plan.highlight
                    ? "bg-gradient-card border-2 border-primary/40 shadow-glow-primary"
                    : "glass hover:border-primary/20"
                )}
              >
                {plan.highlight && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 text-xs font-semibold rounded-full bg-gradient-primary text-primary-foreground">
                    Mais Popular
                  </span>
                )}
                <h3 className="text-xl font-bold mb-1">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{plan.subtitle}</p>
                <div className="mb-6">
                  <span className="text-3xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground text-sm">{plan.period}</span>
                </div>
                <ul className="space-y-2.5 mb-8">
                  {plan.features.map((f, fi) => (
                    <li key={fi} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                      <span className="text-muted-foreground">{f}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/diagnostico">
                  <Button
                    className={cn(
                      "w-full",
                      plan.highlight
                        ? "bg-gradient-primary text-primary-foreground hover:opacity-90"
                        : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                    )}
                  >
                    {plan.cta}
                  </Button>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ROI */}
      <section className="py-20 md:py-28 border-t border-border/30">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading
            badge="Resultados"
            title="ROI mensurável desde o primeiro mês"
            subtitle="Indicadores reais dos clientes que já operam com agentes NexusAI."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              { value: "70%", label: "Redução no tempo de resposta" },
              { value: "3x", label: "Aumento de produtividade" },
              { value: "35%", label: "Recuperação de inadimplência" },
              { value: "24/7", label: "Disponibilidade operacional" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i}
                className="text-center"
              >
                <p className="text-5xl font-bold text-gradient-primary mb-2">{item.value}</p>
                <p className="text-sm text-muted-foreground">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 md:py-28 border-t border-border/30">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading
            badge="Depoimentos"
            title="O que nossos clientes dizem"
            subtitle="Resultados concretos de empresas que já operam com agentes inteligentes."
          />
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {testimonials.slice(0, 3).map((t, i) => (
              <motion.div
                key={t.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i}
                className="glass rounded-xl p-6"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, si) => <Star key={si} className="h-4 w-4 fill-warning text-warning" />)}
                </div>
                <p className="text-sm text-muted-foreground mb-5 leading-relaxed italic">"{t.content}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-sm font-semibold text-primary">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role} Â· {t.company}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          {/* Logo cloud */}
          <div className="mt-12 text-center">
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-6">Empresas que confiam na NexusAI</p>
            <div className="flex flex-wrap justify-center gap-8 opacity-40">
              {["Grupo Ascend", "ClinicPro", "TechBridge", "Habitat", "EduFlex", "FinControl"].map((name) => (
                <span key={name} className="text-sm font-semibold tracking-wide">{name}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-28 border-t border-border/30">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading
            badge="FAQ"
            title="Perguntas frequentes"
            subtitle="Tire suas dúvidas antes de dar o próximo passo."
          />
          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="glass rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-secondary/30 transition-colors"
                >
                  <span className="font-medium text-sm pr-4">{faq.question}</span>
                  <ChevronDown className={cn("h-4 w-4 text-muted-foreground shrink-0 transition-transform", openFaq === i && "rotate-180")} />
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5">
                    <p className="text-sm text-muted-foreground leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 md:py-28 border-t border-border/30">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
            className="max-w-2xl mx-auto"
          >
            <motion.h2 variants={fadeUp} custom={0} className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
              Pronto para escalar com <span className="text-gradient-primary">inteligência</span>?
            </motion.h2>
            <motion.p variants={fadeUp} custom={1} className="text-lg text-muted-foreground mb-8">
              Solicite um diagnóstico gratuito e descubra como agentes de IA podem transformar sua operação.
            </motion.p>
            <motion.div variants={fadeUp} custom={2} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/diagnostico">
                <Button size="lg" className="bg-gradient-primary text-primary-foreground hover:opacity-90 shadow-glow-primary px-8 h-12">
                  Solicitar Diagnóstico Gratuito
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/contato">
                <Button variant="outline" size="lg" className="h-12 border-border/60">
                  Falar com Especialista
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
