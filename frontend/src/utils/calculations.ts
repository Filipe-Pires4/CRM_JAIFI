import { Lead, Metrics, ChartData } from '../types/lead';
import { parseISO, isToday, isWithinInterval, subDays, format } from 'date-fns';

/**
 * Calcula métricas gerais dos leads
 */
export const calculateMetrics = (leads: Lead[]): Metrics => {
  const totalLeads = leads.length;

  // Leads convertidos
  const convertidos = leads.filter(lead => lead.status === 'convertido').length;

  // Taxa de conversão
  const taxaConversao = totalLeads > 0 ? (convertidos / totalLeads) * 100 : 0;

  // Conversas hoje (leads com ultimo_contato hoje)
  const conversasHoje = leads.filter(lead => {
    if (!lead.ultimo_contato) return false;
    try {
      const date = parseISO(lead.ultimo_contato);
      return isToday(date);
    } catch {
      return false;
    }
  }).length;

  // Leads quentes
  const leadsQuentes = leads.filter(lead => lead.temperatura_lead === 'quente').length;

  return {
    totalLeads,
    taxaConversao,
    conversasHoje,
    leadsQuentes
  };
};

/**
 * Calcula dados para o gráfico de funil (por status)
 */
export const calculateFunnelData = (leads: Lead[]): ChartData[] => {
  const statusCount: Record<string, number> = {
    novo_lead: 0,
    aquecimento: 0,
    qualificado: 0,
    convertido: 0,
    perdido: 0
  };

  leads.forEach(lead => {
    if (statusCount[lead.status] !== undefined) {
      statusCount[lead.status]++;
    }
  });

  return [
    { name: 'Novo Lead', value: statusCount.novo_lead },
    { name: 'Aquecimento', value: statusCount.aquecimento },
    { name: 'Qualificado', value: statusCount.qualificado },
    { name: 'Convertido', value: statusCount.convertido },
    { name: 'Perdido', value: statusCount.perdido }
  ];
};

/**
 * Calcula dados para o gráfico de pizza (por origem)
 */
export const calculateOriginData = (leads: Lead[]): ChartData[] => {
  const originCount: Record<string, number> = {};

  leads.forEach(lead => {
    const origem = lead.origem_lead;
    originCount[origem] = (originCount[origem] || 0) + 1;
  });

  return Object.entries(originCount).map(([name, value]) => ({
    name,
    value
  }));
};

/**
 * Calcula dados para o gráfico de temperatura
 */
export const calculateTemperaturaData = (leads: Lead[]): ChartData[] => {
  const tempCount: Record<string, number> = {
    quente: 0,
    morno: 0,
    frio: 0
  };

  leads.forEach(lead => {
    if (tempCount[lead.temperatura_lead] !== undefined) {
      tempCount[lead.temperatura_lead]++;
    }
  });

  return [
    { name: 'Quente', value: tempCount.quente },
    { name: 'Morno', value: tempCount.morno },
    { name: 'Frio', value: tempCount.frio }
  ];
};

/**
 * Calcula leads criados nos últimos N dias
 */
export const calculateLeadsCreatedByDay = (leads: Lead[], days: number = 7): ChartData[] => {
  const today = new Date();
  const dataByDay: Record<string, number> = {};

  // Inicializa todos os dias com 0
  for (let i = days - 1; i >= 0; i--) {
    const date = subDays(today, i);
    const dateStr = format(date, 'dd/MM');
    dataByDay[dateStr] = 0;
  }

  // Conta leads por dia
  leads.forEach(lead => {
    try {
      const createdDate = parseISO(lead.created_at);
      const startDate = subDays(today, days - 1);

      if (isWithinInterval(createdDate, { start: startDate, end: today })) {
        const dateStr = format(createdDate, 'dd/MM');
        if (dataByDay[dateStr] !== undefined) {
          dataByDay[dateStr]++;
        }
      }
    } catch {
      // Ignora datas inválidas
    }
  });

  return Object.entries(dataByDay).map(([name, value]) => ({
    name,
    value
  }));
};

/**
 * Calcula taxa de conversão por origem
 */
