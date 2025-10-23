import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Lead, FilterOptions, LeadStatus } from '../types/lead';
import { mockLeads } from '../mocks/leadsData';
import { useLocalStorage } from '../hooks/useLocalStorage';
import toast from 'react-hot-toast';

interface LeadsContextType {
  leads: Lead[];
  loading: boolean;
  addLead: (lead: Omit<Lead, 'id' | 'created_at'>) => void;
  updateLead: (id: number, lead: Partial<Lead>) => void;
  deleteLead: (id: number) => void;
  getLead: (id: number) => Lead | undefined;
  filterLeads: (filters: FilterOptions) => Lead[];
  updateLeadStatus: (id: number, status: LeadStatus) => void;
  resetLeads: () => void;
}

const LeadsContext = createContext<LeadsContextType | undefined>(undefined);

export const useLeads = () => {
  const context = useContext(LeadsContext);
  if (!context) {
    throw new Error('useLeads must be used within a LeadsProvider');
  }
  return context;
};

interface LeadsProviderProps {
  children: ReactNode;
}

export const LeadsProvider: React.FC<LeadsProviderProps> = ({ children }) => {
  // Usa localStorage para persistir os leads
  const [leads, setLeads] = useLocalStorage<Lead[]>('crm-leads', mockLeads);
  const [loading, setLoading] = useState(false);

  // Simula loading inicial
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  /**
   * Adiciona um novo lead
   */
  const addLead = (leadData: Omit<Lead, 'id' | 'created_at'>) => {
    const newLead: Lead = {
      ...leadData,
      id: Math.max(...leads.map(l => l.id), 0) + 1,
      created_at: new Date().toISOString()
    };

    setLeads([newLead, ...leads]);
    toast.success('Lead criado com sucesso!');
  };

  /**
   * Atualiza um lead existente
   */
  const updateLead = (id: number, leadData: Partial<Lead>) => {
    setLeads(leads.map(lead => {
      if (lead.id === id) {
        return { ...lead, ...leadData };
      }
      return lead;
    }));

    toast.success('Lead atualizado com sucesso!');
  };

  /**
   * Deleta um lead
   */
  const deleteLead = (id: number) => {
    setLeads(leads.filter(lead => lead.id !== id));
    toast.success('Lead excluído com sucesso!');
  };

  /**
   * Busca um lead por ID
   */
  const getLead = (id: number): Lead | undefined => {
    return leads.find(lead => lead.id === id);
  };

  /**
   * Filtra leads baseado nos filtros fornecidos
   */
  const filterLeads = (filters: FilterOptions): Lead[] => {
    return leads.filter(lead => {
      // Filtro por status
      if (filters.status && filters.status.length > 0) {
        if (!filters.status.includes(lead.status)) return false;
      }

      // Filtro por temperatura
      if (filters.temperatura && filters.temperatura.length > 0) {
        if (!filters.temperatura.includes(lead.temperatura_lead)) return false;
      }

      // Filtro por origem
      if (filters.origem && filters.origem.length > 0) {
        if (!filters.origem.includes(lead.origem_lead)) return false;
      }

      // Filtro por lead score
      if (filters.leadScore) {
        const score = parseInt(lead.lead_score);
        const filterScore = parseInt(filters.leadScore);
        if (score < filterScore) return false;
      }

      // Filtro por range de data
      if (filters.dataInicio || filters.dataFim) {
        const createdDate = new Date(lead.created_at);

        if (filters.dataInicio) {
          const startDate = new Date(filters.dataInicio);
          if (createdDate < startDate) return false;
        }

        if (filters.dataFim) {
          const endDate = new Date(filters.dataFim);
          endDate.setHours(23, 59, 59, 999); // Fim do dia
          if (createdDate > endDate) return false;
        }
      }

      // Busca global
      if (filters.search && filters.search.trim() !== '') {
        const searchTerm = filters.search.toLowerCase();
        const searchableFields = [
          lead.nome,
          lead.email,
          lead.telefone,
          lead.cpf,
          lead.servico_interesse
        ].map(field => field.toLowerCase());

        const matches = searchableFields.some(field => field.includes(searchTerm));
        if (!matches) return false;
      }

      return true;
    });
  };

  /**
   * Atualiza o status de um lead e o último contato
   */
  const updateLeadStatus = (id: number, status: LeadStatus) => {
    setLeads(leads.map(lead => {
      if (lead.id === id) {
        return {
          ...lead,
          status,
          ultimo_contato: new Date().toISOString()
        };
      }
      return lead;
    }));

    toast.success(`Lead movido para ${status}`);
  };

  /**
   * Reseta leads para os dados mockados originais
   */
  const resetLeads = () => {
    setLeads(mockLeads);
    toast.success('Leads resetados para dados originais');
  };

  const value: LeadsContextType = {
    leads,
    loading,
    addLead,
    updateLead,
    deleteLead,
    getLead,
    filterLeads,
    updateLeadStatus,
    resetLeads
  };

  return <LeadsContext.Provider value={value}>{children}</LeadsContext.Provider>;
};
