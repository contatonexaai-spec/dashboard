import type {
  Lead,
  Conversa,
  MetricasAgente,
  CicloFunil,
  AnalyticsSemanal,
  Vendedor,
} from "@/types/dashboard";

// ============================================================
// LEADS
// ============================================================
export const leadsMock: Lead[] = [
  {
    id: "1",
    nome: "Carlos Mendes",
    empresa: "TechFlow",
    canal: "whatsapp",
    status: "cliente",
    score: 92,
    urgencia: "alto",
    valor_estimado: 4200,
    vendedor_id: "v1",
    primeira_mensagem: "Quero saber mais sobre a automação",
    ultima_atividade: "Hoje",
    created_at: "2025-04-01T10:00:00Z",
  },
  {
    id: "2",
    nome: "Fernanda Oliveira",
    empresa: "DesignCo",
    canal: "instagram",
    status: "hot_lead",
    score: 87,
    urgencia: "alto",
    valor_estimado: 3800,
    vendedor_id: "v2",
    primeira_mensagem: "Vi o anúncio, como funciona?",
    ultima_atividade: "Hoje",
    created_at: "2025-04-02T09:00:00Z",
  },
  {
    id: "3",
    nome: "Roberto Silva",
    empresa: "DataPrime",
    canal: "whatsapp",
    status: "warm_lead",
    score: 74,
    urgencia: "medio",
    valor_estimado: 2100,
    vendedor_id: "v1",
    primeira_mensagem: "Preciso de uma proposta",
    ultima_atividade: "Ontem",
    created_at: "2025-04-03T11:30:00Z",
  },
  {
    id: "4",
    nome: "Juliana Rocha",
    empresa: "SmartSys",
    canal: "formulario",
    status: "cliente",
    score: 95,
    urgencia: "baixo",
    valor_estimado: 5500,
    vendedor_id: "v4",
    primeira_mensagem: "Recebi o link por email",
    ultima_atividade: "2 dias",
    created_at: "2025-04-04T08:15:00Z",
  },
  {
    id: "5",
    nome: "Pedro Almeida",
    empresa: "CloudBase",
    canal: "formulario",
    status: "follow_up",
    score: 45,
    urgencia: "baixo",
    valor_estimado: 1200,
    vendedor_id: "v5",
    primeira_mensagem: "Quero entender melhor",
    ultima_atividade: "3 dias",
    created_at: "2025-04-05T14:20:00Z",
  },
  {
    id: "6",
    nome: "Marina Costa",
    empresa: "InnovaLab",
    canal: "whatsapp",
    status: "hot_lead",
    score: 88,
    urgencia: "alto",
    valor_estimado: 4000,
    vendedor_id: "v3",
    primeira_mensagem: "Quero fechar essa semana",
    ultima_atividade: "Hoje",
    created_at: "2025-04-06T09:45:00Z",
  },
  {
    id: "7",
    nome: "André Nascimento",
    empresa: "VortexTech",
    canal: "instagram",
    status: "cliente",
    score: 91,
    urgencia: "baixo",
    valor_estimado: 3200,
    vendedor_id: "v1",
    primeira_mensagem: "Indicação da Marina",
    ultima_atividade: "Hoje",
    created_at: "2025-04-07T13:10:00Z",
  },
  {
    id: "8",
    nome: "Camila Ferreira",
    empresa: "NexGen",
    canal: "whatsapp",
    status: "warm_lead",
    score: 68,
    urgencia: "medio",
    valor_estimado: 1800,
    vendedor_id: "v2",
    primeira_mensagem: "Tenho dúvidas sobre integração",
    ultima_atividade: "Ontem",
    created_at: "2025-04-08T10:00:00Z",
  },
  {
    id: "9",
    nome: "Diego Martins",
    empresa: "PixelForge",
    canal: "formulario",
    status: "follow_up",
    score: 38,
    urgencia: "baixo",
    valor_estimado: 900,
    vendedor_id: "v5",
    primeira_mensagem: "Ainda estou avaliando",
    ultima_atividade: "5 dias",
    created_at: "2025-04-09T15:30:00Z",
  },
  {
    id: "10",
    nome: "Isabela Santos",
    empresa: "BrightEdge",
    canal: "formulario",
    status: "hot_lead",
    score: 82,
    urgencia: "alto",
    valor_estimado: 2900,
    vendedor_id: "v3",
    primeira_mensagem: "Preciso pra ontem",
    ultima_atividade: "Hoje",
    created_at: "2025-04-10T11:00:00Z",
  },
];

