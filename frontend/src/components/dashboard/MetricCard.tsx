import React from 'react';
import { Card } from '@/components/common/Card';
import { cn } from '@/utils/cn';

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ReactNode;
  iconBgColor?: string;
  trend?: {
    value: string;
    isPositive?: boolean;
    label: string;
  };
  highlight?: boolean;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  subtitle,
  icon,
  iconBgColor = 'bg-brand-50 text-brand-600',
  trend,
  highlight = false,
}) => {
  return (
    <Card
      className={cn(
        'p-5 transition-all duration-200',
        highlight && 'border-amber-300 ring-2 ring-amber-100 bg-gradient-to-b from-amber-50/20 to-white'
      )}
    >
      <div className="flex items-start justify-between">
        <div>
          <span className="text-xs font-semibold text-navy-500 uppercase tracking-wider">{title}</span>
          <div className="mt-1.5 flex items-baseline gap-2">
            <span className="text-2xl font-bold tracking-tight text-navy-950">{value}</span>
            {subtitle && <span className="text-xs text-navy-500">{subtitle}</span>}
          </div>
        </div>
        <div className={cn('flex h-11 w-11 items-center justify-center rounded-xl', iconBgColor)}>
          {icon}
        </div>
      </div>

      {trend && (
        <div className="mt-3 flex items-center gap-1.5 text-xs border-t border-navy-100/80 pt-2.5">
          <span
            className={cn(
              'font-semibold',
              trend.isPositive ? 'text-emerald-600' : 'text-rose-600'
            )}
          >
            {trend.value}
          </span>
          <span className="text-navy-500">{trend.label}</span>
        </div>
      )}
    </Card>
  );
};

