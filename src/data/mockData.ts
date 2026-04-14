// ===== SOLUTIONS =====
export const solutions = [
  {
    id: "atendimento",
    title: "Agente de Atendimento",
    description: "Atendimento inteligente 24/7 com respostas contextuais, triagem automatizada e escalação para humanos quando necessário.",
    icon: "headphones",
    benefits: ["Redução de 70% no tempo de resposta", "Atendimento 24/7 sem filas", "Triagem e escalação automáticas"],
    idealFor: "Empresas com alto volume de atendimento",
    priceFrom: "R$ 1.490/mês",
  },
  {
    id: "vendas",
    title: "Agente de Vendas",
    description: "Qualificação de leads, follow-up automatizado, agendamento de reuniões e nutrição inteligente de oportunidades.",
    icon: "trending-up",
    benefits: ["3x mais leads qualificados", "Follow-up em menos de 2 min", "Pipeline sempre atualizado"],
    idealFor: "Times comerciais que precisam escalar",
    priceFrom: "R$ 1.990/mês",
  },
  {
    id: "pre-vendas",
    title: "Agente de Pré-Vendas (SDR)",
    description: "Prospecção ativa, qualificação por critérios personalizados e agendamento direto com o closer.",
    icon: "target",
    benefits: ["Qualificação 24h por dia", "Critérios configuráveis", "Integração com CRM"],
    idealFor: "Operações B2B com funil estruturado",
    priceFrom: "R$ 2.290/mês",
  },
  {
    id: "suporte",
    title: "Agente de Suporte Técnico",
    description: "Resolução de chamados de primeiro nível, base de conhecimento dinâmica e escalação inteligente.",
    icon: "life-buoy",
    benefits: ["Resolução de 60% dos chamados sem humano", "Base de conhecimento auto-atualizada", "SLA sob controle"],
    idealFor: "Empresas SaaS e serviços técnicos",
    priceFrom: "R$ 1.790/mês",
  },
  {
    id: "cobranca",
    title: "Agente de Cobrança",
    description: "Régua de cobrança automatizada com tom adequado, negociação de parcelas e recuperação de inadimplência.",
    icon: "dollar-sign",
    benefits: ["Recuperação de até 35% de inadimplência", "Tom empático e configurável", "Multicanal: WhatsApp, e-mail, SMS"],
    idealFor: "Empresas com carteira de recebíveis",
    priceFrom: "R$ 1.690/mês",
  },
  {
    id: "pos-venda",
    title: "Agente de Pós-Venda",
    description: "Onboarding de clientes, pesquisa de satisfação, NPS automatizado e retenção proativa.",
    icon: "heart",
    benefits: ["NPS automatizado", "Churn reduzido em até 25%", "Onboarding consistente"],
    idealFor: "Empresas focadas em retenção e recorrência",
    priceFrom: "R$ 1.490/mês",
  },
  {
    id: "agendamento",
    title: "Agente de Agendamento",
    description: "Agendamento inteligente com confirmação, reagendamento e lembretes automáticos via WhatsApp.",
    icon: "calendar",
    benefits: ["Redução de 80% em no-shows", "Agenda sempre otimizada", "Integração com Google Calendar"],
    idealFor: "Clínicas, consultórios e serviços",
    priceFrom: "R$ 990/mês",
  },
  {
    id: "operacoes",
    title: "Agente de Operações",
    description: "Automação de processos internos, alertas operacionais, consolidação de dados e fluxos entre sistemas.",
    icon: "settings",
    benefits: ["Processos 5x mais rápidos", "Menos erros operacionais", "Visibilidade total"],
    idealFor: "Operações com processos repetitivos",
    priceFrom: "R$ 2.490/mês",
  },
];

// ===== SEGMENTS =====
export const segments = [
  { id: "clinicas", name: "Clínicas e Saúde", icon: "heart-pulse", description: "Agendamento, confirmação, triagem e pós-consulta automatizados." },
  { id: "imobiliarias", name: "Imobiliárias", icon: "building", description: "Qualificação de leads, agendamento de visitas e follow-up comercial." },
  { id: "educacao", name: "Educação", icon: "graduation-cap", description: "Captação de alunos, matrícula, suporte e régua de comunicação." },
  { id: "juridico", name: "Jurídico", icon: "scale", description: "Qualificação de demandas, agendamento de consultas e acompanhamento processual." },
  { id: "varejo", name: "Varejo", icon: "shopping-cart", description: "Atendimento, pós-venda, rastreamento e campanhas automatizadas." },
  { id: "servicos", name: "Serviços", icon: "briefcase", description: "Orçamentos, agendamento, cobrança e fidelização de clientes." },
  { id: "industrias", name: "Indústrias", icon: "factory", description: "Gestão de pedidos, comunicação com representantes e alertas operacionais." },
  { id: "financeiro", name: "Financeiro", icon: "landmark", description: "Cobrança, onboarding de clientes, suporte e compliance." },
];

