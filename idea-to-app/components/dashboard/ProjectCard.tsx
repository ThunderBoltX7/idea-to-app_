import React from 'react';
import { Link } from 'react-router-dom';
import { Project } from '../../types';
import Card from '../ui/Card';
import StatusBadge from '../ui/StatusBadge';
import Button from '../ui/Button';
import { truncateText } from '../../utils/helpers';
import { ArrowRightIcon } from '@heroicons/react/24/outline';
import { ROUTES } from '../../lib/constants';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <Card className="flex flex-col h-full hover:shadow-lg transition-shadow duration-200">
      <div className="flex-grow">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white leading-tight">
            {truncateText(project.title, 40)}
          </h3>
          <StatusBadge status={project.status} />
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 flex-grow">
          {truncateText(project.description, 100)}
        </p>
      </div>
      <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
        <Link to={ROUTES.PROJECT_DETAILS.replace(':id', project.id)}>
          <Button variant="secondary" size="sm" className="w-full">
            View Details
            <ArrowRightIcon className="h-4 w-4 ml-2" />
          </Button>
        </Link>
      </div>
    </Card>
  );
};

export default ProjectCard;