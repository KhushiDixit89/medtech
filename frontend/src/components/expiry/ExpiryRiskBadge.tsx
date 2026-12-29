import React from 'react';
import { ExpiryStatus } from '@/types/medicine';
import { Badge } from '@/components/common/Badge';

interface ExpiryRiskBadgeProps {
  status: ExpiryStatus;
  daysRemaining?: number;
}

export const ExpiryRiskBadge: React.FC<ExpiryRiskBadgeProps> = ({ status, daysRemaining }) => {
  if (status === 'expired' || (daysRemaining !== undefined && daysRemaining <= 0)) {
    return (
      <Badge variant="danger" dot size="sm">
        Expired {daysRemaining !== undefined && `(${Math.abs(daysRemaining)}d ago)`}
      </Badge>
    );
  }

  if (status === 'critical' || (daysRemaining !== undefined && daysRemaining <= 30)) {
    return (
      <Badge variant="danger" dot size="sm">
        Critical {daysRemaining !== undefined && `(${daysRemaining}d left)`}
      </Badge>
    );
  }

  if (status === 'expiring_soon' || (daysRemaining !== undefined && daysRemaining <= 90)) {
    return (
      <Badge variant="warning" dot size="sm">
        Expiring Soon {daysRemaining !== undefined && `(${daysRemaining}d left)`}
      </Badge>
    );
  }

  return (
    <Badge variant="success" dot size="sm">
      Safe {daysRemaining !== undefined && `(${daysRemaining}d)`}
    </Badge>
  );
};

