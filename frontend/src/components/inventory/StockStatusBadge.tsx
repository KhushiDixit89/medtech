import React from 'react';
import { StockStatus } from '@/types/medicine';
import { Badge } from '@/components/common/Badge';

interface StockStatusBadgeProps {
  status: StockStatus;
  currentStock?: number;
  unit?: string;
}

export const StockStatusBadge: React.FC<StockStatusBadgeProps> = ({ status, currentStock, unit }) => {
  switch (status) {
    case 'in_stock': {
      const label = `In Stock${currentStock !== undefined ? ` (${currentStock} ${unit || 'units'})` : ''}`;
      return (
        <Badge variant="success" dot size="sm" title={label} aria-label={label}>
          {label}
        </Badge>
      );
    }
    case 'low_stock': {
      const label = `Low Stock${currentStock !== undefined ? ` (${currentStock} left)` : ''}`;
      return (
        <Badge
          variant="warning"
          dot
          size="sm"
          title="Below minimum safety stock threshold"
          aria-label={label}
        >
          {label}
        </Badge>
      );
    }
    case 'out_of_stock':
      return (
        <Badge
          variant="danger"
          dot
          size="sm"
          title="No stock available — reorder required"
          aria-label="Out of Stock"
        >
          Out of Stock
        </Badge>
      );
    case 'overstock':
      return (
        <Badge
          variant="brand"
          dot
          size="sm"
          title="Stock significantly exceeds minimum threshold"
          aria-label="Overstocked"
        >
          Overstocked
        </Badge>
      );
    default:
      return <Badge variant="neutral">{status}</Badge>;
  }
};
