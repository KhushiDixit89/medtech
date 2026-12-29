import React, { useState } from 'react';
import { mockMedicines } from '@/data/mockData';
import { Card } from '@/components/common/Card';
import { formatDate, formatCurrency } from '@/utils/formatters';
import { ExpiryRiskBadge } from '@/components/expiry/ExpiryRiskBadge';
import { Boxes, ThermometerSnowflake, Search } from 'lucide-react';

export const BatchesPage: React.FC = () => {
  const [filterStorage, setFilterStorage] = useState('all');
  const [search, setSearch] = useState('');

  const allBatches = mockMedicines.flatMap((med) =>
    med.batches.map((batch) => ({
      medicine: med,
      batch,
    }))
  );

  const filtered = allBatches.filter(({ medicine, batch }) => {
    const matchesSearch =
      medicine.name.toLowerCase().includes(search.toLowerCase()) ||
      batch.batchNumber.toLowerCase().includes(search.toLowerCase());
    const matchesStorage =
      filterStorage === 'all' || batch.storageCondition.includes(filterStorage);
    return matchesSearch && matchesStorage;
  });

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2">
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-navy-950">
            Batch Traceability & Lot Control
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
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-3.5 rounded-xl border border-navy-200/80 shadow-subtle">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-navy-400" />
          <input
            type="text"
            placeholder="Search batch # or drug..."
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
      </div>

      {/* Grid of Batches */}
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
    </div>
  );
};
