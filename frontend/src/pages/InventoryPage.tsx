import React from 'react';
import { mockMedicines, mockCategoryStats } from '@/data/mockData';
import { MedicineTable } from '@/components/inventory/MedicineTable';
import { useOutletContext } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { Button } from '@/components/common/Button';

interface ContextType {
  openAddMedicine: () => void;
}

export const InventoryPage: React.FC = () => {
  const { openAddMedicine } = useOutletContext<ContextType>();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-navy-950">
              Medicine Inventory Master
            </h1>
            <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700 border border-brand-200">
              {mockMedicines.length} Formulations Active
            </span>
          </div>
          <p className="mt-1 text-xs sm:text-sm text-navy-500">
            Real-time catalog of all approved pharmaceuticals, dosage forms, current stock levels, and batch linkages.
          </p>
        </div>

        <Button
          variant="primary"
          leftIcon={<Plus className="h-4 w-4" />}
          onClick={openAddMedicine}
        >
          Intake New Medicine
        </Button>
      </div>

      {/* Category Quick Stats Carousel / Pills */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {mockCategoryStats.map((item) => (
          <div
            key={item.category}
            className="rounded-xl border border-navy-200/80 bg-white p-3 shadow-subtle hover:border-brand-300 transition-all cursor-pointer"
          >
            <div className="text-[11px] font-semibold text-navy-500 uppercase tracking-wider truncate">
              {item.category}
            </div>
            <div className="mt-1 flex items-baseline justify-between">
              <span className="text-lg font-bold text-navy-900">{item.count}</span>
              <span className="text-[11px] text-navy-400">{item.stock} units</span>
            </div>
          </div>
        ))}
      </div>

      {/* Main Interactive Table */}
      <MedicineTable
        medicines={mockMedicines}
        onOpenAddMedicine={openAddMedicine}
      />
    </div>
  );
};