// ===== PLANS =====
export const plans = [
  {
    id: "start",
    name: "Start",
    subtitle: "Para empresas iniciando com automação inteligente",
    price: "R$ 1.490",
    period: "/mês",
    highlight: false,
    features: [
      "1 agente de IA ativo",
      "Até 1.000 interações/mês",
      "1 canal (WhatsApp ou chat)",
      "Painel básico de métricas",
      "Suporte por e-mail",
      "Implantação em até 7 dias",
      "Treinamento inicial incluso",
    ],
    bestFor: "Empresas que querem validar automação com IA em um fluxo específico.",
    cta: "Começar Agora",
  },
  {
    id: "growth",
    name: "Growth",
    subtitle: "Para operações que precisam escalar com consistência",
    price: "R$ 3.990",
    period: "/mês",
    highlight: true,
    features: [
      "Até 3 agentes de IA ativos",
      "Até 5.000 interações/mês",
      "Multicanal: WhatsApp, chat, e-mail",
      "Integrações com CRM e ferramentas",
      "Painel completo com analytics",
      "Suporte prioritário",
      "Implantação em até 5 dias",
      "Otimização mensal dos agentes",
      "Relatórios executivos",
    ],
    bestFor: "Empresas com volume operacional que buscam produtividade e previsibilidade.",
    cta: "Escolher Growth",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    subtitle: "Para processos complexos com governança e personalização total",
    price: "Sob consulta",
    period: "",
    highlight: false,
    features: [
      "Agentes ilimitados",
      "Interações ilimitadas",
      "Todos os canais disponíveis",
      "Integrações customizadas",
      "SLA garantido",
      "Gerente de conta dedicado",
      "Implantação white-glove",
      "Treinamento da equipe",
      "Auditoria e compliance",
      "API própria",
    ],
    bestFor: "Grandes empresas que precisam de automação sob medida, segurança e escalabilidade.",
    cta: "Falar com Especialista",
  },
];

// ===== TESTIMONIALS =====
export const testimonials = [
  {
    id: "1",
    name: "Fernanda Almeida",
    role: "Diretora Comercial",
    company: "Grupo Ascend",
    content: "Em 3 meses, triplicamos o volume de leads qualificados sem aumentar a equipe. O agente de pré-vendas opera com uma consistência que seria impossível manualmente.",
    avatar: "FA",
  },
  {
    id: "2",
    name: "Ricardo Mendes",
    role: "CEO",
    company: "ClinicPro",
    content: "Reduzimos os no-shows em 78% e liberamos nossa recepção para tarefas de maior valor. A implantação foi rápida e o suporte é impecável.",
    avatar: "RM",
  },
  {
    id: "3",
    name: "Juliana Costa",
    role: "Head de Operações",
    company: "TechBridge",
    content: "O agente de suporte resolveu mais de 60% dos chamados sozinho no primeiro mês. Nosso NPS subiu 12 pontos desde a implementação.",
    avatar: "JC",
  },
  {
    id: "4",
    name: "Marcos Oliveira",
    role: "Diretor Financeiro",
    company: "Habitat Imóveis",
    content: "A régua de cobrança automatizada recuperou R$ 180 mil em inadimplência nos primeiros 60 dias. ROI claro e mensurável.",
    avatar: "MO",
  },
  {
    id: "5",
    name: "Ana Paula Ribeiro",
    role: "Gerente de Atendimento",
    company: "EduFlex",
    content: "Nosso time de atendimento passou de reativo a estratégico. Os agentes cuidam do volume, e nós cuidamos da experiência.",
    avatar: "AR",
  },
];

