import React from 'react';
import { ProjectStatus } from '../../types';
import { PROJECT_STATUS_LABELS } from '../../lib/constants';
import Card from '../ui/Card';
import { ClockIcon, BriefcaseIcon, CheckCircleIcon, XCircleIcon } from '@heroicons/react/24/outline';

interface StatusTimelineProps {
  currentStatus: ProjectStatus;
}

const statusOrder = [
  ProjectStatus.Pending,
  ProjectStatus.InProgress,
  ProjectStatus.Completed,
];

const getStatusIcon = (status: ProjectStatus, isActive: boolean) => {
  const baseClasses = `h-6 w-6 ${isActive ? 'text-white' : 'text-gray-400 dark:text-gray-500'}`;
  switch (status) {
    case ProjectStatus.Pending:
      return <ClockIcon className={baseClasses} />;
    case ProjectStatus.InProgress:
      return <BriefcaseIcon className={baseClasses} />;
    case ProjectStatus.Completed:
      return <CheckCircleIcon className={baseClasses} />;
    case ProjectStatus.Canceled:
      return <XCircleIcon className={baseClasses} />;
    default:
      return <ClockIcon className={baseClasses} />;
  }
};

const StatusTimeline: React.FC<StatusTimelineProps> = ({ currentStatus }) => {
  const isCanceled = currentStatus === ProjectStatus.Canceled;

  return (
    <Card title="Project Status Timeline" className="mt-6">
      <div className="flex justify-between items-center relative w-full pt-4 pb-2">
        {/* Line */}
        <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200 dark:bg-gray-700 -translate-y-1/2 rounded-full">
          {/* Progress line */}
          {!isCanceled && (
            <div
              className="absolute h-full bg-indigo-500 rounded-full transition-all duration-500 ease-in-out"
              style={{ width: `${(statusOrder.indexOf(currentStatus) / (statusOrder.length - 1)) * 100}%` }}
            ></div>
          )}
          {isCanceled && (
             <div className="absolute h-full bg-red-500 rounded-full w-full"></div>
          )}
        </div>

        {statusOrder.map((status, index) => {
          const isActive = statusOrder.indexOf(currentStatus) >= index && !isCanceled;
          const isCurrent = currentStatus === status;
          const isPast = statusOrder.indexOf(currentStatus) > index;
          const isCancelStatus = isCanceled && status === ProjectStatus.Completed; // Show X for completed if canceled

          return (
            <div key={status} className="relative z-10 flex flex-col items-center w-1/3">
              <div
                className={`flex items-center justify-center w-10 h-10 rounded-full
                  ${isCancelStatus ? 'bg-red-500' : isActive ? 'bg-indigo-600' : 'bg-gray-300 dark:bg-gray-600'}
                  ${isCurrent && !isCanceled ? 'ring-4 ring-indigo-300 dark:ring-indigo-700' : ''}
                  transition-all duration-300`}
              >
                {isCancelStatus ? getStatusIcon(ProjectStatus.Canceled, true) : getStatusIcon(status, isActive)}
              </div>
              <p className={`mt-2 text-sm font-medium text-center
                ${isCancelStatus ? 'text-red-600 dark:text-red-400' : isCurrent ? 'text-indigo-600 dark:text-indigo-400 font-semibold' : isPast ? 'text-gray-800 dark:text-gray-200' : 'text-gray-500 dark:text-gray-400'}
              `}>
                {PROJECT_STATUS_LABELS[status]}
              </p>
            </div>
          );
        })}

        {isCanceled && (
          <div className="relative z-10 flex flex-col items-center w-1/3">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-red-600 ring-4 ring-red-300 dark:ring-red-700 transition-all duration-300">
              {getStatusIcon(ProjectStatus.Canceled, true)}
            </div>
            <p className="mt-2 text-sm font-medium text-center text-red-600 dark:text-red-400 font-semibold">
              {PROJECT_STATUS_LABELS[ProjectStatus.Canceled]}
            </p>
          </div>
        )}
      </div>
    </Card>
  );
};

export default StatusTimeline;