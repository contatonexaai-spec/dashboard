// Tipos centrais do dashboard Nexa.
// Toda informação exibida nos componentes DEVE seguir essas interfaces.
// No futuro, basta trocar a fonte de dados em src/data/mock.ts por chamadas
// reais (ex.: Supabase) sem precisar reescrever os componentes.

export type Canal =
  | "whatsapp"
  | "instagram"
  | "formulario"
  | "google_ads"
  | "indicacao"
  | "evento"
  | "linkedin";

export type LeadStatus =
  | "novo"
  | "warm_lead"
  | "hot_lead"
  | "cliente"
  | "follow_up"
  | "perdido";

export type Urgencia = "baixo" | "medio" | "alto";

export type PerfilComprador =
  | "urgente"
  | "analitico"
  | "sensivel_preco"
  | "pratico"
  | "dependente_aprovacao";

export interface Lead {
  id: string;
  nome: string;
  telefone?: string;
  email?: string;
  empresa: string;
  segmento?: string;
  canal: Canal;
  status: LeadStatus;
  score: number;
  urgencia: Urgencia;
  valor_estimado: number;
  vendedor_id?: string;
  perfil_comprador?: PerfilComprador;
  primeira_mensagem: string;
  ultima_atividade: string;
  data_fechamento?: string;
  created_at: string;
}

export interface Mensagem {
  id: string;
  lead_id: string;
  remetente: "lead" | "agente" | "humano";
  texto: string;
  tipo: "texto" | "audio" | "imagem";
  canal: "whatsapp" | "instagram";
  hora: string;
  data: string;
  created_at: string;
}

export interface Conversa {
  id: string;
  lead: {
    nome: string;
    empresa: string;
    iniciais: string;
  };
  canal: "whatsapp" | "instagram";
  status: LeadStatus;
  score: number;
  totalMensagens: number;
  intervencaoHumana: boolean;
  ultimaMensagem: {
    texto: string;
    hora: string;
    data: string;
  };
  mensagens: Mensagem[];
}

export interface Evento {
  id: string;
  lead_id: string;
  tipo:
    | "lead_criado"
    | "status_alterado"
    | "mensagem_recebida"
    | "mensagem_enviada"
    | "objecao_detectada"
    | "sinal_compra"
    | "intervencao_humana"
    | "proposta_enviada"
    | "contrato_fechado"
    | "lead_perdido"
    | "follow_up_agendado"
    | "follow_up_realizado";
  dados: Record<string, unknown>;
  created_at: string;
}

export interface Objecao {
  id: string;
  lead_id: string;
  tipo:
    | "duvidas_tecnicas"
    | "momento_errado"
    | "integracao_crm"
    | "aprovacao_pendente"
    | "concorrencia"
    | "preco_alto"
    | "resistencia_automacao"
    | "objecao_etica";
  contexto?: string;
  superada: boolean;
  created_at: string;
}

export interface Venda {
  id: string;
  lead_id: string;
  vendedor_id: string;
  valor: number;
  tipo: "mensal" | "avulso" | "pacote";
  created_at: string;
}

export interface Vendedor {
  id: string;
  nome: string;
  email?: string;
  ativo: boolean;
}

export interface MetricasAgente {
  final_de_funil: string;
  final_de_funil_leads: number;
  tempo_ate_final: string;
  tempo_ate_final_leads: number;
  tempo_medio_conversa: string;
  tempo_medio_conversa_atendimentos: number;
  taxa_intervencao_humana: number;
  intervencoes: number;
  total_leads: number;
}

export interface CicloFunil {
  etapa: string;
  leads: number;
  tempo_medio: string;
  conversao: number;
  ativo: boolean;
}

export interface AnalyticsSemanal {
  periodo: string;
  total_leads: number;
  leads_novos: number;
  leads_convertidos: number;
  receita: number;
  taxa_conversao: number;
}

// ---- Helpers de display (UI usa labels em PT-BR) ----

export const statusLabel: Record<LeadStatus, string> = {
  novo: "Novo",
  warm_lead: "Warm Lead",
  hot_lead: "Hot Lead",
  cliente: "Cliente",
  follow_up: "Follow-up",
  perdido: "Perdido",
};

export const canalLabel: Record<Canal, string> = {
  whatsapp: "WhatsApp",
  instagram: "Instagram",
  formulario: "Formulário",
  google_ads: "Google Ads",
  indicacao: "Indicação",
  evento: "Evento",
  linkedin: "LinkedIn",
};

export const urgenciaLabel: Record<Urgencia, string> = {
  baixo: "Baixa",
  medio: "Média",
  alto: "Alta",
};
