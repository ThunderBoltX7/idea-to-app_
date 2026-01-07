import React from 'react';
import { Project } from '../../types';
import Card from '../ui/Card';
import StatusBadge from '../ui/StatusBadge';
import { PROJECT_TYPE_OPTIONS, PROJECT_STATUS_LABELS } from '../../lib/constants';
import { formatDate } from '../../utils/helpers';
import { PaperClipIcon, CurrencyDollarIcon, CalendarDaysIcon, ComputerDesktopIcon, AdjustmentsHorizontalIcon } from '@heroicons/react/24/outline';

interface ProjectInfoCardProps {
  project: Project;
  isAdminView?: boolean;
}

const ProjectInfoCard: React.FC<ProjectInfoCardProps> = ({ project, isAdminView = false }) => {
  const projectTypeLabel = PROJECT_TYPE_OPTIONS.find(
    (option) => option.value === project.type
  )?.label || project.type;

  return (
    <Card title="Project Information" className="col-span-full lg:col-span-2">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{project.title}</h3>
          <StatusBadge status={project.status} />
        </div>

        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{project.description}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600 dark:text-gray-400">
          <div className="flex items-center">
            <ComputerDesktopIcon className="h-5 w-5 mr-2 text-indigo-500" />
            <span>Type: <span className="font-medium text-gray-800 dark:text-gray-200">{projectTypeLabel}</span></span>
          </div>
          {project.budget !== undefined && (
            <div className="flex items-center">
              <CurrencyDollarIcon className="h-5 w-5 mr-2 text-indigo-500" />
              <span>Budget: <span className="font-medium text-gray-800 dark:text-gray-200">${project.budget.toLocaleString()}</span></span>
            </div>
          )}
          {project.deadline && (
            <div className="flex items-center">
              <CalendarDaysIcon className="h-5 w-5 mr-2 text-indigo-500" />
              <span>Deadline: <span className="font-medium text-gray-800 dark:text-gray-200">{formatDate(project.deadline)}</span></span>
            </div>
          )}
          <div className="flex items-center">
            <AdjustmentsHorizontalIcon className="h-5 w-5 mr-2 text-indigo-500" />
            <span>Created At: <span className="font-medium text-gray-800 dark:text-gray-200">{formatDate(project.createdAt)}</span></span>
          </div>
        </div>

        {project.files && project.files.length > 0 && (
          <div className="mt-4">
            <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">Attached Files:</h4>
            <ul className="divide-y divide-gray-200 dark:divide-gray-700 border-t border-b border-gray-200 dark:border-gray-700">
              {project.files.map((file) => (
                <li key={file.id} className="flex items-center justify-between py-2 text-sm">
                  <span className="flex items-center text-gray-700 dark:text-gray-300">
                    <PaperClipIcon className="h-4 w-4 mr-2" />
                    {file.fileName}
                    <span className="ml-2 text-xs text-gray-500 dark:text-gray-400">
                      ({(file.size / 1024 / 1024).toFixed(2)} MB)
                    </span>
                  </span>
                  <a
                    href={file.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 font-medium"
                  >
                    View
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        {isAdminView && project.internalNotes && (
          <div className="mt-4 border-t pt-4 border-gray-200 dark:border-gray-700">
            <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">Internal Notes:</h4>
            <p className="text-sm text-gray-700 dark:text-gray-300 italic bg-gray-50 dark:bg-gray-700 p-3 rounded-md">
              {project.internalNotes || 'No internal notes.'}
            </p>
          </div>
        )}
      </div>
    </Card>
  );
};

export default ProjectInfoCard;