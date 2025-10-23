import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useLeads } from '../context/LeadsContext';
import { ArrowLeft, Edit, Trash2, Phone, Mail, User, Calendar, FileText } from 'lucide-react';
import { formatPhone, formatCPF, formatDate, formatDateRelative } from '../utils/formatters';
import { getDaysSinceCreation, countFollowUps } from '../utils/calculations';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import Card, { CardHeader, CardTitle, CardContent } from '../components/common/Card';
import EmptyState from '../components/common/EmptyState';

const LeadDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getLead, deleteLead } = useLeads();

  const lead = getLead(Number(id));

  if (!lead) {
    return (
      <div className="space-y-6">
        <EmptyState
          title="Lead não encontrado"
          description="O lead que você está procurando não existe ou foi removido."
          action={
            <Link to="/leads">
              <Button>Voltar para Leads</Button>
            </Link>
          }
        />
      </div>
    );
  }

  const handleDelete = () => {
    if (window.confirm(`Tem certeza que deseja excluir o lead "${lead.nome}"?`)) {
      deleteLead(lead.id);
      navigate('/leads');
    }
  };

  const timeline = [
    { type: 'created', description: `Lead criado`, date: lead.created_at },
    ...(lead.follow_up ? lead.follow_up.split(',').map((f, i) => ({
      type: 'follow_up',
      description: f.trim(),
      date: lead.data_ultimo_follow_up || lead.created_at
    })) : []),
    ...(lead.ultimo_contato ? [{ type: 'contact', description: 'Último contato', date: lead.ultimo_contato }] : [])
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/leads">
            <Button variant="ghost" icon={<ArrowLeft className="w-4 h-4" />}>
              Voltar
            </Button>
          </Link>

          <div>
            <h1 className="text-2xl font-bold text-gray-900">{lead.nome}</h1>
            <div className="flex items-center gap-2 mt-1">
              <Badge type="status" value={lead.status} />
              <Badge type="temperatura" value={lead.temperatura_lead} />
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <Link to={`/leads/${lead.id}/editar`}>
            <Button variant="outline" icon={<Edit className="w-4 h-4" />}>
              Editar
            </Button>
          </Link>
          <Button
            variant="danger"
            icon={<Trash2 className="w-4 h-4" />}
            onClick={handleDelete}
          >
            Excluir
          </Button>
        </div>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Informações Pessoais */}
          <Card>
            <CardHeader>
              <CardTitle>Informações Pessoais</CardTitle>
            </CardHeader>
            <CardContent>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <dt className="text-sm font-medium text-gray-500">Email</dt>
                  <dd className="mt-1 text-sm text-gray-900 flex items-center gap-2">
                    <Mail className="w-4 h-4 text-gray-400" />
                    <a href={`mailto:${lead.email}`} className="hover:text-blue-600">
                      {lead.email}
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="text-sm font-medium text-gray-500">Telefone</dt>
                  <dd className="mt-1 text-sm text-gray-900 flex items-center gap-2">
                    <Phone className="w-4 h-4 text-gray-400" />
                    <a href={`tel:${lead.telefone}`} className="hover:text-blue-600">
                      {formatPhone(lead.telefone)}
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="text-sm font-medium text-gray-500">CPF</dt>
                  <dd className="mt-1 text-sm text-gray-900">{formatCPF(lead.cpf)}</dd>
                </div>

                <div>
                  <dt className="text-sm font-medium text-gray-500">RG</dt>
                  <dd className="mt-1 text-sm text-gray-900">{lead.rg || '-'}</dd>
                </div>

                <div>
                  <dt className="text-sm font-medium text-gray-500">Sexo</dt>
                  <dd className="mt-1 text-sm text-gray-900">{lead.sexo}</dd>
                </div>

                <div>
                  <dt className="text-sm font-medium text-gray-500">Aniversário</dt>
                  <dd className="mt-1 text-sm text-gray-900">{formatDate(lead.data_aniversario)}</dd>
                </div>
              </dl>
            </CardContent>
          </Card>

          {/* Informações do Lead */}
          <Card>
            <CardHeader>
              <CardTitle>Informações do Lead</CardTitle>
            </CardHeader>
            <CardContent>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <dt className="text-sm font-medium text-gray-500">Origem</dt>
                  <dd className="mt-1 text-sm text-gray-900">{lead.origem_lead}</dd>
                </div>

                <div>
                  <dt className="text-sm font-medium text-gray-500">Lead Score</dt>
                  <dd className="mt-1 text-sm text-gray-900">{lead.lead_score}</dd>
                </div>

                <div className="sm:col-span-2">
                  <dt className="text-sm font-medium text-gray-500">Serviço de Interesse</dt>
                  <dd className="mt-1 text-sm text-gray-900">{lead.servico_interesse}</dd>
                </div>

                {lead.id_paciente_clinicorp && (
                  <div>
                    <dt className="text-sm font-medium text-gray-500">ID Clinicorp</dt>
                    <dd className="mt-1 text-sm text-gray-900">{lead.id_paciente_clinicorp}</dd>
                  </div>
                )}
              </dl>
            </CardContent>
          </Card>

          {/* Qualificação */}
          <Card>
            <CardHeader>
              <CardTitle>Qualificação</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <dt className="text-sm font-medium text-gray-500 mb-1">Dores Identificadas</dt>
                <dd className="text-sm text-gray-900 whitespace-pre-wrap">
                  {lead.dores_identificadas || '-'}
                </dd>
              </div>

              <div>
                <dt className="text-sm font-medium text-gray-500 mb-1">Objeções</dt>
                <dd className="text-sm text-gray-900 whitespace-pre-wrap">
                  {lead.objeções || '-'}
                </dd>
              </div>

              <div>
                <dt className="text-sm font-medium text-gray-500 mb-1">Notas</dt>
                <dd className="text-sm text-gray-900 whitespace-pre-wrap">
                  {lead.nota || '-'}
                </dd>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Estatísticas */}
          <Card>
            <CardHeader>
              <CardTitle>Estatísticas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <dt className="text-sm font-medium text-gray-500">Tentativas de Contato</dt>
                <dd className="mt-1 text-2xl font-bold text-gray-900">{lead.tentativas_contato}</dd>
              </div>

              <div>
                <dt className="text-sm font-medium text-gray-500">Último Contato</dt>
                <dd className="mt-1 text-sm text-gray-900">
                  {lead.ultimo_contato ? formatDateRelative(lead.ultimo_contato) : 'Nunca'}
                </dd>
              </div>

              <div>
                <dt className="text-sm font-medium text-gray-500">Tempo como Lead</dt>
                <dd className="mt-1 text-sm text-gray-900">
                  {getDaysSinceCreation(lead.created_at)} dias
                </dd>
              </div>

              <div>
                <dt className="text-sm font-medium text-gray-500">Follow-ups</dt>
                <dd className="mt-1 text-sm text-gray-900">
                  {countFollowUps(lead.follow_up)} enviados
                </dd>
              </div>
            </CardContent>
          </Card>

          {/* Timeline */}
          <Card>
            <CardHeader>
              <CardTitle>Timeline de Atividades</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {timeline.map((event, index) => (
                  <div key={index} className="flex gap-3">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <FileText className="w-4 h-4 text-blue-600" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{event.description}</p>
                      <p className="text-xs text-gray-500">{formatDate(event.date, 'dd/MM/yyyy HH:mm')}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default LeadDetail;