// ===== FAQs =====
export const faqs = [
  {
    question: "O que é um agente de IA da NexusAI?",
    answer: "É um assistente virtual inteligente que executa tarefas operacionais como atendimento, vendas, cobrança e agendamento de forma autônoma, integrado aos canais e ferramentas da sua empresa.",
  },
  {
    question: "Quanto tempo leva para implantar?",
    answer: "O prazo médio é de 5 a 10 dias úteis, dependendo da complexidade do fluxo. Projetos simples podem estar ativos em até 3 dias.",
  },
  {
    question: "Preciso de equipe técnica para usar?",
    answer: "Não. A NexusAI cuida de toda a configuração, treinamento e otimização dos agentes. Sua equipe só precisa acompanhar os resultados pelo painel.",
  },
  {
    question: "Os agentes funcionam em quais canais?",
    answer: "WhatsApp, chat do site, e-mail, SMS e integrações com CRMs, ERPs e ferramentas de gestão. Novos canais são adicionados conforme a demanda.",
  },
  {
    question: "Como é feita a personalização dos agentes?",
    answer: "Cada agente é configurado com base no briefing da sua empresa: tom de voz, regras de negócio, fluxos de decisão e integrações específicas.",
  },
  {
    question: "Qual é o ROI esperado?",
    answer: "Clientes reportam em média 3x mais produtividade, 70% de redução no tempo de resposta e recuperação de até 35% em inadimplência com agentes de cobrança.",
  },
  {
    question: "Os dados são seguros?",
    answer: "Sim. Seguimos as diretrizes da LGPD, utilizamos criptografia em trânsito e em repouso, e oferecemos controle de acesso granular para clientes Enterprise.",
  },
  {
    question: "Posso mudar de plano depois?",
    answer: "Sim. Você pode fazer upgrade ou ajustes no plano a qualquer momento. Nosso time de Customer Success acompanha sua evolução para recomendar a melhor configuração.",
  },
];

// ===== LEADS =====
export const leads = [
  { id: "1", name: "Carlos Ferreira", email: "carlos@techsol.com.br", company: "TechSol Ltda", role: "Diretor de Operações", phone: "(11) 98765-4321", segment: "Tecnologia", status: "novo", score: 82, source: "Site - Diagnóstico", createdAt: "2026-04-10", interest: "Atendimento, Vendas" },
  { id: "2", name: "Mariana Santos", email: "mariana@clinicavida.com.br", company: "Clínica Vida", role: "Gerente Administrativo", phone: "(21) 99876-5432", segment: "Saúde", status: "qualificado", score: 91, source: "Site - Diagnóstico", createdAt: "2026-04-09", interest: "Agendamento" },
  { id: "3", name: "Roberto Lima", email: "roberto@imobmax.com.br", company: "ImobMax", role: "Sócio", phone: "(31) 97654-3210", segment: "Imobiliário", status: "em_negociacao", score: 75, source: "Indicação", createdAt: "2026-04-08", interest: "Pré-Vendas" },
  { id: "4", name: "Luciana Duarte", email: "luciana@grupoedu.com.br", company: "Grupo Edu+", role: "Diretora Comercial", phone: "(41) 98543-2109", segment: "Educação", status: "qualificado", score: 88, source: "Site - Diagnóstico", createdAt: "2026-04-07", interest: "Vendas, Suporte" },
  { id: "5", name: "André Moreira", email: "andre@logexpress.com.br", company: "LogExpress", role: "CEO", phone: "(51) 97432-1098", segment: "Logística", status: "novo", score: 65, source: "LinkedIn", createdAt: "2026-04-06", interest: "Operações" },
  { id: "6", name: "Patrícia Gomes", email: "patricia@fincontrol.com.br", company: "FinControl", role: "Head de Cobrança", phone: "(61) 96321-0987", segment: "Financeiro", status: "convertido", score: 95, source: "Site - Diagnóstico", createdAt: "2026-04-05", interest: "Cobrança" },
  { id: "7", name: "Felipe Nascimento", email: "felipe@construtora.com.br", company: "Construtora Ideal", role: "Gerente Comercial", phone: "(71) 95210-9876", segment: "Construção", status: "perdido", score: 42, source: "Google Ads", createdAt: "2026-04-04", interest: "Atendimento" },
  { id: "8", name: "Camila Rocha", email: "camila@varejomais.com.br", company: "Varejo+", role: "Diretora de Marketing", phone: "(81) 94109-8765", segment: "Varejo", status: "qualificado", score: 79, source: "Site - Contato", createdAt: "2026-04-03", interest: "Pós-Venda, Atendimento" },
  { id: "9", name: "Thiago Barros", email: "thiago@escritoriojb.com.br", company: "Escritório JB Advocacia", role: "Sócio Fundador", phone: "(91) 93098-7654", segment: "Jurídico", status: "novo", score: 58, source: "Site - Diagnóstico", createdAt: "2026-04-02", interest: "Agendamento, Atendimento" },
  { id: "10", name: "Renata Vieira", email: "renata@autoparts.com.br", company: "AutoParts Brasil", role: "Gerente de Vendas", phone: "(19) 92987-6543", segment: "Indústria", status: "em_negociacao", score: 86, source: "Evento", createdAt: "2026-04-01", interest: "Vendas, Operações" },
];

