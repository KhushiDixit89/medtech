import React from 'react';
import { ExpiryStatus } from '@/types/medicine';
import { Badge } from '@/components/common/Badge';
import { formatRelativeDays } from '@/utils/formatters';

interface ExpiryRiskBadgeProps {
  status: ExpiryStatus;
  daysRemaining?: number;
}

export const ExpiryRiskBadge: React.FC<ExpiryRiskBadgeProps> = ({ status, daysRemaining }) => {
  const tooltip = daysRemaining !== undefined ? formatRelativeDays(daysRemaining) : undefined;

  if (status === 'expired' || (daysRemaining !== undefined && daysRemaining <= 0)) {
    return (
      <Badge variant="danger" dot size="sm" title={tooltip}>
        Expired {daysRemaining !== undefined && `(${Math.abs(daysRemaining)}d ago)`}
      </Badge>
    );
  }

  if (status === 'critical' || (daysRemaining !== undefined && daysRemaining <= 30)) {
    return (
      <Badge variant="danger" dot size="sm" title={tooltip}>
        Critical {daysRemaining !== undefined && `(${daysRemaining}d left)`}
      </Badge>
    );
  }

  if (status === 'expiring_soon' || (daysRemaining !== undefined && daysRemaining <= 90)) {
    return (
      <Badge variant="warning" dot size="sm" title={tooltip}>
        Expiring Soon {daysRemaining !== undefined && `(${daysRemaining}d left)`}
      </Badge>
    );
  }

  return (
    <Badge variant="success" dot size="sm" title={tooltip}>
      Safe {daysRemaining !== undefined && `(${daysRemaining}d)`}
    </Badge>
  );
};
