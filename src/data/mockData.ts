export const leads = [
  { id: 1, name: "Carlos Mendes", company: "TechFlow", status: "Cliente", score: 92, urgency: "Alta", value: "R$ 4.200", lastActivity: "Hoje", seller: "Ana Lima", channel: "WhatsApp" },
  { id: 2, name: "Fernanda Oliveira", company: "DesignCo", status: "Hot Lead", score: 87, urgency: "Crítica", value: "R$ 3.800", lastActivity: "Hoje", seller: "Lucas Costa", channel: "Instagram" },
  { id: 3, name: "Roberto Silva", company: "DataPrime", status: "Warm Lead", score: 74, urgency: "Média", value: "R$ 2.100", lastActivity: "Ontem", seller: "Ana Lima", channel: "WhatsApp" },
  { id: 4, name: "Juliana Rocha", company: "SmartSys", status: "Cliente", score: 95, urgency: "Baixa", value: "R$ 5.500", lastActivity: "2 dias", seller: "Juliana Rocha", channel: "Email" },
  { id: 5, name: "Pedro Almeida", company: "CloudBase", status: "Follow-up", score: 45, urgency: "Baixa", value: "R$ 1.200", lastActivity: "3 dias", seller: "Rafael Santos", channel: "Site" },
  { id: 6, name: "Marina Costa", company: "InnovaLab", status: "Hot Lead", score: 88, urgency: "Crítica", value: "R$ 4.000", lastActivity: "Hoje", seller: "Marcos Pereira", channel: "WhatsApp" },
  { id: 7, name: "André Nascimento", company: "VortexTech", status: "Cliente", score: 91, urgency: "Baixa", value: "R$ 3.200", lastActivity: "Hoje", seller: "Ana Lima", channel: "Instagram" },
  { id: 8, name: "Camila Ferreira", company: "NexGen", status: "Warm Lead", score: 68, urgency: "Média", value: "R$ 1.800", lastActivity: "Ontem", seller: "Lucas Costa", channel: "WhatsApp" },
  { id: 9, name: "Diego Martins", company: "PixelForge", status: "Follow-up", score: 38, urgency: "Baixa", value: "R$ 900", lastActivity: "5 dias", seller: "Rafael Santos", channel: "Email" },
  { id: 10, name: "Isabela Santos", company: "BrightEdge", status: "Hot Lead", score: 82, urgency: "Alta", value: "R$ 2.900", lastActivity: "Hoje", seller: "Marcos Pereira", channel: "Site" },
];

export const weeklyLeadsChart = [
  { sem: "19/02", a: 1, b: 1, c: 1 },
  { sem: "26/02", a: 3, b: 3, c: 2 },
  { sem: "05/03", a: 4, b: 4, c: 3 },
  { sem: "12/03", a: 2, b: 1, c: 2 },
  { sem: "19/03", a: 5, b: 4, c: 4 },
  { sem: "26/03", a: 4, b: 3, c: 6 },
  { sem: "02/04", a: 3, b: 2, c: 3 },
  { sem: "09/04", a: 2, b: 1, c: 1 },
];

export const weeklyActivityChart = [
  { sem: "19/02", leads: 2, clientes: 1 },
  { sem: "26/02", leads: 5, clientes: 2 },
  { sem: "05/03", leads: 7, clientes: 3 },
  { sem: "12/03", leads: 4, clientes: 2 },
  { sem: "19/03", leads: 8, clientes: 5 },
  { sem: "26/03", leads: 7, clientes: 4 },
  { sem: "02/04", leads: 5, clientes: 3 },
  { sem: "09/04", leads: 3, clientes: 2 },
];

export const regionData = [
  { state: "SP", name: "São Paulo", count: 312 },
  { state: "RJ", name: "Rio de Janeiro", count: 15 },
  { state: "MG", name: "Minas Gerais", count: 8 },
  { state: "PR", name: "Paraná", count: 5 },
  { state: "Outros", name: "Outros", count: 12 },
];

