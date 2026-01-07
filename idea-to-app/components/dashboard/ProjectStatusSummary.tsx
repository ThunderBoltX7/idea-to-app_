import React from 'react';
import Card from '../ui/Card';
import { ProjectStatus } from '../../types';
import { PROJECT_STATUS_LABELS } from '../../lib/constants';
import { ClockIcon, BriefcaseIcon, CheckCircleIcon, ChatBubbleLeftRightIcon } from '@heroicons/react/24/outline';

interface ProjectStatusSummaryProps {
  projectCounts: {
    [ProjectStatus.Pending]: number;
    [ProjectStatus.InProgress]: number;
    [ProjectStatus.Completed]: number;
    messages: number; // Placeholder for unread messages count
  };
}

interface StatCardProps {
  title: string;
  count: number;
  icon: React.ReactNode;
  colorClass: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, count, icon, colorClass }) => (
  <div className={`flex items-center p-4 rounded-lg shadow-sm ${colorClass}`}>
    <div className="p-3 rounded-full bg-opacity-30 flex items-center justify-center">
      {icon}
    </div>
    <div className="ml-4">
      <h3 className="text-sm font-medium text-gray-700 dark:text-gray-200">{title}</h3>
      <p className="text-2xl font-bold text-gray-900 dark:text-white">{count}</p>
    </div>
  </div>
);

const ProjectStatusSummary: React.FC<ProjectStatusSummaryProps> = ({ projectCounts }) => {
  return (
    <Card title="My Project Status" className="col-span-1">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-4">
        <StatCard
          title={PROJECT_STATUS_LABELS.PENDING}
          count={projectCounts.PENDING}
          icon={<ClockIcon className="h-6 w-6 text-yellow-600 dark:text-yellow-300" />}
          colorClass="bg-yellow-50 dark:bg-yellow-900"
        />
        <StatCard
          title={PROJECT_STATUS_LABELS.IN_PROGRESS}
          count={projectCounts.IN_PROGRESS}
          icon={<BriefcaseIcon className="h-6 w-6 text-blue-600 dark:text-blue-300" />}
          colorClass="bg-blue-50 dark:bg-blue-900"
        />
        <StatCard
          title={PROJECT_STATUS_LABELS.COMPLETED}
          count={projectCounts.COMPLETED}
          icon={<CheckCircleIcon className="h-6 w-6 text-green-600 dark:text-green-300" />}
          colorClass="bg-green-50 dark:bg-green-900"
        />
        <StatCard
          title="Messages"
          count={projectCounts.messages}
          icon={<ChatBubbleLeftRightIcon className="h-6 w-6 text-purple-600 dark:text-purple-300" />}
          colorClass="bg-purple-50 dark:bg-purple-900"
        />
      </div>
    </Card>
  );
};

export default ProjectStatusSummary;