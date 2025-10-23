import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { useLeads } from '../context/LeadsContext';
import { LeadStatus, TemperaturaLead, STATUS_LABELS } from '../types/lead';
import LeadCard from '../components/kanban/LeadCard';
import { Search, Filter } from 'lucide-react';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import EmptyState from '../components/common/EmptyState';

const Kanban: React.FC = () => {
  const { leads, updateLeadStatus } = useLeads();
  const [searchTerm, setSearchTerm] = useState('');
  const [temperatureFilter, setTemperatureFilter] = useState<TemperaturaLead | 'all'>('all');

  const columns: LeadStatus[] = ['novo_lead', 'aquecimento', 'qualificado', 'convertido', 'perdido'];

  // Filtra leads
  const filteredLeads = leads.filter(lead => {
    const matchesSearch = lead.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lead.email.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesTemperature = temperatureFilter === 'all' || lead.temperatura_lead === temperatureFilter;

    return matchesSearch && matchesTemperature;
  });

  // Organiza leads por coluna
  const getLeadsByStatus = (status: LeadStatus) => {
    return filteredLeads.filter(lead => lead.status === status);
  };

  const handleDragEnd = (result: DropResult) => {
    const { destination, draggableId } = result;

    if (!destination) return;

    const leadId = parseInt(draggableId);
    const newStatus = destination.droppableId as LeadStatus;

    updateLeadStatus(leadId, newStatus);
  };

  const getColumnColor = (status: LeadStatus): string => {
    const colors: Record<LeadStatus, string> = {
      novo_lead: 'border-t-blue-500',
      aquecimento: 'border-t-orange-500',
      qualificado: 'border-t-purple-500',
      convertido: 'border-t-green-500',
      perdido: 'border-t-red-500'
    };
    return colors[status];
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Kanban</h1>
          <p className="text-gray-600">Gerencie seus leads por estágio</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <Input
            placeholder="Buscar por nome ou email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            icon={<Search className="w-4 h-4" />}
          />
        </div>

        <div className="flex gap-2">
          <Button
            variant={temperatureFilter === 'all' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setTemperatureFilter('all')}
          >
            Todos
          </Button>
          <Button
            variant={temperatureFilter === 'quente' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setTemperatureFilter('quente')}
          >
            🔴 Quente
          </Button>
          <Button
            variant={temperatureFilter === 'morno' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setTemperatureFilter('morno')}
          >
            🟡 Morno
          </Button>
          <Button
            variant={temperatureFilter === 'frio' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setTemperatureFilter('frio')}
          >
            🔵 Frio
          </Button>
        </div>
      </div>

      {/* Kanban Board */}
      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          {columns.map((status) => {
            const columnLeads = getLeadsByStatus(status);

            return (
              <div key={status} className="flex-shrink-0 w-80">
                <div className={`bg-gray-50 rounded-lg border-t-4 ${getColumnColor(status)}`}>
                  {/* Column Header */}
                  <div className="p-4 border-b border-gray-200">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-gray-900">
                        {STATUS_LABELS[status]}
                      </h3>
                      <span className="bg-gray-200 text-gray-700 text-sm font-medium px-2 py-1 rounded-full">
                        {columnLeads.length}
                      </span>
                    </div>
                  </div>

                  {/* Droppable Area */}
                  <Droppable droppableId={status}>
                    {(provided, snapshot) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                        className={`p-4 min-h-[500px] space-y-3 ${
                          snapshot.isDraggingOver ? 'bg-blue-50' : ''
                        }`}
                      >
                        {columnLeads.length === 0 ? (
                          <div className="text-center py-8">
                            <p className="text-sm text-gray-500">Nenhum lead</p>
                          </div>
                        ) : (
                          columnLeads.map((lead, index) => (
                            <Draggable
                              key={lead.id}
                              draggableId={lead.id.toString()}
                              index={index}
                            >
                              {(provided, snapshot) => (
                                <div
                                  ref={provided.innerRef}
                                  {...provided.draggableProps}
                                  {...provided.dragHandleProps}
                                  className={`${
                                    snapshot.isDragging ? 'opacity-50 rotate-2' : ''
                                  }`}
                                >
                                  <LeadCard lead={lead} />
                                </div>
                              )}
                            </Draggable>
                          ))
                        )}
                        {provided.placeholder}
                      </div>
                    )}
                  </Droppable>
                </div>
              </div>
            );
          })}
        </div>
      </DragDropContext>
    </div>
  );
};

export default Kanban;
