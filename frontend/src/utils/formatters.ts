import { ExpiryStatus, StockStatus } from '@/types/medicine';

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(dateString: string): string {
  if (!dateString) return 'N/A';
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

export function getDaysUntil(dateString: string): number {
  const targetDate = new Date(dateString);
  const now = new Date();
  const diffTime = targetDate.getTime() - now.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

export function calculateExpiryStatus(daysRemaining: number): ExpiryStatus {
  if (daysRemaining <= 0) return 'expired';
  if (daysRemaining <= 30) return 'critical';
  if (daysRemaining <= 90) return 'expiring_soon';
  return 'safe';
}

export function calculateStockStatus(currentStock: number, minThreshold: number): StockStatus {
  if (currentStock <= 0) return 'out_of_stock';
  if (currentStock <= minThreshold) return 'low_stock';
  if (currentStock > minThreshold * 4) return 'overstock';
  return 'in_stock';
}

export function formatRelativeDays(daysRemaining: number): string {
  if (daysRemaining < 0) return `Expired ${Math.abs(daysRemaining)}d ago`;
  if (daysRemaining === 0) return 'Expires today';
  if (daysRemaining === 1) return '1 day left';
  return `${daysRemaining} days left`;
}

export function calculateBatchValue(quantity: number, unitCost: number): number {
  return Math.max(0, quantity) * Math.max(0, unitCost);
}

