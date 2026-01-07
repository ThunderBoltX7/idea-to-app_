import React from 'react';
import { Project } from '../../types';
import Card from '../ui/Card';
import ProjectCard from './ProjectCard';
import LoadingSpinner from '../ui/LoadingSpinner';

interface RecentProjectsGridProps {
  projects: Project[];
  loading: boolean;
  error: string | null;
}

const RecentProjectsGrid: React.FC<RecentProjectsGridProps> = ({ projects, loading, error }) => {
  if (loading) {
    return (
      <Card title="Recent Projects">
        <div className="flex justify-center items-center h-48">
          <LoadingSpinner size="lg" />
        </div>
      </Card>
    );
  }

  if (error) {
    return (
      <Card title="Recent Projects">
        <p className="text-red-600 dark:text-red-400 text-center py-8">Error loading projects: {error}</p>
      </Card>
    );
  }

  if (projects.length === 0) {
    return (
      <Card title="Recent Projects">
        <p className="text-gray-600 dark:text-gray-300 text-center py-8">No projects found. Start by creating a new request!</p>
      </Card>
    );
  }

  return (
    <Card title="Recent Projects">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Card>
  );
};

export default RecentProjectsGrid;