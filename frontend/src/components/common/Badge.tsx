import React from 'react';
import { LeadStatus, TemperaturaLead, STATUS_COLORS, TEMPERATURA_COLORS, STATUS_LABELS, TEMPERATURA_LABELS } from '../../types/lead';

interface BadgeProps {
  type: 'status' | 'temperatura';
  value: LeadStatus | TemperaturaLead;
  className?: string;
}

const Badge: React.FC<BadgeProps> = ({ type, value, className = '' }) => {
  const getColorClasses = () => {
    if (type === 'status') {
      return STATUS_COLORS[value as LeadStatus];
    }
    return TEMPERATURA_COLORS[value as TemperaturaLead];
  };

  const getLabel = () => {
    if (type === 'status') {
      return STATUS_LABELS[value as LeadStatus];
    }
    return TEMPERATURA_LABELS[value as TemperaturaLead];
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getColorClasses()} ${className}`}
    >
      {getLabel()}
    </span>
  );
};

export default Badge;
