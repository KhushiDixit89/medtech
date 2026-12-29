import React, { useMemo } from 'react';
import { ExpiryAlert } from '@/types/medicine';
import { AlertCircle, AlertTriangle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Link } from 'react-router-dom';
import { formatCurrency } from '@/utils/formatters';
import { useInventory } from '@/context/InventoryContext';

interface UrgentAlertsBannerProps {
  alerts?: ExpiryAlert[];
}

export const UrgentAlertsBanner: React.FC<UrgentAlertsBannerProps> = ({ alerts: providedAlerts }) => {
  const { medicines, batchActions } = useInventory();

  const alerts = useMemo<ExpiryAlert[]>(() => {
    if (providedAlerts) return providedAlerts;
    return medicines
      .flatMap((med) =>
        med.batches
          .filter((batch) => batch.daysUntilExpiry <= 30 && !batchActions[batch.id])
          .map<ExpiryAlert>((batch) => ({
            id: batch.id,
            batchId: batch.id,
            medicineName: `${med.name} ${med.strength}`,
            batchNumber: batch.batchNumber,
            expiryDate: batch.expiryDate,
            daysRemaining: batch.daysUntilExpiry,
            unitsAtRisk: batch.quantity,
            estimatedLoss: batch.quantity * batch.costPrice,
            urgency: batch.daysUntilExpiry <= 15 ? 'high' : 'medium',
            recommendedAction:
              batch.daysUntilExpiry <= 0
                ? 'Quarantine immediately and remove from dispensing shelf.'
                : 'Prioritize FEFO dispensing or request supplier credit return.',
          }))
      )
      .sort((a, b) => a.daysRemaining - b.daysRemaining);
  }, [batchActions, medicines, providedAlerts]);

  if (alerts.length === 0) {
    return (
      <div className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 text-emerald-900">
        <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
        <div className="text-xs">
          <span className="font-semibold text-emerald-800">Zero Unresolved Critical Expiries</span> — All urgent batches have been handled or have &gt;30 days shelf life.
        </div>
      </div>
    );
  }

  const criticalCount = alerts.filter((a) => a.daysRemaining <= 0).length;
  const expiringCount = alerts.filter((a) => a.daysRemaining > 0 && a.daysRemaining <= 30).length;
  const totalValueAtRisk = alerts.reduce((acc, curr) => acc + curr.estimatedLoss, 0);

  return (
    <div className="rounded-xl border border-amber-200/90 bg-gradient-to-r from-amber-50/70 via-white to-amber-50/40 p-4 sm:p-5 shadow-subtle">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800 ring-4 ring-amber-50">
            {criticalCount > 0 ? (
              <AlertCircle className="h-5 w-5 text-rose-600" />
            ) : (
              <AlertTriangle className="h-5 w-5 text-amber-700" />
            )}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-bold text-navy-950">
                Action Required: {alerts.length} Batches Require Clinical Attention
              </h3>
              {criticalCount > 0 && (
                <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[11px] font-bold text-rose-700">
                  {criticalCount} Expired
                </span>
              )}
              {expiringCount > 0 && (
                <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-800">
                  {expiringCount} Due &lt;30 Days
                </span>
              )}
            </div>
            <p className="mt-1 text-xs text-navy-600 leading-relaxed">
              Total estimated cost value at risk:{' '}
              <span className="font-semibold text-navy-900">{formatCurrency(totalValueAtRisk)}</span>.
              FEFO priority queue recommendations generated.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
          <Link to="/expiry">
            <Button
              variant="outline"
              size="sm"
              rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
              className="bg-white border-amber-300 hover:bg-amber-50 text-navy-800 font-semibold text-xs"
            >
              Review Expiry Queue
            </Button>
          </Link>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3 border-t border-amber-200/50 pt-3">
        {alerts.slice(0, 3).map((alert) => (
          <div
            key={alert.id}
            className="flex items-start justify-between rounded-lg bg-white p-3 border border-amber-100 shadow-subtle"
          >
            <div className="flex flex-col overflow-hidden pr-2">
              <span className="truncate text-xs font-semibold text-navy-900">
                {alert.medicineName}
              </span>
              <span className="text-[11px] text-navy-500">
                Lot {alert.batchNumber} • {alert.unitsAtRisk} units
              </span>
              <span className="mt-1 text-[11px] font-medium text-navy-700 truncate">
                {alert.recommendedAction}
              </span>
            </div>
            <span
              className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold ${
                alert.daysRemaining <= 0
                  ? 'bg-rose-100 text-rose-700'
                  : 'bg-amber-100 text-amber-800'
              }`}
            >
              {alert.daysRemaining <= 0 ? 'EXPIRED' : `${alert.daysRemaining}d left`}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
