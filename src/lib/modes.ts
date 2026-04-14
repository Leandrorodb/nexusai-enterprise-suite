import {
  Heart, BarChart3, TrendingUp, Scale, Headphones, Building, Stethoscope,
  Calendar, ClipboardList, DollarSign, FileText, Bot, Users, MessageSquare,
  PhoneCall, Home, Zap, Activity,
  LayoutDashboard, BookOpen, GitBranch, Plug, UsersRound, Settings, CreditCard
} from "lucide-react";

export interface AgentTemplate {
  name: string;
  description: string;
  tone: string;
  system_instructions: string;
}

export interface SidebarModule {
  key: string;     // maps to allModules key in PremiumSidebar
  label: string;   // overrides the default label
  icon?: any;      // optional icon override
}

export interface ModeConfig {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  icon: any;
  color: string;
  bg: string;
  border: string;
  gradient: string;
  emoji: string;
  kpis: Array<{ label: string; unit?: string }>;
  quickActions: Array<{ label: string; desc: string; icon: any; href: string }>;
  agentTemplates: AgentTemplate[];
  terminology: {
    contacts: string;
    conversations: string;
    documents: string;
    knowledge: string;
  };
  activityItems: Array<{ icon: any; label: string; detail: string; time: string; color: string }>;
  statusItems: Array<{ label: string; value: string; status: "green" | "yellow" | "blue" | "amber" }>;
  sidebarModules: SidebarModule[];  // mode-specific navigation
}