export const objections = [
  { name: "Preço alto", count: 14, color: "#A855F7" },
  { name: "Sem orçamento agora", count: 11, color: "#7C3AED" },
  { name: "Preciso consultar sócio", count: 9, color: "#d946ef" },
  { name: "Já uso concorrente", count: 7, color: "#06b6d4" },
  { name: "Não entendi o produto", count: 6, color: "#3b82f6" },
  { name: "Timing ruim", count: 5, color: "#eab308" },
  { name: "Sem necessidade", count: 4, color: "#f97316" },
  { name: "Contrato vigente", count: 3, color: "#22c55e" },
];

export const buyerProfiles = [
  { name: "Decisor direto", count: 18, pct: 37.5, color: "#A855F7" },
  { name: "Influenciador", count: 12, pct: 25, color: "#7C3AED" },
  { name: "Técnico avaliador", count: 8, pct: 16.7, color: "#06b6d4" },
  { name: "Financeiro", count: 5, pct: 10.4, color: "#22c55e" },
  { name: "Usuário final", count: 3, pct: 6.3, color: "#eab308" },
  { name: "Consultor externo", count: 2, pct: 4.2, color: "#d946ef" },
];

export const channelConversion = [
  { name: "WhatsApp", converted: 12, total: 22, pct: 54.5, color: "#22c55e" },
  { name: "Instagram", converted: 4, total: 10, pct: 40, color: "#A855F7" },
  { name: "Email", converted: 2, total: 8, pct: 25, color: "#3b82f6" },
  { name: "Site", converted: 1, total: 5, pct: 20, color: "#eab308" },
  { name: "Indicação", converted: 0, total: 2, pct: 0, color: "#06b6d4" },
  { name: "LinkedIn", converted: 0, total: 1, pct: 0, color: "#d946ef" },
];

export const segments = [
  { name: "Estética", count: 15, color: "#A855F7" },
  { name: "SaaS", count: 12, color: "#7C3AED" },
  { name: "E-commerce", count: 8, color: "#06b6d4" },
  { name: "Educação", count: 5, color: "#22c55e" },
  { name: "Saúde", count: 4, color: "#eab308" },
  { name: "Consultoria", count: 2, color: "#d946ef" },
  { name: "Imobiliário", count: 1, color: "#3b82f6" },
  { name: "Varejo", count: 1, color: "#f97316" },
];

export const buyingSignals = [
  { name: "Perguntou sobre preço", count: 22, color: "#22c55e" },
  { name: "Pediu demo", count: 18, color: "#22c55e" },
  { name: "Comparou concorrentes", count: 14, color: "#22c55e" },
  { name: "Urgência declarada", count: 11, color: "#22c55e" },
  { name: "Mencionou orçamento", count: 9, color: "#22c55e" },
];

export const scoreByStatus = [
  { name: "Cliente", score: 91, count: 19, color: "#22c55e" },
  { name: "Hot Lead", score: 85, count: 6, color: "#ef4444" },
  { name: "Warm Lead", score: 68, count: 11, color: "#eab308" },
  { name: "Follow-up", score: 42, count: 12, color: "rgba(255,255,255,0.35)" },
];

export const sellers = [
  { name: "Ana Lima", leads: 14, clients: 8, conversion: 57.1, hot: 2, warm: 2, followup: 1, lost: 1, revenue: "R$ 10K", score: 58 },
  { name: "Lucas Costa", leads: 10, clients: 4, conversion: 40, hot: 1, warm: 3, followup: 1, lost: 1, revenue: "R$ 8K", score: 55 },
  { name: "Marcos Pereira", leads: 9, clients: 3, conversion: 33.3, hot: 2, warm: 2, followup: 1, lost: 1, revenue: "R$ 7K", score: 52 },
  { name: "Juliana Rocha", leads: 8, clients: 2, conversion: 25, hot: 1, warm: 2, followup: 2, lost: 1, revenue: "R$ 6K", score: 62 },
  { name: "Rafael Santos", leads: 7, clients: 2, conversion: 28.6, hot: 0, warm: 2, followup: 2, lost: 1, revenue: "R$ 5K", score: 48 },
];
