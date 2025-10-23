import React from 'react';
import { useLeads } from '../context/LeadsContext';
import { calculateMetrics, calculateFunnelData, calculateOriginData, calculateLeadsCreatedByDay } from '../utils/calculations';
import MetricCard from '../components/dashboard/MetricCard';
import RecentActivity from '../components/dashboard/RecentActivity';
import Card, { CardHeader, CardTitle, CardContent } from '../components/common/Card';
import { Users, TrendingUp, MessageSquare, Flame } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend } from 'recharts';
import { formatPercentage } from '../utils/formatters';

const Dashboard: React.FC = () => {
  const { leads } = useLeads();

  const metrics = calculateMetrics(leads);
  const funnelData = calculateFunnelData(leads);
  const originData = calculateOriginData(leads);
  const leadsCreatedData = calculateLeadsCreatedByDay(leads, 7);

  const COLORS = {
    'Novo Lead': '#3B82F6',
    'Aquecimento': '#F59E0B',
    'Qualificado': '#8B5CF6',
    'Convertido': '#10B981',
    'Perdido': '#EF4444'
  };

  const PIE_COLORS = ['#3B82F6', '#F59E0B', '#8B5CF6', '#10B981', '#EF4444', '#6B7280'];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Visão geral do seu CRM</p>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total de Leads"
          value={metrics.totalLeads}
          icon={Users}
          iconColor="bg-blue-100 text-blue-600"
        />
        <MetricCard
          title="Taxa de Conversão"
          value={formatPercentage(metrics.taxaConversao)}
          icon={TrendingUp}
          iconColor="bg-green-100 text-green-600"
        />
        <MetricCard
          title="Conversas Hoje"
          value={metrics.conversasHoje}
          icon={MessageSquare}
          iconColor="bg-purple-100 text-purple-600"
        />
        <MetricCard
          title="Leads Quentes"
          value={metrics.leadsQuentes}
          icon={Flame}
          iconColor="bg-red-100 text-red-600"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Funnel Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Funil de Vendas</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={funnelData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" fontSize={12} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                  {funnelData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[entry.name as keyof typeof COLORS] || '#3B82F6'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Origin Pie Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Leads por Origem</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={originData as any}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }: any) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {originData.map((_entry, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Line Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Leads Criados (Últimos 7 dias)</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={leadsCreatedData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" fontSize={12} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="value" stroke="#3B82F6" strokeWidth={2} name="Leads Criados" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <RecentActivity leads={leads} />
    </div>
  );
};

export default Dashboard;