// ===== CLIENTS =====
export const clients = [
  { id: "1", company: "Grupo Ascend", contact: "Fernanda Almeida", email: "fernanda@grupoascend.com.br", plan: "growth", status: "ativo", healthScore: 92, projects: 2, since: "2025-11-01" },
  { id: "2", company: "ClinicPro", contact: "Ricardo Mendes", email: "ricardo@clinicpro.com.br", plan: "start", status: "ativo", healthScore: 88, projects: 1, since: "2026-01-15" },
  { id: "3", company: "TechBridge", contact: "Juliana Costa", email: "juliana@techbridge.com.br", plan: "enterprise", status: "ativo", healthScore: 95, projects: 3, since: "2025-09-20" },
  { id: "4", company: "Habitat Imóveis", contact: "Marcos Oliveira", email: "marcos@habitatimoveis.com.br", plan: "growth", status: "ativo", healthScore: 78, projects: 1, since: "2026-02-10" },
  { id: "5", company: "EduFlex", contact: "Ana Paula Ribeiro", email: "ana@eduflex.com.br", plan: "growth", status: "ativo", healthScore: 85, projects: 2, since: "2025-12-05" },
  { id: "6", company: "FinControl", contact: "Patrícia Gomes", email: "patricia@fincontrol.com.br", plan: "start", status: "onboarding", healthScore: 70, projects: 1, since: "2026-04-05" },
];

// ===== PROJECTS =====
export const projects = [
  { id: "1", name: "Agente SDR — Grupo Ascend", client: "Grupo Ascend", status: "ativo", progress: 85, priority: "alta", responsible: "Lucas Silva", deadline: "2026-05-15", solution: "Agente de Pré-Vendas" },
  { id: "2", name: "Agente de Agendamento — ClinicPro", client: "ClinicPro", status: "implantacao", progress: 60, priority: "media", responsible: "Ana Torres", deadline: "2026-04-30", solution: "Agente de Agendamento" },
  { id: "3", name: "Suporte Nível 1 — TechBridge", client: "TechBridge", status: "ativo", progress: 100, priority: "alta", responsible: "Lucas Silva", deadline: "2026-03-01", solution: "Agente de Suporte Técnico" },
  { id: "4", name: "Agente Comercial — TechBridge", client: "TechBridge", status: "planejamento", progress: 20, priority: "media", responsible: "Carla Mendes", deadline: "2026-06-01", solution: "Agente de Vendas" },
  { id: "5", name: "Cobrança Inteligente — Habitat", client: "Habitat Imóveis", status: "testes", progress: 75, priority: "alta", responsible: "Ana Torres", deadline: "2026-04-20", solution: "Agente de Cobrança" },
  { id: "6", name: "Atendimento Multicanal — EduFlex", client: "EduFlex", status: "ativo", progress: 90, priority: "baixa", responsible: "Carla Mendes", deadline: "2026-04-10", solution: "Agente de Atendimento" },
  { id: "7", name: "Pós-Venda Automatizado — EduFlex", client: "EduFlex", status: "descoberta", progress: 10, priority: "media", responsible: "Lucas Silva", deadline: "2026-07-01", solution: "Agente de Pós-Venda" },
  { id: "8", name: "Cobrança — FinControl", client: "FinControl", status: "implantacao", progress: 40, priority: "alta", responsible: "Ana Torres", deadline: "2026-05-10", solution: "Agente de Cobrança" },
];

export const projectStatuses: Record<string, { label: string; color: string }> = {
  descoberta: { label: "Descoberta", color: "bg-muted text-muted-foreground" },
  planejamento: { label: "Planejamento", color: "bg-accent/20 text-accent" },
  implantacao: { label: "Implantação", color: "bg-primary/20 text-primary" },
  testes: { label: "Testes", color: "bg-warning/20 text-warning" },
  ativo: { label: "Ativo", color: "bg-success/20 text-success" },
  otimizacao: { label: "Otimização", color: "bg-cyan/20 text-cyan" },
  pausado: { label: "Pausado", color: "bg-muted text-muted-foreground" },
};

export const leadStatuses: Record<string, { label: string; color: string }> = {
  novo: { label: "Novo", color: "bg-primary/20 text-primary" },
  qualificado: { label: "Qualificado", color: "bg-cyan/20 text-cyan" },
  em_negociacao: { label: "Em Negociação", color: "bg-warning/20 text-warning" },
  convertido: { label: "Convertido", color: "bg-success/20 text-success" },
  perdido: { label: "Perdido", color: "bg-destructive/20 text-destructive" },
};
