import React from 'react';
import {
  mockExpiryAlerts,
  mockInventoryStats,
} from '@/data/mockData';
import { useInventory } from '@/context/InventoryContext';
import { downloadCsv } from '@/utils/exportCsv';
import { MetricCard } from '@/components/dashboard/MetricCard';
import { UrgentAlertsBanner } from '@/components/dashboard/UrgentAlertsBanner';
import { ExpiryDistributionChart } from '@/components/dashboard/ExpiryDistributionChart';
import { StockMovementChart } from '@/components/dashboard/StockMovementChart';
import {
  Pill,
  CalendarClock,
  DollarSign,
  AlertOctagon,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle,
} from 'lucide-react';
import { formatCurrency, formatDate } from '@/utils/formatters';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/common/Card';
import { Link, useOutletContext } from 'react-router-dom';
import { Button } from '@/components/common/Button';

interface ContextType {
  openAddMedicine: () => void;
}

export const DashboardPage: React.FC = () => {
  const { openAddMedicine } = useOutletContext<ContextType>();
  const { medicines, totalBatches, expiredBatchCount, criticalBatchCount, lowStockCount, totalValuation } =
    useInventory();

  const handleExportAuditReport = () => {
    const headers = [
      'Medicine',
      'Generic Name',
      'SKU',
      'Batch Number',
      'Expiry Date',
      'Days Until Expiry',
      'Quantity',
      'Unit Cost',
      'Cost Valuation',
      'Expiry Status',
      'Supplier',
    ];
    const rows = medicines.flatMap((med) =>
      med.batches.map((b) => [
        med.name,
        med.genericName,
        med.sku,
        b.batchNumber,
        b.expiryDate,
        b.daysUntilExpiry,
        b.quantity,
        b.costPrice.toFixed(2),
        (b.quantity * b.costPrice).toFixed(2),
        b.status,
        b.supplier,
      ])
    );
    const stamp = new Date().toISOString().slice(0, 10);
    downloadCsv(`medtech-omne-audit-report-${stamp}.csv`, headers, rows);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner / Welcome */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-brand-900 via-brand-800 to-navy-900 p-6 text-white shadow-card">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-medium text-brand-200 backdrop-blur-sm">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
            <span>Omne Intelligent Inventory Sentinel Active</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            Pharmacy & Clinic Inventory Command
          </h1>
          <p className="text-xs sm:text-sm text-navy-200 max-w-xl">
            Real-time tracking of medicine batches, automated FEFO expiry alerts, and inventory valuation for small healthcare clinics.
          </p>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-center shrink-0">
          <Button
            variant="outline"
            size="md"
            className="border-white/20 bg-white/10 text-white hover:bg-white/20 text-xs shadow-none"
            onClick={handleExportAuditReport}
          >
            Audit Report
          </Button>
          <Button
            variant="primary"
            size="md"
            className="bg-brand-500 hover:bg-brand-400 text-white text-xs"
            onClick={openAddMedicine}
          >
            + Intake Medicine
          </Button>
        </div>
      </div>

      {/* KPI Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Medicines Cataloged"
          value={mockInventoryStats.totalMedicines}
          subtitle={`${totalBatches} live tracked lots`}
          icon={<Pill className="h-5 w-5" />}
          iconBgColor="bg-brand-50 text-brand-600"
          trend={{
            value: '+12%',
            isPositive: true,
            label: 'vs last month',
          }}
        />

        <MetricCard
          title="Batches Due in 30 Days"
          value={criticalBatchCount}
          subtitle="Requires FEFO dispensing"
          icon={<CalendarClock className="h-5 w-5" />}
          iconBgColor="bg-amber-50 text-amber-700"
          highlight={criticalBatchCount > 0}
          trend={{
            value: criticalBatchCount > 0 ? 'Urgent' : 'Clear',
            isPositive: criticalBatchCount === 0,
            label: 'action required',
          }}
        />

        <MetricCard
          title="Total Inventory Valuation"
          value={formatCurrency(totalValuation)}
          subtitle={`${medicines.reduce((sum, m) => sum + m.currentStock, 0)} tracked stock units`}
          icon={<DollarSign className="h-5 w-5" />}
          iconBgColor="bg-emerald-50 text-emerald-600"
          trend={{
            value: '+4.2%',
            isPositive: true,
            label: 'stock capital',
          }}
        />

        <MetricCard
          title="Critical Stock / Out of Stock"
          value={lowStockCount}
          subtitle={`${expiredBatchCount} batches expired`}
          icon={<AlertOctagon className="h-5 w-5" />}
          iconBgColor="bg-rose-50 text-rose-600"
          trend={{
            value: expiredBatchCount > 0 ? `${expiredBatchCount} expired` : 'Healthy',
            isPositive: expiredBatchCount === 0,
            label: 'review queue',
          }}
        />
      </div>

      {/* Urgent Expiry Action Alert Banner */}
      <UrgentAlertsBanner alerts={mockExpiryAlerts} />

      {/* Recharts Data Visualization Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <StockMovementChart />
        </div>
        <div className="lg:col-span-1">
          <ExpiryDistributionChart />
        </div>
      </div>

      {/* Recent Inventory Intakes & FEFO Queue */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Fast-Track FEFO Dispensing Queue */}
        <Card>
          <CardHeader>
            <div>
              <CardTitle>FEFO Dispensing Queue</CardTitle>
              <CardDescription>Medicines to dispense next based on nearest expiration</CardDescription>
            </div>
            <Link to="/expiry" className="text-xs font-semibold text-brand-600 hover:text-brand-700 inline-flex items-center gap-1">
              View All <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-navy-100">
              {medicines
                .flatMap((m) =>
                  m.batches.map((b) => ({
                    medicine: m,
                    batch: b,
                  }))
                )
                .sort((a, b) => a.batch.daysUntilExpiry - b.batch.daysUntilExpiry)
                .slice(0, 4)
                .map(({ medicine, batch }) => (
                  <div key={batch.id} className="flex items-center justify-between p-4 hover:bg-surface-subtle transition-colors">
                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy-50 text-navy-600 border border-navy-200">
                        <Pill className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-navy-950">{medicine.name}</div>
                        <div className="text-[11px] text-navy-500">
                          Batch <span className="font-mono">{batch.batchNumber}</span> • {batch.quantity} units left
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div
                        className={`text-xs font-bold ${
                          batch.daysUntilExpiry <= 0
                            ? 'text-rose-600'
                            : batch.daysUntilExpiry <= 30
                            ? 'text-amber-700'
                            : 'text-emerald-600'
                        }`}
                      >
                        {batch.daysUntilExpiry <= 0
                          ? 'EXPIRED'
                          : `${batch.daysUntilExpiry} days left`}
                      </div>
                      <div className="text-[11px] text-navy-400">
                        Exp: {formatDate(batch.expiryDate)}
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>

        {/* Cold-Chain & Critical Storage Sentinel */}
        <Card>
          <CardHeader>
            <div>
              <CardTitle>Storage & Cold-Chain Telemetry</CardTitle>
              <CardDescription>Sensor monitoring for temperature-sensitive pharmaceuticals</CardDescription>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 border border-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Sensors Online
            </span>
          </CardHeader>
          <CardContent className="space-y-3.5 p-4">
            <div className="flex items-center justify-between rounded-xl border border-navy-100 bg-surface-subtle p-3.5">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs">
                  FR-1
                </div>
                <div>
                  <div className="text-xs font-semibold text-navy-900">Refrigerated Vaccine & Insulin Vault</div>
                  <div className="text-[11px] text-navy-500">Target Range: 2.0°C – 8.0°C</div>
                </div>
              </div>
              <div className="text-right">
                <span className="text-sm font-bold text-emerald-700">3.8°C</span>
                <span className="block text-[10px] text-emerald-600 font-medium">Stable</span>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-navy-100 bg-surface-subtle p-3.5">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-lg bg-navy-100 text-navy-700 flex items-center justify-center font-bold text-xs">
                  AMB
                </div>
                <div>
                  <div className="text-xs font-semibold text-navy-900">Ambient Pharmacy Floor Storage</div>
                  <div className="text-[11px] text-navy-500">Target Range: 15.0°C – 25.0°C</div>
                </div>
              </div>
              <div className="text-right">
                <span className="text-sm font-bold text-navy-800">21.4°C</span>
                <span className="block text-[10px] text-navy-500 font-medium">Optimal</span>
              </div>
            </div>

            <div className="rounded-lg bg-brand-50/60 p-3 border border-brand-100 text-xs text-brand-900 flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-brand-600 shrink-0" />
              <span>No temperature excursions recorded in the past 72 hours.</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
