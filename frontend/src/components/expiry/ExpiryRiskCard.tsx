import React from 'react';
import { Card } from '@/components/common/Card';
import { AlertOctagon, AlertTriangle, Clock, CheckCircle2 } from 'lucide-react';
import { formatCurrency } from '@/utils/formatters';

interface ExpiryRiskSummaryProps {
  expiredCount: number;
  criticalCount: number;
  expiringSoonCount: number;
  safeCount: number;
  expiredLoss: number;
  criticalValue: number;
  activeRisk?: string;
  onFilterByRisk?: (risk: string) => void;
}

export const ExpiryRiskCard: React.FC<ExpiryRiskSummaryProps> = ({
  expiredCount,
  criticalCount,
  expiringSoonCount,
  safeCount,
  expiredLoss,
  criticalValue,
  activeRisk,
  onFilterByRisk,
}) => {
  const toggleRisk = (risk: string) => {
    onFilterByRisk?.(activeRisk === risk ? 'all' : risk);
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Expired Status */}
      <Card
        onClick={() => toggleRisk('expired')}
        className={`p-4 border-rose-200 bg-rose-50/30 hover:shadow-card-hover transition-all cursor-pointer ${
          activeRisk === 'expired' ? 'ring-2 ring-rose-400 border-rose-400' : ''
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-rose-700 uppercase tracking-wider">
            1. Expired (Quarantine)
          </span>
          <div className="h-8 w-8 rounded-lg bg-rose-100 text-rose-600 flex items-center justify-center">
            <AlertOctagon className="h-4 w-4" />
          </div>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-2xl font-bold text-rose-950">{expiredCount}</span>
          <span className="text-xs text-rose-600 font-medium">batches past shelf life</span>
        </div>
        <p className="mt-2 text-xs text-rose-700/80 border-t border-rose-100 pt-2">
          Direct inventory loss: <span className="font-semibold">{formatCurrency(expiredLoss)}</span>
        </p>
      </Card>

      {/* Critical Expiry (<30 days) */}
      <Card
        onClick={() => toggleRisk('critical')}
        className={`p-4 border-amber-200 bg-amber-50/30 hover:shadow-card-hover transition-all cursor-pointer ${
          activeRisk === 'critical' ? 'ring-2 ring-amber-400 border-amber-400' : ''
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-amber-700 uppercase tracking-wider">
            2. Critical (&lt; 30 Days)
          </span>
          <div className="h-8 w-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center">
            <AlertTriangle className="h-4 w-4" />
          </div>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-2xl font-bold text-amber-950">{criticalCount}</span>
          <span className="text-xs text-amber-600 font-medium">urgent FEFO dispensing</span>
        </div>
        <p className="mt-2 text-xs text-amber-700/80 border-t border-amber-100 pt-2">
          Valuation at risk: <span className="font-semibold">{formatCurrency(criticalValue)}</span>
        </p>
      </Card>

      {/* Moderate Expiry (30-90 days) */}
      <Card
        onClick={() => toggleRisk('expiring_soon')}
        className={`p-4 border-blue-200 bg-blue-50/20 hover:shadow-card-hover transition-all cursor-pointer ${
          activeRisk === 'expiring_soon' ? 'ring-2 ring-brand-400 border-brand-400' : ''
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-brand-700 uppercase tracking-wider">
            3. Approaching (30-90 Days)
          </span>
          <div className="h-8 w-8 rounded-lg bg-blue-100 text-brand-600 flex items-center justify-center">
            <Clock className="h-4 w-4" />
          </div>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-2xl font-bold text-navy-950">{expiringSoonCount}</span>
          <span className="text-xs text-brand-600 font-medium">regular monitoring</span>
        </div>
        <p className="mt-2 text-xs text-navy-500 border-t border-navy-100 pt-2">
          Review run-rate before next PO
        </p>
      </Card>

      {/* Safe (>90 days) */}
      <Card
        onClick={() => toggleRisk('safe')}
        className={`p-4 border-emerald-200 bg-emerald-50/20 hover:shadow-card-hover transition-all cursor-pointer ${
          activeRisk === 'safe' ? 'ring-2 ring-emerald-400 border-emerald-400' : ''
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
            4. Safe (&gt; 90 Days)
          </span>
          <div className="h-8 w-8 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center">
            <CheckCircle2 className="h-4 w-4" />
          </div>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-2xl font-bold text-emerald-950">{safeCount}</span>
          <span className="text-xs text-emerald-600 font-medium">optimal condition</span>
        </div>
        <p className="mt-2 text-xs text-emerald-700/80 border-t border-emerald-100 pt-2">
          Healthy stock pipeline
        </p>
      </Card>
    </div>
  );
};