export const calculateConversionByOrigin = (leads: Lead[]): Record<string, { total: number; convertidos: number; taxa: number }> => {
  const originStats: Record<string, { total: number; convertidos: number; taxa: number }> = {};

  leads.forEach(lead => {
    const origem = lead.origem_lead;

    if (!originStats[origem]) {
      originStats[origem] = { total: 0, convertidos: 0, taxa: 0 };
    }

    originStats[origem].total++;

    if (lead.status === 'convertido') {
      originStats[origem].convertidos++;
    }
  });

  // Calcula taxa de conversão
  Object.keys(originStats).forEach(origem => {
    const stats = originStats[origem];
    stats.taxa = stats.total > 0 ? (stats.convertidos / stats.total) * 100 : 0;
  });

  return originStats;
};

/**
 * Calcula tempo médio em cada status (em dias) - MOCK
 */
export const calculateAverageTimeByStatus = (): Record<string, number> => {
  // Mock de dados - na aplicação real isso seria calculado baseado em histórico
  return {
    novo_lead: 2,
    aquecimento: 5,
    qualificado: 7,
    convertido: 10,
    perdido: 3
  };
};

/**
 * Identifica leads que precisam de atenção
 */
export const getLeadsNeedingAttention = (leads: Lead[]): {
  semContato: Lead[];
  quentesSemFollowUp: Lead[];
  maisAntigo: Lead | null;
} => {
  const hoje = new Date();
  const tresDiasAtras = subDays(hoje, 3);

  // Leads sem contato
  const semContato = leads.filter(lead => !lead.ultimo_contato && lead.status !== 'perdido' && lead.status !== 'convertido');

  // Leads quentes sem follow-up há mais de 3 dias
  const quentesSemFollowUp = leads.filter(lead => {
    if (lead.temperatura_lead !== 'quente') return false;
    if (lead.status === 'convertido' || lead.status === 'perdido') return false;

    if (!lead.data_ultimo_follow_up) return true;

    try {
      const ultimoFollowUp = parseISO(lead.data_ultimo_follow_up);
      return ultimoFollowUp < tresDiasAtras;
    } catch {
      return true;
    }
  });

  // Lead mais antigo sem contato
  const leadsAtivos = leads.filter(lead => lead.status !== 'convertido' && lead.status !== 'perdido' && !lead.ultimo_contato);

  let maisAntigo: Lead | null = null;

  if (leadsAtivos.length > 0) {
    maisAntigo = leadsAtivos.reduce((oldest, current) => {
      try {
        const oldestDate = parseISO(oldest.created_at);
        const currentDate = parseISO(current.created_at);
        return currentDate < oldestDate ? current : oldest;
      } catch {
        return oldest;
      }
    });
  }

  return {
    semContato,
    quentesSemFollowUp,
    maisAntigo
  };
};

/**
 * Calcula leads criados em um período
 */
export const getLeadsByDateRange = (leads: Lead[], startDate: Date, endDate: Date): Lead[] => {
  return leads.filter(lead => {
    try {
      const createdDate = parseISO(lead.created_at);
      return isWithinInterval(createdDate, { start: startDate, end: endDate });
    } catch {
      return false;
    }
  });
};

/**
 * Calcula principais objeções
 */
export const getTopObjecoes = (leads: Lead[], limit: number = 5): Array<{ objecao: string; count: number }> => {
  const objecoesCount: Record<string, number> = {};

  leads.forEach(lead => {
    if (lead.objeções && lead.objeções.trim() !== '') {
      const objecao = lead.objeções.trim();
      objecoesCount[objecao] = (objecoesCount[objecao] || 0) + 1;
    }
  });

  return Object.entries(objecoesCount)
    .map(([objecao, count]) => ({ objecao, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
};

/**
 * Calcula dias desde a criação do lead
 */
export const getDaysSinceCreation = (createdAt: string): number => {
  try {
    const created = parseISO(createdAt);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - created.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  } catch {
    return 0;
  }
};

/**
 * Conta follow-ups de um lead
 */
export const countFollowUps = (followUp: string): number => {
  if (!followUp || followUp.trim() === '') return 0;

  const followUps = followUp.split(',').filter(f => f.trim() !== '');
  return followUps.length;
};
