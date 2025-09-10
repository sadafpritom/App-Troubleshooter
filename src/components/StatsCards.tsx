import React from 'react';
import { AlertTriangle, Info, XCircle, TrendingUp } from 'lucide-react';
import { LogStats } from '../types/log';

interface StatsCardsProps {
  stats: LogStats;
}

export const StatsCards: React.FC<StatsCardsProps> = ({ stats }) => {
  const cards = [
    {
      title: 'Total Logs',
      value: stats.total.toLocaleString(),
      icon: TrendingUp,
      color: 'blue',
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600',
      textColor: 'text-blue-900'
    },
    {
      title: 'Errors',
      value: stats.errors.toLocaleString(),
      icon: XCircle,
      color: 'red',
      bgColor: 'bg-red-50',
      iconColor: 'text-red-600',
      textColor: 'text-red-900'
    },
    {
      title: 'Warnings',
      value: stats.warnings.toLocaleString(),
      icon: AlertTriangle,
      color: 'amber',
      bgColor: 'bg-amber-50',
      iconColor: 'text-amber-600',
      textColor: 'text-amber-900'
    },
    {
      title: 'Info',
      value: stats.info.toLocaleString(),
      icon: Info,
      color: 'emerald',
      bgColor: 'bg-emerald-50',
      iconColor: 'text-emerald-600',
      textColor: 'text-emerald-900'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card) => (
        <div
          key={card.title}
          className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">{card.title}</p>
              <p className={`text-3xl font-bold ${card.textColor} mt-1`}>
                {card.value}
              </p>
            </div>
            <div className={`${card.bgColor} p-3 rounded-lg`}>
              <card.icon className={`h-6 w-6 ${card.iconColor}`} />
            </div>
          </div>
          
          {card.title !== 'Total Logs' && (
            <div className="mt-4 flex items-center">
              <div className={`text-xs px-2 py-1 rounded-full ${card.bgColor} ${card.textColor}`}>
                {stats.total > 0 ? `${((card.title === 'Errors' ? stats.errors : card.title === 'Warnings' ? stats.warnings : stats.info) / stats.total * 100).toFixed(1)}%` : '0%'}
              </div>
              <span className="text-xs text-gray-500 ml-2">of total logs</span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};