// ============================================================
// VENDEDORES (standby na UI mas tipados para uso futuro)
// ============================================================
export const vendedoresMock: Vendedor[] = [
  { id: "v1", nome: "Ana Lima", email: "ana@nexa.ai", ativo: true },
  { id: "v2", nome: "Lucas Costa", email: "lucas@nexa.ai", ativo: true },
  { id: "v3", nome: "Marcos Pereira", email: "marcos@nexa.ai", ativo: true },
  { id: "v4", nome: "Juliana Rocha", email: "juliana@nexa.ai", ativo: true },
  { id: "v5", nome: "Rafael Santos", email: "rafael@nexa.ai", ativo: true },
];

// ============================================================
// CONVERSAS
// ============================================================
export const conversasMock: Conversa[] = [
  {
    id: "1",
    lead: { nome: "Mariana Figueiredo", empresa: "Studio MF", iniciais: "MF" },
    canal: "whatsapp",
    status: "cliente",
    score: 76,
    totalMensagens: 32,
    intervencaoHumana: false,
    ultimaMensagem: { texto: "Perfeito! Vou assinar o contrato hoje mesmo.", hora: "14:32", data: "Hoje" },
    mensagens: [
      { id: "m1", lead_id: "c1", remetente: "lead", texto: "Oi, vi que vocês trabalham com automação de WhatsApp", tipo: "texto", canal: "whatsapp", hora: "10:15", data: "27/03", created_at: "2025-03-27T10:15:00Z" },
      { id: "m2", lead_id: "c1", remetente: "agente", texto: "Olá Mariana! Sim, a Nexa AI automatiza todo o seu atendimento via WhatsApp com inteligência artificial. Posso te explicar como funciona?", tipo: "texto", canal: "whatsapp", hora: "10:15", data: "27/03", created_at: "2025-03-27T10:15:30Z" },
      { id: "m3", lead_id: "c1", remetente: "lead", texto: "Sim! Quanto custa?", tipo: "texto", canal: "whatsapp", hora: "10:18", data: "27/03", created_at: "2025-03-27T10:18:00Z" },
      { id: "m4", lead_id: "c1", remetente: "agente", texto: "Nossos planos começam a partir de R$ 497/mês. O valor varia conforme o volume de atendimentos e funcionalidades que você precisa. Posso preparar uma proposta personalizada?", tipo: "texto", canal: "whatsapp", hora: "10:18", data: "27/03", created_at: "2025-03-27T10:18:45Z" },
      { id: "m5", lead_id: "c1", remetente: "lead", texto: "Pode sim, meu volume é de uns 200 atendimentos por mês", tipo: "texto", canal: "whatsapp", hora: "10:22", data: "27/03", created_at: "2025-03-27T10:22:00Z" },
      { id: "m6", lead_id: "c1", remetente: "agente", texto: "Ótimo! Para esse volume, o plano Growth seria ideal. Vou preparar a proposta e envio ainda hoje. Qual seu e-mail?", tipo: "texto", canal: "whatsapp", hora: "10:22", data: "27/03", created_at: "2025-03-27T10:22:30Z" },
      { id: "m7", lead_id: "c1", remetente: "lead", texto: "Perfeito! Vou assinar o contrato hoje mesmo.", tipo: "texto", canal: "whatsapp", hora: "14:32", data: "28/03", created_at: "2025-03-28T14:32:00Z" },
    ],
  },
  {
    id: "2",
    lead: { nome: "Carlos Henrique", empresa: "CH Advocacia", iniciais: "CH" },
    canal: "whatsapp",
    status: "hot_lead",
    score: 71,
    totalMensagens: 18,
    intervencaoHumana: true,
    ultimaMensagem: { texto: "Preciso falar com alguém da equipe comercial", hora: "09:45", data: "Hoje" },
    mensagens: [
      { id: "m8", lead_id: "c2", remetente: "lead", texto: "Bom dia, tenho interesse na automação para escritório de advocacia", tipo: "texto", canal: "whatsapp", hora: "09:00", data: "28/03", created_at: "2025-03-28T09:00:00Z" },
      { id: "m9", lead_id: "c2", remetente: "agente", texto: "Bom dia Carlos! Temos soluções específicas para o setor jurídico. O que você gostaria de automatizar?", tipo: "texto", canal: "whatsapp", hora: "09:00", data: "28/03", created_at: "2025-03-28T09:00:30Z" },
      { id: "m10", lead_id: "c2", remetente: "lead", texto: "Agendamento de consultas e triagem de casos", tipo: "texto", canal: "whatsapp", hora: "09:12", data: "28/03", created_at: "2025-03-28T09:12:00Z" },
      { id: "m11", lead_id: "c2", remetente: "agente", texto: "Excelente! Nosso módulo jurídico inclui agendamento inteligente, triagem por área do direito e follow-up automático. Quer ver uma demonstração?", tipo: "texto", canal: "whatsapp", hora: "09:12", data: "28/03", created_at: "2025-03-28T09:12:30Z" },
      { id: "m12", lead_id: "c2", remetente: "lead", texto: "Preciso falar com alguém da equipe comercial", tipo: "texto", canal: "whatsapp", hora: "09:45", data: "28/03", created_at: "2025-03-28T09:45:00Z" },
      { id: "m13", lead_id: "c2", remetente: "humano", texto: "Oi Carlos! Aqui é a Ana da equipe comercial. Vou te ajudar pessoalmente. Pode me contar mais sobre o volume de atendimentos do escritório?", tipo: "texto", canal: "whatsapp", hora: "09:50", data: "28/03", created_at: "2025-03-28T09:50:00Z" },
    ],
  },
  {
    id: "3",
    lead: { nome: "Fernanda Lima", empresa: "Clínica Estética FL", iniciais: "FL" },
    canal: "instagram",
    status: "warm_lead",
    score: 58,
    totalMensagens: 12,
    intervencaoHumana: false,
    ultimaMensagem: { texto: "Vou pensar e volto semana que vem", hora: "16:20", data: "Ontem" },
    mensagens: [
      { id: "m14", lead_id: "c3", remetente: "lead", texto: "Vi o anúncio de vocês no Instagram, como funciona?", tipo: "texto", canal: "instagram", hora: "15:00", data: "27/03", created_at: "2025-03-27T15:00:00Z" },
      { id: "m15", lead_id: "c3", remetente: "agente", texto: "Oi Fernanda! Que bom que nos encontrou! A Nexa AI cria agentes de IA que atendem seus clientes 24h pelo WhatsApp. Para clínicas de estética, automatizamos agendamento, confirmação e follow-up.", tipo: "texto", canal: "instagram", hora: "15:00", data: "27/03", created_at: "2025-03-27T15:00:30Z" },
      { id: "m16", lead_id: "c3", remetente: "lead", texto: "Interessante, mas estou com receio de ser muito robótico", tipo: "texto", canal: "instagram", hora: "15:15", data: "27/03", created_at: "2025-03-27T15:15:00Z" },
      { id: "m17", lead_id: "c3", remetente: "agente", texto: "Entendo sua preocupação! Nossos agentes são treinados com o tom de voz da sua clínica. Os pacientes não percebem que é IA. Posso mostrar exemplos reais?", tipo: "texto", canal: "instagram", hora: "15:15", data: "27/03", created_at: "2025-03-27T15:15:30Z" },
      { id: "m18", lead_id: "c3", remetente: "lead", texto: "Vou pensar e volto semana que vem", tipo: "texto", canal: "instagram", hora: "16:20", data: "27/03", created_at: "2025-03-27T16:20:00Z" },
    ],
  },
  {
    id: "4",
    lead: { nome: "Roberto Silva", empresa: "Auto Center RS", iniciais: "RS" },
    canal: "whatsapp",
    status: "cliente",
    score: 82,
    totalMensagens: 45,
    intervencaoHumana: false,
    ultimaMensagem: { texto: "O agente está funcionando perfeitamente, parabéns!", hora: "11:00", data: "Ontem" },
    mensagens: [
      { id: "m19", lead_id: "c4", remetente: "lead", texto: "O agente está funcionando perfeitamente, parabéns!", tipo: "texto", canal: "whatsapp", hora: "11:00", data: "27/03", created_at: "2025-03-27T11:00:00Z" },
      { id: "m20", lead_id: "c4", remetente: "agente", texto: "Obrigado Roberto! Fico feliz que está satisfeito. Se precisar de qualquer ajuste, estamos aqui!", tipo: "texto", canal: "whatsapp", hora: "11:00", data: "27/03", created_at: "2025-03-27T11:00:30Z" },
    ],
  },
  {
    id: "5",
    lead: { nome: "Patricia Mendes", empresa: "Pet Care PM", iniciais: "PM" },
    canal: "whatsapp",
    status: "follow_up",
    score: 42,
    totalMensagens: 8,
    intervencaoHumana: false,
    ultimaMensagem: { texto: "No momento não tenho orçamento, talvez mês que vem", hora: "13:40", data: "26/03" },
    mensagens: [
      { id: "m21", lead_id: "c5", remetente: "lead", texto: "Olá, quanto custa a automação?", tipo: "texto", canal: "whatsapp", hora: "13:00", data: "26/03", created_at: "2025-03-26T13:00:00Z" },
      { id: "m22", lead_id: "c5", remetente: "agente", texto: "Oi Patricia! Os planos começam em R$ 497/mês. Temos condições especiais para pet shops. Quer saber mais?", tipo: "texto", canal: "whatsapp", hora: "13:00", data: "26/03", created_at: "2025-03-26T13:00:30Z" },
      { id: "m23", lead_id: "c5", remetente: "lead", texto: "No momento não tenho orçamento, talvez mês que vem", tipo: "texto", canal: "whatsapp", hora: "13:40", data: "26/03", created_at: "2025-03-26T13:40:00Z" },
      { id: "m24", lead_id: "c5", remetente: "agente", texto: "Sem problemas, Patricia! Vou te enviar mais informações por aqui e podemos conversar quando for melhor pra você.", tipo: "texto", canal: "whatsapp", hora: "13:40", data: "26/03", created_at: "2025-03-26T13:40:30Z" },
    ],
  },
  {
    id: "6",
    lead: { nome: "Lucas Andrade", empresa: "LA Contabilidade", iniciais: "LA" },
    canal: "whatsapp",
    status: "hot_lead",
    score: 69,
    totalMensagens: 22,
    intervencaoHumana: false,
    ultimaMensagem: { texto: "Pode me enviar o contrato para análise?", hora: "10:20", data: "Hoje" },
    mensagens: [
      { id: "m25", lead_id: "c6", remetente: "lead", texto: "Pode me enviar o contrato para análise?", tipo: "texto", canal: "whatsapp", hora: "10:20", data: "28/03", created_at: "2025-03-28T10:20:00Z" },
      { id: "m26", lead_id: "c6", remetente: "agente", texto: "Claro Lucas! Estou enviando o contrato agora. Qualquer dúvida sobre os termos, estou à disposição.", tipo: "texto", canal: "whatsapp", hora: "10:20", data: "28/03", created_at: "2025-03-28T10:20:30Z" },
    ],
  },
  {
    id: "7",
    lead: { nome: "Amanda Costa", empresa: "Pilates & Bem Estar", iniciais: "AC" },
    canal: "instagram",
    status: "warm_lead",
    score: 55,
    totalMensagens: 15,
    intervencaoHumana: false,
    ultimaMensagem: { texto: "Vocês integram com o sistema da Tecnofit?", hora: "17:30", data: "Ontem" },
    mensagens: [
      { id: "m27", lead_id: "c7", remetente: "lead", texto: "Vocês integram com o sistema da Tecnofit?", tipo: "texto", canal: "instagram", hora: "17:30", data: "27/03", created_at: "2025-03-27T17:30:00Z" },
      { id: "m28", lead_id: "c7", remetente: "agente", texto: "Oi Amanda! Sim, integramos com diversos sistemas de gestão para estúdios, incluindo Tecnofit. A integração é feita via API.", tipo: "texto", canal: "instagram", hora: "17:30", data: "27/03", created_at: "2025-03-27T17:30:30Z" },
    ],
  },
  {
    id: "8",
    lead: { nome: "Diego Ferreira", empresa: "DF Seguros", iniciais: "DF" },
    canal: "whatsapp",
    status: "cliente",
    score: 74,
    totalMensagens: 38,
    intervencaoHumana: true,
    ultimaMensagem: { texto: "Quero adicionar mais um número ao plano", hora: "08:15", data: "Hoje" },
    mensagens: [
      { id: "m29", lead_id: "c8", remetente: "lead", texto: "Quero adicionar mais um número ao plano", tipo: "texto", canal: "whatsapp", hora: "08:15", data: "28/03", created_at: "2025-03-28T08:15:00Z" },
      { id: "m30", lead_id: "c8", remetente: "agente", texto: "Oi Diego! Para adicionar um novo número, vou transferir para nossa equipe técnica que fará a configuração.", tipo: "texto", canal: "whatsapp", hora: "08:15", data: "28/03", created_at: "2025-03-28T08:15:30Z" },
      { id: "m31", lead_id: "c8", remetente: "humano", texto: "Fala Diego! Aqui é o Carlos. Vou configurar o novo número agora. Me passa o número com DDD.", tipo: "texto", canal: "whatsapp", hora: "08:22", data: "28/03", created_at: "2025-03-28T08:22:00Z" },
    ],
  },
  {
    id: "9",
    lead: { nome: "Vanessa Ribeiro", empresa: "VR Nutrição", iniciais: "VR" },
    canal: "whatsapp",
    status: "cliente",
    score: 70,
    totalMensagens: 28,
    intervencaoHumana: false,
    ultimaMensagem: { texto: "Tudo certo, obrigada!", hora: "19:00", data: "26/03" },
    mensagens: [
      { id: "m32", lead_id: "c9", remetente: "lead", texto: "Tudo certo, obrigada!", tipo: "texto", canal: "whatsapp", hora: "19:00", data: "26/03", created_at: "2025-03-26T19:00:00Z" },
      { id: "m33", lead_id: "c9", remetente: "agente", texto: "Por nada, Vanessa! Qualquer coisa estou aqui. Bom final de semana!", tipo: "texto", canal: "whatsapp", hora: "19:00", data: "26/03", created_at: "2025-03-26T19:00:30Z" },
    ],
  },
  {
    id: "10",
    lead: { nome: "Thiago Ramos", empresa: "Imobiliária TR", iniciais: "TR" },
    canal: "whatsapp",
    status: "hot_lead",
    score: 68,
    totalMensagens: 20,
    intervencaoHumana: false,
    ultimaMensagem: { texto: "Quero fechar, como faço o pagamento?", hora: "15:50", data: "Hoje" },
    mensagens: [
      { id: "m34", lead_id: "c10", remetente: "lead", texto: "Quero fechar, como faço o pagamento?", tipo: "texto", canal: "whatsapp", hora: "15:50", data: "28/03", created_at: "2025-03-28T15:50:00Z" },
      { id: "m35", lead_id: "c10", remetente: "agente", texto: "Que ótima notícia Thiago! O pagamento pode ser feito via PIX, boleto ou cartão de crédito. Vou gerar o link agora!", tipo: "texto", canal: "whatsapp", hora: "15:50", data: "28/03", created_at: "2025-03-28T15:50:30Z" },
    ],
  },
];

