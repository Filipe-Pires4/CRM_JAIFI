import React from 'react';
import { Link } from 'react-router-dom';
import { Lead } from '../../types/lead';
import { formatDateRelative } from '../../utils/formatters';
import Badge from '../common/Badge';
import Card, { CardHeader, CardTitle, CardContent } from '../common/Card';
import { Clock } from 'lucide-react';
import EmptyState from '../common/EmptyState';

interface RecentActivityProps {
  leads: Lead[];
}

const RecentActivity: React.FC<RecentActivityProps> = ({ leads }) => {
  // Pega os 5 últimos leads com último contato (ordenados por ultimo_contato)
  const recentLeads = leads
    .filter(lead => lead.ultimo_contato)
    .sort((a, b) => {
      const dateA = new Date(a.ultimo_contato!).getTime();
      const dateB = new Date(b.ultimo_contato!).getTime();
      return dateB - dateA;
    })
    .slice(0, 5);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Atividades Recentes</CardTitle>
      </CardHeader>

      <CardContent>
        {recentLeads.length === 0 ? (
          <EmptyState
            icon={<Clock className="w-12 h-12" />}
            title="Nenhuma atividade recente"
            description="Os leads contatados aparecerão aqui"
          />
        ) : (
          <div className="space-y-4">
            {recentLeads.map((lead) => (
              <Link
                key={lead.id}
                to={`/leads/${lead.id}`}
                className="block p-3 rounded-lg hover:bg-gray-50 transition-colors border border-gray-100"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{lead.nome}</p>
                    <p className="text-sm text-gray-500">{lead.email}</p>
                  </div>
                  <Badge type="status" value={lead.status} />
                </div>

                <div className="flex items-center gap-4 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {formatDateRelative(lead.ultimo_contato)}
                  </span>
                  <Badge type="temperatura" value={lead.temperatura_lead} />
                </div>
              </Link>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default RecentActivity;
