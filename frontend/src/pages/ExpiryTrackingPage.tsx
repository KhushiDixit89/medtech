import React, { useState, useMemo } from 'react';
import { ExpiryRiskCard } from '@/components/expiry/ExpiryRiskCard';
import { ExpiryRiskBadge } from '@/components/expiry/ExpiryRiskBadge';
import { formatDate, formatCurrency } from '@/utils/formatters';
import { downloadCsv } from '@/utils/exportCsv';
import { useInventory, BatchActionType } from '@/context/InventoryContext';
import {
  CheckCircle2,
  Trash2,
  BadgePercent,
  Truck,
  FileSpreadsheet,
  RotateCcw,
} from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Batch, Medicine } from '@/types/medicine';

interface FlatBatchItem {
  medicine: Medicine;
  batch: Batch;
}

export const ExpiryTrackingPage: React.FC = () => {
  const { medicines, batchActions, recordBatchAction, clearBatchAction } = useInventory();
  const [selectedRiskFilter, setSelectedRiskFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);

  // Flatten all batches across all medicines
  const allBatches: FlatBatchItem[] = useMemo(() => {
    return medicines.flatMap((med) =>
      med.batches.map((batch) => ({
        medicine: med,
        batch,
      }))
    );
  }, [medicines]);

  // Filter batches
  const filteredBatches = useMemo(() => {
    return allBatches
      .filter(({ medicine, batch }) => {
        const matchesSearch =
          medicine.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          batch.batchNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
          batch.supplier.toLowerCase().includes(searchQuery.toLowerCase());

        let matchesRisk = true;
        if (selectedRiskFilter === 'expired') {
          matchesRisk = batch.daysUntilExpiry <= 0;
        } else if (selectedRiskFilter === 'critical') {
          matchesRisk = batch.daysUntilExpiry > 0 && batch.daysUntilExpiry <= 30;
        } else if (selectedRiskFilter === 'expiring_soon') {
          matchesRisk = batch.daysUntilExpiry > 30 && batch.daysUntilExpiry <= 90;
        } else if (selectedRiskFilter === 'safe') {
          matchesRisk = batch.daysUntilExpiry > 90;
        }

        return matchesSearch && matchesRisk;
      })
      .sort((a, b) => a.batch.daysUntilExpiry - b.batch.daysUntilExpiry);
  }, [allBatches, searchQuery, selectedRiskFilter]);

  // Aggregate metrics
  const expiredCount = allBatches.filter((b) => b.batch.daysUntilExpiry <= 0).length;
  const criticalCount = allBatches.filter(
    (b) => b.batch.daysUntilExpiry > 0 && b.batch.daysUntilExpiry <= 30
  ).length;
  const expiringSoonCount = allBatches.filter(
    (b) => b.batch.daysUntilExpiry > 30 && b.batch.daysUntilExpiry <= 90
  ).length;
  const safeCount = allBatches.filter((b) => b.batch.daysUntilExpiry > 90).length;

  const expiredLoss = allBatches
    .filter((b) => b.batch.daysUntilExpiry <= 0)
    .reduce((sum, b) => sum + b.batch.quantity * b.batch.costPrice, 0);

  const criticalValue = allBatches
    .filter((b) => b.batch.daysUntilExpiry > 0 && b.batch.daysUntilExpiry <= 30)
    .reduce((sum, b) => sum + b.batch.quantity * b.batch.costPrice, 0);

  const triggerAction = (
    batchId: string,
    action: BatchActionType,
    actionName: string,
    batchNumber: string
  ) => {
    recordBatchAction(batchId, batchNumber, action, actionName);
    setActionSuccess(`Action recorded: ${actionName} applied to Batch #${batchNumber}`);
    setTimeout(() => {
      setActionSuccess(null);
    }, 4000);
  };

  const handleExportCsv = () => {
    const headers = [
      'Medicine',
      'Batch Number',
      'Expiry Date',
      'Days Until Expiry',
      'Quantity',
      'Cost At Risk',
      'Supplier',
      'Storage',
      'Recorded Action',
    ];
    const rows = filteredBatches.map(({ medicine, batch }) => [
      medicine.name,
      batch.batchNumber,
      batch.expiryDate,
      batch.daysUntilExpiry,
      batch.quantity,
      (batch.quantity * batch.costPrice).toFixed(2),
      batch.supplier,
      batch.storageCondition,
      batchActions[batch.id]?.label ?? 'None',
    ]);
    const stamp = new Date().toISOString().slice(0, 10);
    downloadCsv(`medtech-omne-expiry-queue-${stamp}.csv`, headers, rows);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-navy-950">
              Expiry Risk Sentinel & Action Hub
            </h1>
            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-800 border border-amber-200">
              FEFO Protocol
            </span>
          </div>
          <p className="mt-1 text-xs sm:text-sm text-navy-500">
            Intelligent early warning system identifying batches nearing expiry, minimizing clinical disposal waste, and enforcing First-Expired, First-Out dispensing.
          </p>
        </div>
      </div>

      {/* Action Notification Alert Toast */}
      {actionSuccess && (
        <div className="flex items-center justify-between rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 text-xs text-emerald-900 shadow-sm transition-all">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
            <span className="font-semibold">{actionSuccess}</span>
          </div>
          <button
            onClick={() => setActionSuccess(null)}
            className="text-emerald-700 hover:text-emerald-900 text-xs font-bold"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* 4-Stage Expiry Risk Cards */}
      <ExpiryRiskCard
        expiredCount={expiredCount}
        criticalCount={criticalCount}
        expiringSoonCount={expiringSoonCount}
        safeCount={safeCount}
        expiredLoss={expiredLoss}
        criticalValue={criticalValue}
        activeRisk={selectedRiskFilter}
        onFilterByRisk={(risk) => setSelectedRiskFilter(risk)}
      />

      {/* Search and Filter Row */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-3.5 rounded-xl border border-navy-200/80 shadow-subtle">
        <div className="flex flex-1 items-center gap-2">
          <input
            type="text"
            placeholder="Search by medicine, lot/batch number, or supplier..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full max-w-sm rounded-lg border border-navy-200 bg-surface-subtle py-1.5 px-3 text-xs text-navy-900 placeholder:text-navy-400 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          />

          <select
            value={selectedRiskFilter}
            onChange={(e) => setSelectedRiskFilter(e.target.value)}
            className="rounded-lg border border-navy-200 bg-white py-1.5 px-3 text-xs text-navy-700 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          >
            <option value="all">All Risk Levels ({allBatches.length})</option>
            <option value="expired">Expired ({expiredCount})</option>
            <option value="critical">Critical &lt;30 Days ({criticalCount})</option>
            <option value="expiring_soon">Approaching 30-90 Days ({expiringSoonCount})</option>
            <option value="safe">Safe &gt;90 Days ({safeCount})</option>
          </select>
        </div>

        <div className="flex items-center gap-3">
          {(searchQuery || selectedRiskFilter !== 'all') && (
            <Button
              variant="ghost"
              size="sm"
              leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
              onClick={() => {
                setSearchQuery('');
                setSelectedRiskFilter('all');
              }}
            >
              Reset
            </Button>
          )}
          <Button
            variant="outline"
            size="sm"
            leftIcon={<FileSpreadsheet className="h-3.5 w-3.5" />}
            onClick={handleExportCsv}
          >
            Export CSV
          </Button>
          <div className="text-xs text-navy-500">
            Showing <span className="font-semibold text-navy-900">{filteredBatches.length}</span> batches
          </div>
        </div>
      </div>

      {/* Batch Table with Action Triggers */}
      <div className="overflow-hidden rounded-xl border border-navy-200/80 bg-white shadow-subtle">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-navy-100 bg-navy-50/60 font-semibold text-navy-700">
              <tr>
                <th className="py-3.5 px-4">Medicine & Formulation</th>
                <th className="py-3.5 px-3">Batch / Lot #</th>
                <th className="py-3.5 px-3">Expiry Date</th>
                <th className="py-3.5 px-3">Urgency Status</th>
                <th className="py-3.5 px-3">Units at Risk</th>
                <th className="py-3.5 px-3">Valuation Loss</th>
                <th className="py-3.5 px-3">Supplier & Storage</th>
                <th className="py-3.5 px-4 text-right">Intervention Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-100">
              {filteredBatches.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-navy-400">
                    No batches match the selected risk criteria.
                  </td>
                </tr>
              ) : (
                filteredBatches.map(({ medicine, batch }) => {
                  const atRiskCost = batch.quantity * batch.costPrice;

                  return (
                    <tr key={batch.id} className="hover:bg-navy-50/40 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-navy-950 text-sm">
                          {medicine.name}
                        </div>
                        <div className="text-[11px] text-navy-500">
                          {medicine.dosageForm} • {medicine.strength} ({medicine.locationShelf})
                        </div>
                      </td>
                      <td className="py-3.5 px-3 font-mono font-semibold text-navy-800">
                        {batch.batchNumber}
                      </td>
                      <td className="py-3.5 px-3">
                        <div className="font-medium text-navy-900">
                          {formatDate(batch.expiryDate)}
                        </div>
                        <div className="text-[10px] text-navy-400">
                          Mfg: {formatDate(batch.manufactureDate)}
                        </div>
                      </td>
                      <td className="py-3.5 px-3">
                        <ExpiryRiskBadge
                          status={batch.status}
                          daysRemaining={batch.daysUntilExpiry}
                        />
                      </td>
                      <td className="py-3.5 px-3">
                        <span className="font-bold text-navy-950">{batch.quantity}</span>{' '}
                        <span className="text-[11px] text-navy-500">units</span>
                      </td>
                      <td className="py-3.5 px-3">
                        <span className="font-semibold text-navy-900">
                          {formatCurrency(atRiskCost)}
                        </span>
                      </td>
                      <td className="py-3.5 px-3">
                        <div className="text-navy-700">{batch.supplier}</div>
                        <div className="text-[10px] text-navy-400">{batch.storageCondition}</div>
                      </td>
                      <td className="py-3.5 px-4 text-right space-x-1.5">
                        {batchActions[batch.id] ? (
                          <div className="inline-flex items-center gap-1.5">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-semibold text-brand-700 border border-brand-200">
                              <CheckCircle2 className="h-3 w-3" />
                              {batchActions[batch.id].label}
                            </span>
                            <button
                              type="button"
                              onClick={() => clearBatchAction(batch.id)}
                              className="text-[11px] font-medium text-navy-500 hover:text-rose-600 transition-colors"
                              title="Undo recorded action"
                            >
                              Undo
                            </button>
                          </div>
                        ) : batch.daysUntilExpiry <= 0 ? (
                          <Button
                            variant="danger"
                            size="sm"
                            leftIcon={<Trash2 className="h-3 w-3" />}
                            onClick={() =>
                              triggerAction(
                                batch.id,
                                'quarantined',
                                'Quarantined',
                                batch.batchNumber
                              )
                            }
                          >
                            Quarantine
                          </Button>
                        ) : batch.daysUntilExpiry <= 30 ? (
                          <div className="inline-flex items-center gap-1.5">
                            <Button
                              variant="secondary"
                              size="sm"
                              leftIcon={<BadgePercent className="h-3 w-3" />}
                              onClick={() =>
                                triggerAction(
                                  batch.id,
                                  'discounted',
                                  '20% Clearance',
                                  batch.batchNumber
                                )
                              }
                            >
                              Discount
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              leftIcon={<Truck className="h-3 w-3" />}
                              onClick={() =>
                                triggerAction(
                                  batch.id,
                                  'rma_requested',
                                  'RMA Requested',
                                  batch.batchNumber
                                )
                              }
                            >
                              Return RMA
                            </Button>
                          </div>
                        ) : (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() =>
                              triggerAction(
                                batch.id,
                                'fefo_priority',
                                'FEFO Priority',
                                batch.batchNumber
                              )
                            }
                          >
                            Prioritize
                          </Button>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
