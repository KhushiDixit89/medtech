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
    case 'in_stock':
      return (
        <Badge variant="success" dot size="sm">
          In Stock {currentStock !== undefined && `(${currentStock} ${unit || 'units'})`}
        </Badge>
      );
    case 'low_stock':
      return (
        <Badge variant="warning" dot size="sm">
          Low Stock {currentStock !== undefined && `(${currentStock} left)`}
        </Badge>
      );
    case 'out_of_stock':
      return (
        <Badge variant="danger" dot size="sm">
          Out of Stock
        </Badge>
      );
    case 'overstock':
      return (
        <Badge variant="brand" dot size="sm">
          Overstocked
        </Badge>
      );
    default:
      return <Badge variant="neutral">{status}</Badge>;
  }
};

