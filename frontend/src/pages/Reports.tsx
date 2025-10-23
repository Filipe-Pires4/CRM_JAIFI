import React from 'react';
import { useLeads } from '../context/LeadsContext';
import { calculateMetrics, calculateFunnelData, calculateConversionByOrigin, getTopObjecoes } from '../utils/calculations';
import { formatPercentage } from '../utils/formatters';
import { isToday } from 'date-fns';
import Card, { CardHeader, CardTitle, CardContent } from '../components/common/Card';
import { FileText, TrendingUp, AlertCircle } from 'lucide-react';

const Reports: React.FC = () => {
  const { leads } = useLeads();

  const metrics = calculateMetrics(leads);
  const funnelData = calculateFunnelData(leads);
  const conversionByOrigin = calculateConversionByOrigin(leads);
  const topObjecoes = getTopObjecoes(leads);

  const leadsHoje = leads.filter(lead => {
    try {
      return isToday(new Date(lead.created_at));
    } catch {
      return false;
    }
  }).length;

  const convertidosHoje = leads.filter(lead => {
    try {
      return lead.status === 'convertido' && isToday(new Date(lead.created_at));
    } catch {
      return false;
    }
  }).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Relatórios</h1>
        <p className="text-gray-600">Análise detalhada do desempenho</p>
      </div>

      {/* Relatório Diário */}
      <Card className="bg-blue-50 border-blue-200">
        <CardHeader>
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-600" />
            <CardTitle>Relatório de Hoje</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <p className="text-sm font-medium text-blue-800">Conversas Realizadas</p>
              <p className="text-2xl font-bold text-blue-900">{metrics.conversasHoje}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-blue-800">Leads Criados</p>
              <p className="text-2xl font-bold text-blue-900">{leadsHoje}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-blue-800">Convertidos Hoje</p>
              <p className="text-2xl font-bold text-blue-900">{convertidosHoje}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-blue-800">Taxa do Dia</p>
              <p className="text-2xl font-bold text-blue-900">
                {leadsHoje > 0 ? formatPercentage((convertidosHoje / leadsHoje) * 100) : '0%'}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Performance por Status */}
      <Card>
        <CardHeader>
          <CardTitle>Desempenho por Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Status</th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Quantidade</th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">% do Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {funnelData.map((item) => (
                  <tr key={item.name}>
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">{item.name}</td>
                    <td className="px-4 py-3 text-sm text-gray-500">{item.value}</td>
                    <td className="px-4 py-3 text-sm text-gray-500">
                      {formatPercentage((item.value / metrics.totalLeads) * 100)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Performance por Origem */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-green-600" />
            <CardTitle>Performance por Origem</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Origem</th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Total</th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Convertidos</th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Taxa Conversão</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {Object.entries(conversionByOrigin)
                  .sort((a, b) => b[1].taxa - a[1].taxa)
                  .map(([origem, stats]) => (
                    <tr key={origem}>
                      <td className="px-4 py-3 text-sm font-medium text-gray-900">{origem}</td>
                      <td className="px-4 py-3 text-sm text-gray-500">{stats.total}</td>
                      <td className="px-4 py-3 text-sm text-gray-500">{stats.convertidos}</td>
                      <td className="px-4 py-3">
                        <span className={`text-sm font-medium ${
                          stats.taxa >= 20 ? 'text-green-600' :
                          stats.taxa >= 10 ? 'text-yellow-600' :
                          'text-red-600'
                        }`}>
                          {formatPercentage(stats.taxa)}
                        </span>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Top Objeções */}
      {topObjecoes.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-orange-600" />
              <CardTitle>Principais Objeções</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {topObjecoes.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-900">{item.objecao}</span>
                  <span className="bg-orange-100 text-orange-800 text-xs font-medium px-2.5 py-0.5 rounded">
                    {item.count} ocorrências
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default Reports;