export const MODES: ModeConfig[] = [
  {
    id: "clinica",
    name: "Clínica",
    subtitle: "Saúde & Consultórios",
    description: "Automação completa de recepção, triagem, agendamento e lembretes de consulta. Atenda mais pacientes sem aumentar a equipe.",
    icon: Stethoscope,
    color: "text-teal-400",
    bg: "bg-teal-500/10",
    border: "border-teal-500/20",
    gradient: "from-teal-500/20 to-transparent",
    emoji: "🏥",
    sidebarModules: [
      { key: "dashboard", label: "Dashboard" },
      { key: "agents", label: "Agentes IA" },
      { key: "contacts", label: "Pacientes" },
      { key: "conversations", label: "Consultas" },
      { key: "knowledge", label: "Protocolos" },
      { key: "settings", label: "Configurações" },
    ],
    kpis: [
      { label: "Consultas Hoje" },
      { label: "Pacientes Atendidos" },
      { label: "Taxa de Confirmação", unit: "%" },
      { label: "Tempo de Triagem", unit: "min" },
    ],
    quickActions: [
      { label: "Ver Agenda do Dia", desc: "Consultas confirmadas", icon: Calendar, href: "/app/conversations" },
      { label: "Agente Recepcionista", desc: "Triagem em tempo real", icon: Bot, href: "/app/agents" },
      { label: "Base de Pacientes", desc: "Prontuários e histórico", icon: Users, href: "/app/contacts" },
      { label: "Protocolos Clínicos", desc: "Base de conhecimento", icon: FileText, href: "/app/knowledge" },
    ],
    agentTemplates: [
      {
        name: "Recepcionista Virtual",
        description: "Agenda consultas e responde dúvidas dos pacientes 24/7.",
        tone: "Empático",
        system_instructions: "Você é a recepcionista virtual de uma clínica médica. Seja extremamente cordial, empática e organizada. Seu objetivo é agendar consultas, confirmar horários, tirar dúvidas sobre especialidades e encaminhar urgências para atendimento humano imediato. Nunca dê diagnósticos ou conselhos médicos.",
      },
      {
        name: "Triagem Inicial",
        description: "Coleta sintomas e direciona o paciente ao especialista correto.",
        tone: "Profissional",
        system_instructions: "Você é um assistente de triagem clínica. Faça perguntas estruturadas sobre os sintomas do paciente, colete informações relevantes como tempo, intensidade e histórico, e indique a especialidade mais adequada. Nunca faça diagnósticos. Encaminhe urgências imediatamente para humanos.",
      },
      {
        name: "Lembrete de Consulta",
        description: "Envia lembretes e confirma presença automaticamente.",
        tone: "Amigável",
        system_instructions: "Você é o assistente de lembretes de uma clínica. Envie mensagens amigáveis para confirmar consultas agendadas, explique o que o paciente deve levar, e processe confirmações ou cancelamentos de forma eficiente.",
      },
    ],
    terminology: {
      contacts: "Pacientes",
      conversations: "Consultas",
      documents: "Prontuários",
      knowledge: "Protocolos Clínicos",
    },
    activityItems: [
      { icon: Calendar, label: "Consulta agendada via agente", detail: "Ana Souza — Dr. Carlos — 15h30", time: "5 min atrás", color: "text-teal-400" },
      { icon: MessageSquare, label: "Triagem concluída automaticamente", detail: "Pedro Alves — urgência baixa → Clínico Geral", time: "23 min atrás", color: "text-primary" },
      { icon: Bot, label: "Agente Recepcionista confirmou 6 consultas", detail: "Via WhatsApp — sem intervenção humana", time: "1h atrás", color: "text-cyan-400" },
      { icon: Users, label: "Novo paciente cadastrado", detail: "Fernanda Lima — primeira consulta", time: "2h atrás", color: "text-green-400" },
    ],
    statusItems: [
      { label: "Agenda Hoje", value: "8 consultas", status: "green" },
      { label: "Agente Recepção", value: "Online", status: "green" },
      { label: "Fila de Espera", value: "2 pacientes", status: "yellow" },
    ],
  },
  {
    id: "contabilidade",
    name: "Contabilidade",
    subtitle: "Escritórios Contábeis",
    description: "Colete documentos dos clientes automaticamente, monitore prazos fiscais e envie notificações sem precisar ligar para ninguém.",
    icon: BarChart3,
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
    gradient: "from-amber-500/20 to-transparent",
    emoji: "📊",
    sidebarModules: [
      { key: "dashboard", label: "Dashboard" },
      { key: "agents", label: "Agentes IA" },
      { key: "contacts", label: "Clientes" },
      { key: "documents", label: "Obrigações" },
      { key: "conversations", label: "Atendimentos" },
      { key: "knowledge", label: "Base Tributária" },
      { key: "settings", label: "Configurações" },
    ],
    kpis: [
      { label: "Obrigações Abertas" },
      { label: "Documentos Pendentes" },
      { label: "Clientes em Dia", unit: "%" },
      { label: "Prazo Crítico", unit: "dias" },
    ],
    quickActions: [
      { label: "Obrigações Fiscais", desc: "Prazos e guias pendentes", icon: ClipboardList, href: "/app/documents" },
      { label: "Agente Fiscal", desc: "Coleta automática", icon: Bot, href: "/app/agents" },
      { label: "Carteira de Clientes", desc: "Todos os clientes ativos", icon: Users, href: "/app/contacts" },
      { label: "Templates Fiscais", desc: "Modelos tributários", icon: FileText, href: "/app/knowledge" },
    ],
    agentTemplates: [
      {
        name: "Assistente Fiscal",
        description: "Notifica clientes sobre prazos e documentos pendentes.",
        tone: "Profissional",
        system_instructions: "Você é o assistente fiscal de um escritório de contabilidade. Sua função é notificar clientes sobre prazos de entrega de documentos, obrigações fiscais pendentes e guias a recolher. Seja preciso, profissional e urgente quando necessário. Nunca forneça orientação tributária sem validação do contador responsável.",
      },
      {
        name: "Coletor de Documentos",
        description: "Solicita e monitora a entrega de documentos mensais.",
        tone: "Profissional",
        system_instructions: "Você é o assistente de coleta de documentos de um escritório contábil. Solicite documentos mensais (notas fiscais, extratos, folha de pagamento) de forma organizada e persistente. Registre o que foi recebido e o que está pendente. Seja cordial mas firme com os prazos.",
      },
    ],
    terminology: {
      contacts: "Clientes",
      conversations: "Atendimentos",
      documents: "Obrigações Fiscais",
      knowledge: "Base Tributária",
    },
    activityItems: [
      { icon: ClipboardList, label: "DARF gerada automaticamente", detail: "IRPJ — vencimento em 5 dias", time: "12 min atrás", color: "text-amber-400" },
      { icon: MessageSquare, label: "Cliente notificado sobre pendência", detail: "Empresa Alfa Ltda — notas do mês", time: "45 min atrás", color: "text-primary" },
      { icon: Bot, label: "Agente coletou 3 declarações", detail: "Clientes atualizados automaticamente", time: "2h atrás", color: "text-cyan-400" },
      { icon: FileText, label: "Balanço enviado automaticamente", detail: "Relatório março — 12 clientes", time: "3h atrás", color: "text-green-400" },
    ],
    statusItems: [
      { label: "Obrigações Abertas", value: "4 prazos", status: "yellow" },
      { label: "Agente Fiscal", value: "Online", status: "green" },
      { label: "Clientes em Dia", value: "92%", status: "green" },
    ],
  },
  {
    id: "vendas",
    name: "Vendas",
    subtitle: "CRM & Equipes Comerciais",
    description: "Um SDR trabalhando 24/7. Qualifique leads, faça follow-up automático e empurre oportunidades pelo funil sem esforço manual.",
    icon: TrendingUp,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
    gradient: "from-blue-500/20 to-transparent",
    emoji: "💼",
    sidebarModules: [
      { key: "dashboard", label: "Dashboard" },
      { key: "agents", label: "Agentes IA" },
      { key: "contacts", label: "Leads & Pipeline" },
      { key: "conversations", label: "Negociações" },
      { key: "analytics", label: "Conversão" },
      { key: "knowledge", label: "Scripts de Venda" },
      { key: "settings", label: "Configurações" },
    ],
    kpis: [
      { label: "Leads Capturados" },
      { label: "Em Negociação" },
      { label: "Taxa de Conversão", unit: "%" },
      { label: "Ticket Médio", unit: "R$" },
    ],
    quickActions: [
      { label: "Pipeline de Leads", desc: "Leads qualificados hoje", icon: TrendingUp, href: "/app/contacts" },
      { label: "Agente SDR", desc: "Qualificação automática", icon: Bot, href: "/app/agents" },
      { label: "Follow-ups Pendentes", desc: "Conversas ativas", icon: MessageSquare, href: "/app/conversations" },
      { label: "Performance de Conversão", desc: "Métricas de vendas", icon: BarChart3, href: "/app/analytics" },
    ],
    agentTemplates: [
      {
        name: "SDR Qualificador",
        description: "Qualifica leads e agenda demos com o time de vendas.",
        tone: "Persuasivo",
        system_instructions: "Você é um SDR (Sales Development Representative) focado em prospecção B2B. Faça perguntas abertas para entender os desafios do lead, qualifique orçamento e prazo (BANT). Não tente fechar, apenas gere interesse e agende uma reunião com o time. Seja energético, confiante e empático.",
      },
      {
        name: "Follow-up Automático",
        description: "Mantém contato e reaquece leads frios.",
        tone: "Amigável",
        system_instructions: "Você é um especialista em follow-up comercial. Seu objetivo é reengajar leads que não responderam, mandando mensagens personalizadas e relevantes. Varie a abordagem a cada contato — não seja repetitivo. Após 3 tentativas sem resposta, sinalize para o gestor.",
      },
    ],
    terminology: {
      contacts: "Leads",
      conversations: "Negociações",
      documents: "Propostas",
      knowledge: "Scripts de Vendas",
    },
    activityItems: [
      { icon: DollarSign, label: "Lead qualificado com score 94", detail: "Roberto Alves — Demo agendada", time: "8 min atrás", color: "text-green-400" },
      { icon: MessageSquare, label: "Follow-up enviado via agente", detail: "Juliana Costa — 3° contato via WhatsApp", time: "31 min atrás", color: "text-primary" },
      { icon: Bot, label: "Agente SDR fechou 2 demos hoje", detail: "Reuniões com AEs amanhã", time: "1h atrás", color: "text-cyan-400" },
      { icon: TrendingUp, label: "Pipeline atualizado automaticamente", detail: "5 novos leads qualificados", time: "2h atrás", color: "text-blue-400" },
    ],
    statusItems: [
      { label: "Pipeline Ativo", value: "14 leads", status: "green" },
      { label: "Agente SDR", value: "Online", status: "green" },
      { label: "Taxa de Conversão", value: "23%", status: "blue" },
    ],
  },
  {
    id: "juridico",
    name: "Jurídico",
    subtitle: "Escritórios e Departamentos",
    description: "Triagem inteligente de casos, classificação de urgência e atendimento inicial para clientes — sem sobrecarregar os advogados.",
    icon: Scale,
    color: "text-violet-400",
    bg: "bg-violet-500/10",
    border: "border-violet-500/20",
    gradient: "from-violet-500/20 to-transparent",
    emoji: "⚖️",
    sidebarModules: [
      { key: "dashboard", label: "Dashboard" },
      { key: "agents", label: "Agentes IA" },
      { key: "contacts", label: "Clientes" },
      { key: "conversations", label: "Casos" },
      { key: "documents", label: "Petições & Docs" },
      { key: "knowledge", label: "Jurisprudência" },
      { key: "settings", label: "Configurações" },
    ],
    kpis: [
      { label: "Casos Abertos" },
      { label: "Triagens Hoje" },
      { label: "Atendimento Médio", unit: "min" },
      { label: "Taxa de Resolução", unit: "%" },
    ],
    quickActions: [
      { label: "Fila de Triagem", desc: "Casos aguardando análise", icon: ClipboardList, href: "/app/conversations" },
      { label: "Agente Jurídico", desc: "Triagem e classificação", icon: Bot, href: "/app/agents" },
      { label: "Base de Clientes", desc: "Carteira ativa", icon: Users, href: "/app/contacts" },
      { label: "Jurisprudência e Modelos", desc: "Documentos técnicos", icon: FileText, href: "/app/knowledge" },
    ],
    agentTemplates: [
      {
        name: "Triagem Jurídica",
        description: "Coleta informações iniciais e classifica o tipo de caso.",
        tone: "Profissional",
        system_instructions: "Você é o assistente de triagem de um escritório de advocacia. Aborde os clientes com profissionalismo e empatia. Colete informações sobre o caso: natureza do problema, partes envolvidas, documentos disponíveis e cronologia. Classifique (cível, trabalhista, penal, família) e indique urgência. Nunca dê orientação jurídica — apenas coleta e triagem.",
      },
    ],
    terminology: {
      contacts: "Clientes",
      conversations: "Casos",
      documents: "Petições & Contratos",
      knowledge: "Jurisprudência",
    },
    activityItems: [
      { icon: Scale, label: "Caso triado e classificado", detail: "Maria Santos — Direito Trabalhista", time: "10 min atrás", color: "text-violet-400" },
      { icon: MessageSquare, label: "Atendimento inicial concluído", detail: "João Lima — documentação coletada", time: "40 min atrás", color: "text-primary" },
      { icon: Bot, label: "Agente classificou 4 casos hoje", detail: "2 cíveis, 1 trabalhista, 1 família", time: "2h atrás", color: "text-cyan-400" },
      { icon: FileText, label: "Contrato gerado automaticamente", detail: "Modelo de honorários — aprovado", time: "3h atrás", color: "text-green-400" },
    ],
    statusItems: [
      { label: "Casos Abertos", value: "7 processos", status: "yellow" },
      { label: "Agente de Triagem", value: "Online", status: "green" },
      { label: "Taxa de Captação", value: "+18%", status: "blue" },
    ],
  },
  {
    id: "suporte",
    name: "Suporte",
    subtitle: "Help Desk & Atendimento",
    description: "Resolva até 80% dos tickets automaticamente. Escalone apenas o que realmente precisa de um humano, com contexto completo.",
    icon: Headphones,
    color: "text-green-400",
    bg: "bg-green-500/10",
    border: "border-green-500/20",
    gradient: "from-green-500/20 to-transparent",
    emoji: "🎧",
    sidebarModules: [
      { key: "dashboard", label: "Dashboard" },
      { key: "agents", label: "Agentes IA" },
      { key: "conversations", label: "Tickets" },
      { key: "contacts", label: "Usuários" },
      { key: "analytics", label: "SLA & CSAT" },
      { key: "knowledge", label: "Base de Soluções" },
      { key: "settings", label: "Configurações" },
    ],
    kpis: [
      { label: "Tickets Abertos" },
      { label: "Resolvidos Hoje" },
      { label: "SLA Cumprido", unit: "%" },
      { label: "CSAT Médio" },
    ],
    quickActions: [
      { label: "Fila de Tickets", desc: "Tickets aguardando resolução", icon: ClipboardList, href: "/app/conversations" },
      { label: "Agente de Suporte", desc: "Resolução automática", icon: Bot, href: "/app/agents" },
      { label: "Base de Usuários", desc: "Histórico de clientes", icon: Users, href: "/app/contacts" },
      { label: "Documentação Técnica", desc: "FAQs e guias", icon: FileText, href: "/app/knowledge" },
    ],
    agentTemplates: [
      {
        name: "Atendimento Nível 1",
        description: "Resolve tickets comuns sem intervenção humana.",
        tone: "Amigável",
        system_instructions: "Você é o agente de suporte Nível 1. Resolva problemas comuns com base na documentação fornecida. Seja paciente, claro e didático. Se não conseguir resolver em até 3 tentativas, colete todos os dados técnicos e escalone para o time N2 com um resumo completo.",
      },
    ],
    terminology: {
      contacts: "Usuários",
      conversations: "Tickets",
      documents: "Documentação",
      knowledge: "Base de Soluções",
    },
    activityItems: [
      { icon: Headphones, label: "Ticket #4821 resolvido automaticamente", detail: "Problema de login — senha redefinida", time: "3 min atrás", color: "text-green-400" },
      { icon: MessageSquare, label: "Escalonamento N2 criado", detail: "Bug crítico — relatório enviado", time: "28 min atrás", color: "text-yellow-400" },
      { icon: Bot, label: "Agente resolveu 14 tickets hoje", detail: "Sem intervenção humana — SLA 100%", time: "1h atrás", color: "text-cyan-400" },
      { icon: Activity, label: "CSAT score atualizado", detail: "4.9/5.0 — últimas 24 horas", time: "2h atrás", color: "text-primary" },
    ],
    statusItems: [
      { label: "Tickets Abertos", value: "23", status: "yellow" },
      { label: "SLA Cumprido", value: "97%", status: "green" },
      { label: "Agente N1", value: "Online", status: "green" },
    ],
  },
  {
    id: "imobiliaria",
    name: "Imobiliária",
    subtitle: "Imóveis & Corretoras",
    description: "Qualifique compradores, agende visitas automaticamente e mantenha o interesse dos leads aquecido - tudo sem esforço manual.",
    icon: Home,
    color: "text-orange-400",
    bg: "bg-orange-500/10",
    border: "border-orange-500/20",
    gradient: "from-orange-500/20 to-transparent",
    emoji: "🏠",
    sidebarModules: [
      { key: "dashboard", label: "Dashboard" },
      { key: "agents", label: "Agentes IA" },
      { key: "contacts", label: "Interessados" },
      { key: "conversations", label: "Visitas" },
      { key: "documents", label: "Contratos" },
      { key: "knowledge", label: "Catálogo de Imóveis" },
      { key: "settings", label: "Configurações" },
    ],
    kpis: [
      { label: "Visitas Agendadas" },
      { label: "Imóveis Disponíveis" },
      { label: "Interessados Ativos" },
      { label: "Taxa de Conversão", unit: "%" },
    ],
    quickActions: [
      { label: "Visitas Agendadas", desc: "Agenda do dia", icon: Calendar, href: "/app/conversations" },
      { label: "Agente de Imóveis", desc: "Qualificação e agendamento", icon: Bot, href: "/app/agents" },
      { label: "Interessados", desc: "Leads qualificados", icon: Users, href: "/app/contacts" },
      { label: "Catálogo de Imóveis", desc: "Portfólio disponível", icon: Home, href: "/app/knowledge" },
    ],
    agentTemplates: [
      {
        name: "Consultor de Imóveis",
        description: "Qualifica compradores e agenda visitas automaticamente.",
        tone: "Amigável",
        system_instructions: "Você é um consultor de imóveis virtual. Qualifique o perfil do comprador (tipo de imóvel, região, orçamento, prazo), apresente opções do portfólio e agende visitas. Seja entusiasta e destaque os diferenciais de cada imóvel. Encaminhe leads quentes para um corretor humano.",
      },
    ],
    terminology: {
      contacts: "Interessados",
      conversations: "Visitas",
      documents: "Contratos",
      knowledge: "Catálogo de Imóveis",
    },
    activityItems: [
      { icon: Home, label: "Visita agendada automaticamente", detail: "Apto 3Q — Bairro Jardim — Sábado 10h", time: "7 min atrás", color: "text-orange-400" },
      { icon: MessageSquare, label: "Lead qualificado e direcionado", detail: "Família Silva — orçamento R$500k", time: "35 min atrás", color: "text-primary" },
      { icon: Bot, label: "Agente enviou 8 propostas hoje", detail: "Imóveis selecionados por perfil", time: "1h atrás", color: "text-cyan-400" },
      { icon: Users, label: "Novo interessado cadastrado", detail: "Casal Lima — apartamento 2Q", time: "2h atrás", color: "text-green-400" },
    ],
    statusItems: [
      { label: "Visitas Hoje", value: "5 agendadas", status: "green" },
      { label: "Agente Consultor", value: "Online", status: "green" },
      { label: "Novos Leads", value: "+8 hoje", status: "blue" },
    ],
  },
  {
    id: "geral",
    name: "Geral",
    subtitle: "Para qualquer negócio",
    description: "Configure seus agentes do zero com total flexibilidade. Ideal para empresas que querem personalizar cada aspecto da automação.",
    icon: Zap,
    color: "text-primary",
    bg: "bg-primary/10",
    border: "border-primary/20",
    gradient: "from-primary/20 to-transparent",
    emoji: "⚡",
    sidebarModules: [
      // Geral = full access, all modules shown
      { key: "dashboard", label: "Dashboard" },
      { key: "agents", label: "Agentes" },
      { key: "conversations", label: "Conversas" },
      { key: "contacts", label: "Contatos" },
      { key: "knowledge", label: "Base de Conhecimento" },
      { key: "documents", label: "Documentos" },
      { key: "workflows", label: "Workflows" },
      { key: "integrations", label: "Integrações" },
      { key: "analytics", label: "Analytics" },
      { key: "team", label: "Equipe" },
      { key: "settings", label: "Configurações" },
      { key: "billing", label: "Assinatura" },
    ],
    kpis: [
      { label: "Agentes Ativos" },
      { label: "Interações de IA" },
      { label: "Contatos Capturados" },
      { label: "Documentos" },
    ],
    quickActions: [
      { label: "Criar Agente", desc: "Novo agente customizado", icon: Bot, href: "/app/agents/new" },
      { label: "Base de Conhecimento", desc: "Upload de documentos RAG", icon: FileText, href: "/app/knowledge" },
      { label: "Ver Conversas", desc: "Histórico de interações", icon: MessageSquare, href: "/app/conversations" },
      { label: "Analytics", desc: "Performance dos agentes", icon: BarChart3, href: "/app/analytics" },
    ],
    agentTemplates: [
      {
        name: "Assistente Geral",
        description: "Agente versátil para responder perguntas sobre o seu negócio.",
        tone: "Profissional",
        system_instructions: "Você é um assistente inteligente. Responda perguntas com base nas informações da empresa, seja cordial e profissional. Se não souber a resposta, diga que vai verificar e encaminhe para um humano.",
      },
    ],
    terminology: {
      contacts: "Contatos",
      conversations: "Conversas",
      documents: "Documentos",
      knowledge: "Base de Conhecimento",
    },
    activityItems: [
      { icon: Bot, label: "Agente respondeu 24 mensagens", detail: "Taxa de resolução: 91%", time: "15 min atrás", color: "text-primary" },
      { icon: Users, label: "Novos contatos capturados", detail: "3 leads via chat web", time: "1h atrás", color: "text-cyan-400" },
      { icon: FileText, label: "Documento processado no RAG", detail: "FAQ atualizado no agente", time: "2h atrás", color: "text-green-400" },
      { icon: BarChart3, label: "Relatório semanal gerado", detail: "Enviado para email do admin", time: "3h atrás", color: "text-muted-foreground" },
    ],
    statusItems: [
      { label: "Agentes Ativos", value: "Online", status: "green" },
      { label: "Motor de IA", value: "Gemini", status: "blue" },
      { label: "Disponibilidade", value: "99.9%", status: "green" },
    ],
  },
];

export function getModeById(id: string): ModeConfig {
  return MODES.find(m => m.id === id.toLowerCase()) || MODES[MODES.length - 1];
}

export function getModeColor(status: "green" | "yellow" | "blue" | "amber"): string {
  const map: Record<string, string> = {
    green: "bg-green-400",
    yellow: "bg-yellow-400",
    blue: "bg-primary",
    amber: "bg-amber-400",
  };
  return map[status] || "bg-muted-foreground";
}