// ============================================================
// MÉTRICAS DO AGENTE
// ============================================================
export const metricasAgenteMock: MetricasAgente = {
  final_de_funil: "1d 20h",
  final_de_funil_leads: 4,
  tempo_ate_final: "18h 49m",
  tempo_ate_final_leads: 8,
  tempo_medio_conversa: "1d 0h",
  tempo_medio_conversa_atendimentos: 94,
  taxa_intervencao_humana: 9.2,
  intervencoes: 35,
  total_leads: 379,
};

// ============================================================
// CICLOS / FUNIL DE FOLLOW-UP
// ============================================================
export const ciclosFunilMock: CicloFunil[] = [
  { etapa: "Sem Follow Up", leads: 69, tempo_medio: "0h", conversao: 0, ativo: true },
  { etapa: "Follow Up 1", leads: 54, tempo_medio: "12h", conversao: 29.6, ativo: true },
  { etapa: "Follow Up 2", leads: 82, tempo_medio: "1d 8h", conversao: 14.6, ativo: true },
  { etapa: "Follow Up 3", leads: 104, tempo_medio: "2d 4h", conversao: 1.9, ativo: true },
  { etapa: "Follow Up 4", leads: 12, tempo_medio: "3d 12h", conversao: 0, ativo: true },
];

