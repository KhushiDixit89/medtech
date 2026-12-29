import React, { createContext, useContext, useMemo, useCallback } from 'react';
import { Batch, Medicine, MedicineCategory } from '@/types/medicine';
import { mockMedicines } from '@/data/mockData';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { calculateExpiryStatus, calculateStockStatus, getDaysUntil } from '@/utils/formatters';

export type BatchActionType = 'quarantined' | 'discounted' | 'rma_requested' | 'fefo_priority';

export interface BatchActionRecord {
  batchId: string;
  batchNumber: string;
  action: BatchActionType;
  label: string;
  updatedAt: string;
}

export interface NewMedicineInput {
  name: string;
  genericName: string;
  category: MedicineCategory;
  dosageForm: Medicine['dosageForm'];
  strength: string;
  sku?: string;
  unit: string;
  minimumThreshold: number;
  locationShelf: string;
  requiresPrescription: boolean;
  batchNumber: string;
  expiryDate: string;
  quantity: number;
  costPrice: number;
  sellingPrice: number;
  supplier: string;
  storageCondition: Batch['storageCondition'];
}

interface InventoryContextType {
  medicines: Medicine[];
  batchActions: Record<string, BatchActionRecord>;
  addMedicine: (input: NewMedicineInput) => Medicine;
  recordBatchAction: (batchId: string, batchNumber: string, action: BatchActionType, label: string) => void;
  totalBatches: number;
  criticalBatchCount: number;
  expiredBatchCount: number;
  lowStockCount: number;
  outOfStockCount: number;
  totalValuation: number;
  resetDemoInventory: () => void;
}

const MEDICINES_STORAGE_KEY = 'medtech_omne_inventory_v1';
const BATCH_ACTIONS_STORAGE_KEY = 'medtech_omne_batch_actions_v1';

const InventoryContext = createContext<InventoryContextType | undefined>(undefined);

export const InventoryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [medicines, setMedicines, resetMedicines] = useLocalStorage<Medicine[]>(
    MEDICINES_STORAGE_KEY,
    mockMedicines
  );
  const [batchActions, setBatchActions, resetBatchActions] = useLocalStorage<
    Record<string, BatchActionRecord>
  >(BATCH_ACTIONS_STORAGE_KEY, {});

  const addMedicine = useCallback(
    (input: NewMedicineInput): Medicine => {
      const nowIso = new Date().toISOString();
      const medId = `med-${Date.now()}`;
      const batchId = `batch-${Date.now()}`;
      const daysUntilExpiry = getDaysUntil(input.expiryDate);
      const batchQuantity = Math.max(0, Math.floor(input.quantity));
      const minThreshold = Math.max(0, Math.floor(input.minimumThreshold));

      const newBatch: Batch = {
        id: batchId,
        batchNumber: input.batchNumber.trim(),
        medicineId: medId,
        quantity: batchQuantity,
        initialQuantity: batchQuantity,
        expiryDate: input.expiryDate,
        manufactureDate: nowIso.slice(0, 10),
        costPrice: Math.max(0, input.costPrice),
        sellingPrice: Math.max(0, input.sellingPrice),
        supplier: input.supplier.trim() || 'Direct Clinic Intake',
        storageCondition: input.storageCondition,
        status: calculateExpiryStatus(daysUntilExpiry),
        daysUntilExpiry,
      };

      const generatedSku =
        input.sku?.trim() ||
        `MED-${input.category.slice(0, 3).toUpperCase()}-${String(medicines.length + 1).padStart(3, '0')}`;

      const newMedicine: Medicine = {
        id: medId,
        name: input.name.trim(),
        genericName: input.genericName.trim(),
        category: input.category,
        dosageForm: input.dosageForm,
        strength: input.strength.trim(),
        sku: generatedSku,
        barcode: `${8901034000000 + medicines.length + 1}`,
        currentStock: batchQuantity,
        minimumThreshold: minThreshold,
        reorderQuantity: Math.max(minThreshold * 2, 20),
        stockStatus: calculateStockStatus(batchQuantity, minThreshold),
        batches: [newBatch],
        locationShelf: input.locationShelf.trim() || 'Unassigned Shelf',
        requiresPrescription: input.requiresPrescription,
        unit: input.unit.trim() || 'Units',
        updatedAt: nowIso,
      };

      setMedicines((prev) => [newMedicine, ...prev]);
      return newMedicine;
    },
    [medicines.length, setMedicines]
  );

  const recordBatchAction = useCallback(
    (batchId: string, batchNumber: string, action: BatchActionType, label: string) => {
      setBatchActions((prev) => ({
        ...prev,
        [batchId]: {
          batchId,
          batchNumber,
          action,
          label,
          updatedAt: new Date().toISOString(),
        },
      }));
    },
    [setBatchActions]
  );

  const resetDemoInventory = useCallback(() => {
    resetMedicines();
    resetBatchActions();
  }, [resetBatchActions, resetMedicines]);

  const metrics = useMemo(() => {
    let totalBatches = 0;
    let criticalBatchCount = 0;
    let expiredBatchCount = 0;
    let lowStockCount = 0;
    let outOfStockCount = 0;
    let totalValuation = 0;

    for (const med of medicines) {
      if (med.stockStatus === 'low_stock') lowStockCount += 1;
      if (med.stockStatus === 'out_of_stock') outOfStockCount += 1;
      for (const batch of med.batches) {
        totalBatches += 1;
        totalValuation += batch.quantity * batch.costPrice;
        if (batch.daysUntilExpiry <= 0) {
          expiredBatchCount += 1;
        } else if (batch.daysUntilExpiry <= 30) {
          criticalBatchCount += 1;
        }
      }
    }

    return {
      totalBatches,
      criticalBatchCount,
      expiredBatchCount,
      lowStockCount,
      outOfStockCount,
      totalValuation,
    };
  }, [medicines]);

  return (
    <InventoryContext.Provider
      value={{
        medicines,
        batchActions,
        addMedicine,
        recordBatchAction,
        ...metrics,
        resetDemoInventory,
      }}
    >
      {children}
    </InventoryContext.Provider>
  );
};

export const useInventory = (): InventoryContextType => {
  const ctx = useContext(InventoryContext);
  if (!ctx) {
    throw new Error('useInventory must be used within an InventoryProvider');
  }
  return ctx;
};
