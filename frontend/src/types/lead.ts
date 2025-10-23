export type LeadStatus = 'novo_lead' | 'aquecimento' | 'qualificado' | 'convertido' | 'perdido';
export type TemperaturaLead = 'quente' | 'morno' | 'frio';
export type OrigemLead = 'Site' | 'Indicação' | 'Telefone' | 'Redes Sociais' | 'Evento' | 'Outro';
export type Sexo = 'Masculino' | 'Feminino' | 'Outro' | 'Prefiro não informar';

export interface Lead {
  id: number;
  created_at: string; // ISO 8601
  nome: string;
  telefone: string;
  email: string;
  origem_lead: OrigemLead;
  cpf: string;
  status: LeadStatus;
  temperatura_lead: TemperaturaLead;
  lead_score: string;
  servico_interesse: string;
  dores_identificadas: string;
  objeções: string;
  ultimo_contato: string | null; // ISO 8601
  follow_up: string; // Ex: "follow up 1, follow up 2, follow up 3"
  data_ultimo_follow_up: string | null; // ISO 8601
  tentativas_contato: string; // número como string
  nota: string;
  sexo: Sexo;
  data_aniversario: string;
  rg: string;
  id_paciente_clinicorp: string;
}

export interface FilterOptions {
  status?: LeadStatus[];
  temperatura?: TemperaturaLead[];
  origem?: OrigemLead[];
  dataInicio?: string;
  dataFim?: string;
  leadScore?: string;
  search?: string;
}

export interface LeadFormData extends Omit<Lead, 'id' | 'created_at'> {}

export interface Metrics {
  totalLeads: number;
  taxaConversao: number;
  conversasHoje: number;
  leadsQuentes: number;
}

export interface ChartData {
  name: string;
  value: number;
}

export interface TimelineEvent {
  id: number;
  type: 'created' | 'status_change' | 'follow_up' | 'contact';
  description: string;
  date: string;
}

export const STATUS_LABELS: Record<LeadStatus, string> = {
  novo_lead: 'Novo Lead',
  aquecimento: 'Aquecimento',
  qualificado: 'Qualificado',
  convertido: 'Convertido',
  perdido: 'Perdido'
};

export const TEMPERATURA_LABELS: Record<TemperaturaLead, string> = {
  quente: 'Quente',
  morno: 'Morno',
  frio: 'Frio'
};

export const STATUS_COLORS: Record<LeadStatus, string> = {
  novo_lead: 'bg-blue-100 text-blue-800 border-blue-200',
  aquecimento: 'bg-orange-100 text-orange-800 border-orange-200',
  qualificado: 'bg-purple-100 text-purple-800 border-purple-200',
  convertido: 'bg-green-100 text-green-800 border-green-200',
  perdido: 'bg-red-100 text-red-800 border-red-200'
};

export const TEMPERATURA_COLORS: Record<TemperaturaLead, string> = {
  quente: 'bg-red-100 text-red-800 border-red-200',
  morno: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  frio: 'bg-blue-100 text-blue-800 border-blue-200'
};
