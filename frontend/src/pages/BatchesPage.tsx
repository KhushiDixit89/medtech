import React, { useMemo, useState } from 'react';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { formatDate, formatCurrency } from '@/utils/formatters';
import { downloadCsv } from '@/utils/exportCsv';
import { ExpiryRiskBadge } from '@/components/expiry/ExpiryRiskBadge';
import { useInventory } from '@/context/InventoryContext';
import { Boxes, ThermometerSnowflake, Search, FileSpreadsheet, RotateCcw } from 'lucide-react';

type BatchSortOption = 'expiry_asc' | 'qty_asc' | 'value_desc';

export const BatchesPage: React.FC = () => {
  const { medicines } = useInventory();
  const [filterStorage, setFilterStorage] = useState('all');
  const [sortBy, setSortBy] = useState<BatchSortOption>('expiry_asc');
  const [search, setSearch] = useState('');

  const allBatches = useMemo(
    () =>
      medicines.flatMap((med) =>
        med.batches.map((batch) => ({
          medicine: med,
          batch,
        }))
      ),
    [medicines]
  );

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return allBatches
      .filter(({ medicine, batch }) => {
        const matchesSearch =
          !query ||
          medicine.name.toLowerCase().includes(query) ||
          medicine.genericName.toLowerCase().includes(query) ||
          batch.batchNumber.toLowerCase().includes(query) ||
          batch.supplier.toLowerCase().includes(query);
        const matchesStorage =
          filterStorage === 'all' || batch.storageCondition.includes(filterStorage);
        return matchesSearch && matchesStorage;
      })
      .sort((a, b) => {
        if (sortBy === 'expiry_asc') return a.batch.daysUntilExpiry - b.batch.daysUntilExpiry;
        if (sortBy === 'qty_asc') return a.batch.quantity - b.batch.quantity;
        return b.batch.quantity * b.batch.costPrice - a.batch.quantity * a.batch.costPrice;
      });
  }, [allBatches, search, filterStorage, sortBy]);

  const handleExportCsv = () => {
    const headers = [
      'Batch Number',
      'Medicine',
      'Generic Name',
      'Quantity',
      'Initial Quantity',
      'Manufacturing Date',
      'Expiry Date',
      'Supplier',
      'Storage Condition',
      'Cost Valuation',
    ];
    const rows = filtered.map(({ medicine, batch }) => [
      batch.batchNumber,
      medicine.name,
      medicine.genericName,
      batch.quantity,
      batch.initialQuantity,
      batch.manufactureDate,
      batch.expiryDate,
      batch.supplier,
      batch.storageCondition,
      (batch.quantity * batch.costPrice).toFixed(2),
    ]);
    const stamp = new Date().toISOString().slice(0, 10);
    downloadCsv(`medtech-omne-batches-${stamp}.csv`, headers, rows);
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-navy-950">
            Batch Traceability &amp; Lot Control
          </h1>
          <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700 border border-brand-200">
            {allBatches.length} Registered Lots
          </span>
        </div>
        <p className="mt-1 text-xs sm:text-sm text-navy-500">
          Complete chain of custody records: lot numbers, manufacturing origins, supplier tracking, and cold-chain compliance.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 bg-white p-3.5 rounded-xl border border-navy-200/80 shadow-subtle">
        <div className="flex flex-1 flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-navy-400" />
            <input
              type="text"
              placeholder="Search batch #, drug, or supplier..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-navy-200 bg-surface-subtle py-1.5 pl-9 pr-3 text-xs text-navy-900 placeholder:text-navy-400 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
            />
          </div>

          <select
            value={filterStorage}
            onChange={(e) => setFilterStorage(e.target.value)}
            className="rounded-lg border border-navy-200 bg-white py-1.5 px-3 text-xs text-navy-700 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          >
            <option value="all">All Storage Conditions</option>
            <option value="Refrigerated">Cold Chain Only (2-8°C)</option>
            <option value="Room Temperature">Room Temperature (15-25°C)</option>
            <option value="Cool Dry">Cool Dry Place</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as BatchSortOption)}
            className="rounded-lg border border-navy-200 bg-white py-1.5 px-3 text-xs text-navy-700 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          >
            <option value="expiry_asc">Sort: Earliest Expiry</option>
            <option value="qty_asc">Sort: Lowest Quantity</option>
            <option value="value_desc">Sort: Highest Valuation</option>
          </select>
        </div>

        <div className="flex items-center gap-2 self-end md:self-auto">
          {(search || filterStorage !== 'all' || sortBy !== 'expiry_asc') && (
            <Button
              variant="ghost"
              size="sm"
              leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
              onClick={() => {
                setSearch('');
                setFilterStorage('all');
                setSortBy('expiry_asc');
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
        </div>
      </div>

      {/* Grid of Batches */}
      {filtered.length === 0 ? (
        <Card className="p-10 text-center text-xs text-navy-500">
          No batches match your current search or storage filter.
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(({ medicine, batch }) => (
            <Card key={batch.id} className="p-4 flex flex-col justify-between hover:shadow-card-hover transition-all">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-mono font-bold text-brand-700 bg-brand-50 px-2 py-0.5 rounded border border-brand-200">
                      LOT #{batch.batchNumber}
                    </span>
                    <h4 className="mt-2 text-sm font-semibold text-navy-950">{medicine.name}</h4>
                    <p className="text-xs text-navy-500">{medicine.genericName}</p>
                  </div>
                  <ExpiryRiskBadge status={batch.status} daysRemaining={batch.daysUntilExpiry} />
                </div>

                <div className="mt-4 space-y-2 border-t border-navy-100 pt-3 text-xs text-navy-600">
                  <div className="flex justify-between">
                    <span className="text-navy-400">Current Stock:</span>
                    <span className="font-semibold text-navy-900">
                      {batch.quantity} of {batch.initialQuantity} units
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-navy-400">Expiry Date:</span>
                    <span className="font-medium text-navy-800">{formatDate(batch.expiryDate)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-navy-400">Manufactured:</span>
                    <span className="text-navy-700">{formatDate(batch.manufactureDate)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-navy-400">Supplier:</span>
                    <span className="text-navy-800 font-medium truncate max-w-[150px]">{batch.supplier}</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-navy-100 pt-3 text-[11px]">
                <span className="inline-flex items-center gap-1 text-navy-500">
                  {batch.storageCondition.includes('Refrigerated') ? (
                    <ThermometerSnowflake className="h-3.5 w-3.5 text-blue-600" />
                  ) : (
                    <Boxes className="h-3.5 w-3.5 text-navy-400" />
                  )}
                  {batch.storageCondition}
                </span>
                <span className="font-bold text-navy-900">
                  Val: {formatCurrency(batch.quantity * batch.costPrice)}
                </span>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
