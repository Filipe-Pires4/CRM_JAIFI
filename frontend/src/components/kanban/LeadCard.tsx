import React from 'react';
import { Link } from 'react-router-dom';
import { Lead } from '../../types/lead';
import { formatDateRelative, formatPhone } from '../../utils/formatters';
import Badge from '../common/Badge';
import { Mail, Phone, Clock } from 'lucide-react';

interface LeadCardProps {
  lead: Lead;
}

const LeadCard: React.FC<LeadCardProps> = ({ lead }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <h4 className="font-medium text-gray-900 truncate">{lead.nome}</h4>
        </div>
        <Badge type="temperatura" value={lead.temperatura_lead} />
      </div>

      <div className="space-y-2 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <Phone className="w-4 h-4 flex-shrink-0" />
          <span className="truncate">{formatPhone(lead.telefone)}</span>
        </div>

        <div className="flex items-center gap-2">
          <Mail className="w-4 h-4 flex-shrink-0" />
          <span className="truncate">{lead.email}</span>
        </div>

        {lead.ultimo_contato && (
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <Clock className="w-3 h-3 flex-shrink-0" />
            <span>{formatDateRelative(lead.ultimo_contato)}</span>
          </div>
        )}
      </div>

      <Link
        to={`/leads/${lead.id}`}
        className="mt-3 block text-center text-sm text-blue-600 hover:text-blue-700 font-medium"
      >
        Ver detalhes →
      </Link>
    </div>
  );
};

export default LeadCard;
