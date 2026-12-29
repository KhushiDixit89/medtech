export type ExpiryStatus = 'safe' | 'expiring_soon' | 'critical' | 'expired';

export type StockStatus = 'in_stock' | 'low_stock' | 'out_of_stock' | 'overstock';

export type MedicineCategory = 
  | 'Antibiotics'
  | 'Analgesics'
  | 'Cardiovascular'
  | 'Diabetes'
  | 'Respiratory'
  | 'Gastrointestinal'
  | 'Vitamins & Supplements'
  | 'Dermatological'
  | 'Emergency & Critical Care';

export interface Batch {
  id: string;
  batchNumber: string;
  medicineId: string;
  quantity: number;
  initialQuantity: number;
  expiryDate: string; // ISO date string YYYY-MM-DD
  manufactureDate: string;
  costPrice: number;
  sellingPrice: number;
  supplier: string;
  storageCondition: 'Room Temperature (15-25°C)' | 'Refrigerated (2-8°C)' | 'Cool Dry Place' | 'Controlled Substance';
  status: ExpiryStatus;
  daysUntilExpiry: number;
}

export interface Medicine {
  id: string;
  name: string;
  genericName: string;
  category: MedicineCategory;
  dosageForm: 'Tablet' | 'Capsule' | 'Syrup' | 'Injection' | 'Ointment' | 'Inhaler' | 'Drops';
  strength: string; // e.g. "500mg", "10ml", "100IU/ml"
  sku: string;
  barcode: string;
  currentStock: number;
  minimumThreshold: number;
  reorderQuantity: number;
  stockStatus: StockStatus;
  batches: Batch[];
  locationShelf: string; // e.g. "A-04-2"
  requiresPrescription: boolean;
  unit: string; // e.g. "Strips", "Bottles", "Vials"
  updatedAt: string;
}

export interface ExpiryAlert {
  id: string;
  batchId: string;
  medicineName: string;
  batchNumber: string;
  expiryDate: string;
  daysRemaining: number;
  unitsAtRisk: number;
  estimatedLoss: number;
  urgency: 'high' | 'medium' | 'low';
  recommendedAction: string;
}

export interface InventoryStats {
  totalMedicines: number;
  totalBatches: number;
  totalStockUnits: number;
  inventoryValuation: number;
  expiringIn30Days: number;
  expiringIn90Days: number;
  expiredBatches: number;
  lowStockItems: number;
}

export interface InventoryFilterState {
  searchQuery: string;
  category: string;
  stockStatus: string;
  expiryRisk: string;
  sortBy: 'name' | 'stock' | 'expiry' | 'valuation';
  sortOrder: 'asc' | 'desc';
}

