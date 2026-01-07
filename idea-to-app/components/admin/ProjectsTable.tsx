import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Project, ProjectStatus, UserRole, ProjectType } from '../../types'; // Imported ProjectType
import Card from '../ui/Card';
import StatusBadge from '../ui/StatusBadge';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Select from '../ui/Select';
import { PROJECT_STATUS_LABELS, PROJECT_TYPE_OPTIONS, ROUTES } from '../../lib/constants';
import { truncateText, formatDate } from '../../utils/helpers';
import LoadingSpinner from '../ui/LoadingSpinner';
import { EyeIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';

interface ProjectsTableProps {
  projects: Project[];
  loading: boolean;
  error: string | null;
  currentUserRole: UserRole;
}

const ProjectsTable: React.FC<ProjectsTableProps> = ({ projects, loading, error, currentUserRole }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<ProjectStatus | 'all'>('all');
  const [filterType, setFilterType] = useState<ProjectType | 'all'>('all'); // Used ProjectType

  const statusOptions = [
    { value: 'all', label: 'All Statuses' },
    ...Object.values(ProjectStatus).map((status) => ({
      value: status,
      label: PROJECT_STATUS_LABELS[status],
    })),
  ];

  const typeOptions = [
    { value: 'all', label: 'All Types' },
    ...PROJECT_TYPE_OPTIONS,
  ];

  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.user?.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (project.user?.name && project.user.name.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStatus = filterStatus === 'all' || project.status === filterStatus;
    const matchesType = filterType === 'all' || project.type === filterType;

    return matchesSearch && matchesStatus && matchesType;
  });

  if (loading) {
    return (
      <Card title="All Projects">
        <div className="flex justify-center items-center h-48">
          <LoadingSpinner size="lg" />
        </div>
      </Card>
    );
  }

  if (error) {
    return (
      <Card title="All Projects">
        <p className="text-red-600 dark:text-red-400 text-center py-8">Error loading projects: {error}</p>
      </Card>
    );
  }

  return (
    <Card title="All Projects">
      <div className="mb-4 flex flex-col sm:flex-row gap-4">
        <Input
          type="text"
          placeholder="Search by title, description, or user email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-grow !mb-0"
          icon={<MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />} // Passed icon as a prop
        />
        <Select
          options={statusOptions}
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value as ProjectStatus | 'all')}
          className="w-full sm:w-auto !mb-0"
        />
        <Select
          options={typeOptions}
          value={filterType}
          onChange={(e) => setFilterType(e.target.value as ProjectType | 'all')} // Used ProjectType
          className="w-full sm:w-auto !mb-0"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-700">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Title
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                User
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Type
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Status
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Created
              </th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
            {filteredProjects.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-4 text-center text-sm text-gray-500 dark:text-gray-400">
                  No projects found matching your criteria.
                </td>
              </tr>
            ) : (
              filteredProjects.map((project) => (
                <tr key={project.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                      {truncateText(project.title, 30)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-700 dark:text-gray-300">
                      {project.user?.name || project.user?.email || 'N/A'}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-700 dark:text-gray-300">{project.type}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <StatusBadge status={project.status} />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-700 dark:text-gray-300">{formatDate(project.createdAt)}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <Link to={ROUTES.ADMIN_PROJECT_DETAILS.replace(':id', project.id)}>
                      <Button variant="ghost" size="sm" icon={<EyeIcon className="h-4 w-4" />}>
                        View
                      </Button>
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </Card>
  );
};

export default ProjectsTable;