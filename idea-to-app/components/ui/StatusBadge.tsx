import React from 'react';
import { ProjectStatus } from '../../types';
import { PROJECT_STATUS_LABELS, PROJECT_STATUS_COLORS } from '../../lib/constants';

interface StatusBadgeProps {
  status: ProjectStatus;
  className?: string;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className = '' }) => {
  const statusClass = PROJECT_STATUS_COLORS[status] || 'bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
  const statusLabel = PROJECT_STATUS_LABELS[status] || 'Unknown';

  return (
    <span
      className={`inline-flex items-center px-3 py-0.5 rounded-full text-sm font-medium ${statusClass} ${className}`}
    >
      {statusLabel}
    </span>
  );
};

export default StatusBadge;