import React, { useEffect, useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Medicine, Batch } from '@/types/medicine';
import { StockStatusBadge } from './StockStatusBadge';
import { ExpiryRiskBadge } from '@/components/expiry/ExpiryRiskBadge';
import { AddBatchModal } from './AddBatchModal';
import { formatDate } from '@/utils/formatters';
import { downloadCsv } from '@/utils/exportCsv';
import { useDebounce } from '@/hooks/useDebounce';
import {
  Search,
  ChevronDown,
  ChevronRight,
  Plus,
  Package,
  Layers,
  MapPin,
  FileSpreadsheet,
  ArrowUpDown,
  RotateCcw,
} from 'lucide-react';
import { Button } from '@/components/common/Button';

type SortField = 'name' | 'stock' | 'expiry';

interface MedicineTableProps {
  medicines: Medicine[];
  onOpenAddMedicine: () => void;
  selectedCategory?: string;
  onCategoryChange?: (category: string) => void;
}

export const MedicineTable: React.FC<MedicineTableProps> = ({
  medicines,
  onOpenAddMedicine,
  selectedCategory: controlledCategory,
  onCategoryChange,
}) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(() => searchParams.get('q') ?? '');
  const debouncedQuery = useDebounce(searchQuery, 150);
  const [internalCategory, setInternalCategory] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [sortField, setSortField] = useState<SortField>('name');
  const [sortAsc, setSortAsc] = useState<boolean>(true);
  const [expandedMedicineId, setExpandedMedicineId] = useState<string | null>(null);
  const [batchTargetMedicine, setBatchTargetMedicine] = useState<Medicine | null>(null);

  const selectedCategory = controlledCategory ?? internalCategory;
  const setSelectedCategory = (category: string) => {
    setInternalCategory(category);
    onCategoryChange?.(category);
  };

  useEffect(() => {
    const paramQuery = searchParams.get('q') ?? '';
    setSearchQuery(paramQuery);
  }, [searchParams]);

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    const next = new URLSearchParams(searchParams);
    if (value.trim()) {
      next.set('q', value);
    } else {
      next.delete('q');
    }
    setSearchParams(next, { replace: true });
  };

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortAsc((prev) => !prev);
    } else {
      setSortField(field);
      setSortAsc(true);
    }
  };

  const handleResetFilters = () => {
    handleSearchChange('');
    setSelectedCategory('all');
    setSelectedStatus('all');
    setSortField('name');
    setSortAsc(true);
  };

  const hasActiveFilters =
    searchQuery.trim() !== '' || selectedCategory !== 'all' || selectedStatus !== 'all';

  const categories = useMemo(() => {
    const set = new Set(medicines.map((m) => m.category));
    return ['all', ...Array.from(set)];
  }, [medicines]);

  const filteredMedicines = useMemo(() => {
    const normalized = debouncedQuery.trim().toLowerCase();
    const filtered = medicines.filter((med) => {
      const matchesSearch =
        !normalized ||
        med.name.toLowerCase().includes(normalized) ||
        med.genericName.toLowerCase().includes(normalized) ||
        med.sku.toLowerCase().includes(normalized) ||
        med.batches.some((b) => b.batchNumber.toLowerCase().includes(normalized));

      const matchesCategory =
        selectedCategory === 'all' || med.category === selectedCategory;

      const matchesStatus =
        selectedStatus === 'all' || med.stockStatus === selectedStatus;

      return matchesSearch && matchesCategory && matchesStatus;
    });

    const getNearestExpiryDays = (med: Medicine): number => {
      if (med.batches.length === 0) return Number.POSITIVE_INFINITY;
      return Math.min(...med.batches.map((b) => b.daysUntilExpiry));
    };

    return [...filtered].sort((a, b) => {
      let comparison = 0;
      if (sortField === 'name') {
        comparison = a.name.localeCompare(b.name);
      } else if (sortField === 'stock') {
        comparison = a.currentStock - b.currentStock;
      } else if (sortField === 'expiry') {
        comparison = getNearestExpiryDays(a) - getNearestExpiryDays(b);
      }
      return sortAsc ? comparison : -comparison;
    });
  }, [medicines, debouncedQuery, selectedCategory, selectedStatus, sortField, sortAsc]);

  const handleExportCsv = () => {
    const headers = [
      'SKU',
      'Medicine Name',
      'Generic Name',
      'Category',
      'Dosage Form',
      'Strength',
      'Current Stock',
      'Unit',
      'Min Threshold',
      'Stock Status',
      'Shelf Location',
      'Active Batches',
      'Nearest Expiry',
    ];
    const rows = filteredMedicines.map((med) => {
      const earliest = [...med.batches].sort(
        (a, b) => new Date(a.expiryDate).getTime() - new Date(b.expiryDate).getTime()
      )[0];
      return [
        med.sku,
        med.name,
        med.genericName,
        med.category,
        med.dosageForm,
        med.strength,
        med.currentStock,
        med.unit,
        med.minimumThreshold,
        med.stockStatus,
        med.locationShelf,
        med.batches.length,
        earliest ? earliest.expiryDate : 'N/A',
      ];
    });
    const stamp = new Date().toISOString().slice(0, 10);
    downloadCsv(`medtech-omne-inventory-${stamp}.csv`, headers, rows);
  };

  const toggleExpand = (id: string) => {
    setExpandedMedicineId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="space-y-4">
      {/* Search and Filters Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-3.5 rounded-xl border border-navy-200/80 shadow-subtle">
        <div className="flex flex-1 items-center gap-2">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-navy-400" />
            <input
              type="text"
              placeholder="Search by brand name, generic salt, SKU, or batch #..."
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="w-full rounded-lg border border-navy-200 bg-surface-subtle py-1.5 pl-9 pr-3 text-xs text-navy-900 placeholder:text-navy-400 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
            />
          </div>

          {/* Category Dropdown */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="rounded-lg border border-navy-200 bg-white py-1.5 px-3 text-xs text-navy-700 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          >
            <option value="all">All Categories</option>
            {categories
              .filter((c) => c !== 'all')
              .map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
          </select>

          {/* Stock Status Dropdown */}
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="rounded-lg border border-navy-200 bg-white py-1.5 px-3 text-xs text-navy-700 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          >
            <option value="all">All Stock Levels</option>
            <option value="in_stock">In Stock</option>
            <option value="low_stock">Low Stock (Alert)</option>
            <option value="out_of_stock">Out of Stock</option>
          </select>
        </div>

        {/* Action CTAs */}
        <div className="flex items-center gap-2 self-end sm:self-auto">
          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
              onClick={handleResetFilters}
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
          <Button
            variant="primary"
            size="sm"
            leftIcon={<Plus className="h-3.5 w-3.5" />}
            onClick={onOpenAddMedicine}
          >
            Add Item
          </Button>
        </div>
      </div>

      {/* Main Table Container */}
      <div className="overflow-hidden rounded-xl border border-navy-200/80 bg-white shadow-subtle">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-navy-100 bg-navy-50/60 font-semibold text-navy-700">
              <tr>
                <th className="py-3.5 pl-4 pr-2 w-10"></th>
                <th className="py-3.5 px-3">
                  <button
                    type="button"
                    onClick={() => handleSort('name')}
                    className="inline-flex items-center gap-1 hover:text-brand-700 transition-colors"
                  >
                    Medicine &amp; Generic Formulation
                    <ArrowUpDown className="h-3 w-3 opacity-60" />
                  </button>
                </th>
                <th className="py-3.5 px-3">Category</th>
                <th className="py-3.5 px-3">Form &amp; Dosage</th>
                <th className="py-3.5 px-3">
                  <button
                    type="button"
                    onClick={() => handleSort('stock')}
                    className="inline-flex items-center gap-1 hover:text-brand-700 transition-colors"
                  >
                    Stock Units
                    <ArrowUpDown className="h-3 w-3 opacity-60" />
                  </button>
                </th>
                <th className="py-3.5 px-3">Status</th>
                <th className="py-3.5 px-3">Storage Shelf</th>
                <th className="py-3.5 px-3 text-right pr-4">
                  <button
                    type="button"
                    onClick={() => handleSort('expiry')}
                    className="inline-flex items-center gap-1 hover:text-brand-700 transition-colors"
                  >
                    Active Batches
                    <ArrowUpDown className="h-3 w-3 opacity-60" />
                  </button>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-100/80">
              {filteredMedicines.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-navy-400">
                    <Package className="mx-auto h-8 w-8 text-navy-300 mb-2" />
                    No pharmaceutical inventory matches your search filter.
                  </td>
                </tr>
              ) : (
                filteredMedicines.map((med) => {
                  const isExpanded = expandedMedicineId === med.id;
                  const earliestBatch = [...med.batches].sort(
                    (a, b) => new Date(a.expiryDate).getTime() - new Date(b.expiryDate).getTime()
                  )[0];

                  return (
                    <React.Fragment key={med.id}>
                      <tr
                        className={`transition-colors hover:bg-brand-50/40 cursor-pointer ${
                          isExpanded ? 'bg-brand-50/30' : ''
                        }`}
                        onClick={() => toggleExpand(med.id)}
                      >
                        <td className="py-3.5 pl-4 pr-2 text-navy-400">
                          {med.batches.length > 0 ? (
                            isExpanded ? (
                              <ChevronDown className="h-4 w-4 text-brand-600" />
                            ) : (
                              <ChevronRight className="h-4 w-4 text-navy-400" />
                            )
                          ) : (
                            <span className="w-4 h-4 inline-block" />
                          )}
                        </td>
                        <td className="py-3.5 px-3">
                          <div className="font-semibold text-navy-950 text-sm">{med.name}</div>
                          <div className="text-[11px] text-navy-500 font-normal">
                            {med.genericName} • <span className="font-mono">{med.sku}</span>
                          </div>
                        </td>
                        <td className="py-3.5 px-3">
                          <span className="inline-flex items-center rounded-md bg-navy-100/80 px-2 py-0.5 text-[11px] font-medium text-navy-700">
                            {med.category}
                          </span>
                        </td>
                        <td className="py-3.5 px-3">
                          <div className="text-navy-900 font-medium">{med.strength}</div>
                          <div className="text-[11px] text-navy-500">{med.dosageForm}</div>
                        </td>
                        <td className="py-3.5 px-3">
                          <div className="font-bold text-navy-950">
                            {med.currentStock}{' '}
                            <span className="text-[11px] font-normal text-navy-500">
                              {med.unit}
                            </span>
                          </div>
                          <div className="text-[10px] text-navy-400">
                            Min: {med.minimumThreshold}
                          </div>
                        </td>
                        <td className="py-3.5 px-3">
                          <StockStatusBadge
                            status={med.stockStatus}
                            currentStock={med.currentStock}
                          />
                        </td>
                        <td className="py-3.5 px-3">
                          <span className="inline-flex items-center gap-1 text-[11px] text-navy-600">
                            <MapPin className="h-3 w-3 text-navy-400" />
                            {med.locationShelf}
                          </span>
                        </td>
                        <td className="py-3.5 px-3 text-right pr-4">
                          <div className="inline-flex items-center gap-1.5">
                            <span className="font-semibold text-navy-800">
                              {med.batches.length} {med.batches.length === 1 ? 'batch' : 'batches'}
                            </span>
                            {earliestBatch && (
                              <ExpiryRiskBadge
                                status={earliestBatch.status}
                                daysRemaining={earliestBatch.daysUntilExpiry}
                              />
                            )}
                          </div>
                        </td>
                      </tr>

                      {/* Expandable Batches Sub-Table */}
                      {isExpanded && (
                        <tr className="bg-navy-50/50">
                          <td colSpan={8} className="p-0">
                            <div className="border-y border-navy-100/80 px-8 py-3 bg-white/70">
                              <div className="flex items-center justify-between gap-2 mb-2">
                                <div className="flex items-center gap-2">
                                  <Layers className="h-3.5 w-3.5 text-brand-600" />
                                  <span className="text-xs font-bold uppercase tracking-wider text-navy-700">
                                    Tracked Batches for {med.name} (FEFO Priority Order)
                                  </span>
                                </div>
                                <Button
                                  variant="secondary"
                                  size="sm"
                                  leftIcon={<Plus className="h-3 w-3" />}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setBatchTargetMedicine(med);
                                  }}
                                >
                                  Add Batch
                                </Button>
                              </div>
                              <div className="rounded-lg border border-navy-200/70 overflow-hidden bg-white">
                                <table className="w-full text-left text-xs">
                                  <thead className="bg-navy-50/80 text-[11px] font-semibold text-navy-600">
                                    <tr>
                                      <th className="py-2 px-3">Batch / Lot #</th>
                                      <th className="py-2 px-3">Expiry Date</th>
                                      <th className="py-2 px-3">Days Remaining</th>
                                      <th className="py-2 px-3">Quantity</th>
                                      <th className="py-2 px-3">Supplier</th>
                                      <th className="py-2 px-3">Storage Condition</th>
                                      <th className="py-2 px-3">Cost / Selling</th>
                                      <th className="py-2 px-3 text-right">Risk Action</th>
                                    </tr>
                                  </thead>
                                  <tbody className="divide-y divide-navy-100">
                                    {med.batches.map((batch: Batch) => (
                                      <tr key={batch.id} className="hover:bg-navy-50/30">
                                        <td className="py-2 px-3 font-mono font-semibold text-navy-800">
                                          {batch.batchNumber}
                                        </td>
                                        <td className="py-2 px-3">{formatDate(batch.expiryDate)}</td>
                                        <td className="py-2 px-3">
                                          <ExpiryRiskBadge
                                            status={batch.status}
                                            daysRemaining={batch.daysUntilExpiry}
                                          />
                                        </td>
                                        <td className="py-2 px-3 font-medium text-navy-900">
                                          {batch.quantity} of {batch.initialQuantity}
                                        </td>
                                        <td className="py-2 px-3 text-navy-600">{batch.supplier}</td>
                                        <td className="py-2 px-3 text-[11px] text-navy-500">
                                          {batch.storageCondition}
                                        </td>
                                        <td className="py-2 px-3 text-[11px]">
                                          ${batch.costPrice.toFixed(2)} / ${batch.sellingPrice.toFixed(2)}
                                        </td>
                                        <td className="py-2 px-3 text-right">
                                          {batch.daysUntilExpiry <= 0 ? (
                                            <span className="text-[10px] font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded border border-rose-200">
                                              Quarantined
                                            </span>
                                          ) : batch.daysUntilExpiry <= 30 ? (
                                            <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                                              FEFO Priority
                                            </span>
                                          ) : (
                                            <span className="text-[10px] text-navy-400">Regular</span>
                                          )}
                                        </td>
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-navy-100 bg-surface-subtle px-4 py-2.5 text-xs text-navy-600">
          <span>
            Showing <span className="font-semibold text-navy-900">{filteredMedicines.length}</span> of{' '}
            <span className="font-semibold text-navy-900">{medicines.length}</span> formulations
          </span>
          <span>
            Total filtered stock:{' '}
            <span className="font-semibold text-navy-900">
              {filteredMedicines
                .reduce((sum, med) => sum + med.currentStock, 0)
                .toLocaleString()}{' '}
              units
            </span>
          </span>
        </div>
      </div>

      <AddBatchModal
        medicine={batchTargetMedicine}
        onClose={() => setBatchTargetMedicine(null)}
      />
    </div>
  );
};