// ============================================================
// ANALYTICS SEMANAL
// ============================================================
export const analyticsMock: AnalyticsSemanal[] = [
  { periodo: "19/02", total_leads: 3, leads_novos: 1, leads_convertidos: 1, receita: 4200, taxa_conversao: 33.3 },
  { periodo: "26/02", total_leads: 8, leads_novos: 2, leads_convertidos: 2, receita: 7800, taxa_conversao: 25 },
  { periodo: "05/03", total_leads: 11, leads_novos: 3, leads_convertidos: 3, receita: 11200, taxa_conversao: 27.3 },
  { periodo: "12/03", total_leads: 5, leads_novos: 2, leads_convertidos: 2, receita: 6400, taxa_conversao: 40 },
  { periodo: "19/03", total_leads: 13, leads_novos: 4, leads_convertidos: 5, receita: 18500, taxa_conversao: 38.5 },
  { periodo: "26/03", total_leads: 13, leads_novos: 6, leads_convertidos: 4, receita: 15800, taxa_conversao: 30.8 },
  { periodo: "02/04", total_leads: 8, leads_novos: 3, leads_convertidos: 3, receita: 11200, taxa_conversao: 37.5 },
  { periodo: "09/04", total_leads: 4, leads_novos: 1, leads_convertidos: 2, receita: 7400, taxa_conversao: 50 },
];

// ============================================================
// Adapter: chart semanal usado pelo Dashboard (a/b/c = qualif/progresso/novos)
// Derivado de analyticsMock para manter uma única fonte de verdade.
// ============================================================
export const weeklyLeadsChartMock = analyticsMock.map((w) => ({
  sem: w.periodo,
  a: w.leads_convertidos,
  b: Math.max(0, w.total_leads - w.leads_novos - w.leads_convertidos),
  c: w.leads_novos,
}));

// ============================================================
// Distribuição regional (mantida para o Dashboard)
// ============================================================
export const regionDataMock = [
  { state: "SP", name: "São Paulo", count: 312 },
  { state: "RJ", name: "Rio de Janeiro", count: 15 },
  { state: "MG", name: "Minas Gerais", count: 8 },
  { state: "PR", name: "Paraná", count: 5 },
  { state: "Outros", name: "Outros", count: 12 },
];
