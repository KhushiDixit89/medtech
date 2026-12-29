import React, { useMemo, useState } from 'react';
import { MedicineTable } from '@/components/inventory/MedicineTable';
import { useOutletContext } from 'react-router-dom';
import { Plus, RotateCcw } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { useInventory } from '@/context/InventoryContext';
import { formatCurrency } from '@/utils/formatters';

interface ContextType {
  openAddMedicine: () => void;
}

export const InventoryPage: React.FC = () => {
  const { openAddMedicine } = useOutletContext<ContextType>();
  const {
    medicines,
    totalBatches,
    lowStockCount,
    outOfStockCount,
    expiredBatchCount,
    totalValuation,
    resetDemoInventory,
  } = useInventory();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categorySummaries = useMemo(() => {
    const map = new Map<string, { category: string; count: number; stock: number }>();
    for (const med of medicines) {
      const existing = map.get(med.category) ?? {
        category: med.category,
        count: 0,
        stock: 0,
      };
      existing.count += 1;
      existing.stock += med.currentStock;
      map.set(med.category, existing);
    }
    return Array.from(map.values()).sort((a, b) => b.count - a.count);
  }, [medicines]);

  const handleCategoryClick = (category: string) => {
    setSelectedCategory((prev) => (prev === category ? 'all' : category));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-navy-950">
              Medicine Inventory Master
            </h1>
            <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700 border border-brand-200">
              {medicines.length} Formulations Active
            </span>
          </div>
          <p className="mt-1 text-xs sm:text-sm text-navy-500">
            Real-time catalog of approved pharmaceuticals, dosage forms, stock levels, and batch linkages.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
            onClick={resetDemoInventory}
            title="Restore initial demo catalog"
          >
            Reset Demo
          </Button>
          <Button
            variant="primary"
            leftIcon={<Plus className="h-4 w-4" />}
            onClick={openAddMedicine}
          >
            Intake New Medicine
          </Button>
        </div>
      </div>

      {/* Live Inventory KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-xl border border-navy-200/80 bg-white px-4 py-3 shadow-subtle">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-navy-500">
            Inventory Cost Value
          </div>
          <div className="mt-1 text-lg font-bold text-navy-950">
            {formatCurrency(totalValuation)}
          </div>
          <div className="text-[11px] text-navy-400">Across {totalBatches} tracked lots</div>
        </div>
        <div className="rounded-xl border border-amber-200 bg-amber-50/30 px-4 py-3 shadow-subtle">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-amber-700">
            Low Stock Items
          </div>
          <div className="mt-1 text-lg font-bold text-amber-950">{lowStockCount}</div>
          <div className="text-[11px] text-amber-700/80">Below safety threshold</div>
        </div>
        <div className="rounded-xl border border-rose-200 bg-rose-50/30 px-4 py-3 shadow-subtle">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-rose-700">
            Out of Stock
          </div>
          <div className="mt-1 text-lg font-bold text-rose-950">{outOfStockCount}</div>
          <div className="text-[11px] text-rose-700/80">Immediate reorder needed</div>
        </div>
        <div className="rounded-xl border border-navy-200/80 bg-white px-4 py-3 shadow-subtle">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-navy-500">
            Expired Batches
          </div>
          <div className="mt-1 text-lg font-bold text-navy-950">{expiredBatchCount}</div>
          <div className="text-[11px] text-navy-400">Flagged for quarantine</div>
        </div>
      </div>

      {/* Category Quick Filter Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {categorySummaries.map((item) => {
          const isSelected = selectedCategory === item.category;
          return (
            <button
              type="button"
              key={item.category}
              onClick={() => handleCategoryClick(item.category)}
              className={`text-left rounded-xl border p-3 shadow-subtle transition-all ${
                isSelected
                  ? 'border-brand-500 bg-brand-50/70 ring-2 ring-brand-500/20'
                  : 'border-navy-200/80 bg-white hover:border-brand-300'
              }`}
            >
              <div
                className={`text-[11px] font-semibold uppercase tracking-wider truncate ${
                  isSelected ? 'text-brand-700' : 'text-navy-500'
                }`}
              >
                {item.category}
              </div>
              <div className="mt-1 flex items-baseline justify-between">
                <span className="text-lg font-bold text-navy-900">{item.count}</span>
                <span className="text-[11px] text-navy-400">{item.stock} units</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Interactive Table */}
      <MedicineTable
        medicines={medicines}
        onOpenAddMedicine={openAddMedicine}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />
    </div>
  );
};
