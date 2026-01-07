import React, { useState, useEffect } from 'react';
import CreateRequestForm from '../components/dashboard/CreateRequestForm';
import ProjectStatusSummary from '../components/dashboard/ProjectStatusSummary';
import RecentProjectsGrid from '../components/dashboard/RecentProjectsGrid';
import { Project, ProjectStatus } from '../types';
import { useAuth } from '../contexts/AuthContext';
import * as projectService from '../services/projectService';
import LoadingSpinner from '../components/ui/LoadingSpinner';

const DashboardPage: React.FC = () => {
  const { user, isAuthenticated, loading: authLoading } = useAuth();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProjects = async () => {
    if (!user) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const userProjects = await projectService.getProjects(user.id);
      setProjects(userProjects);
    } catch (err) {
      setError('Failed to load your projects.');
      console.error('Error fetching projects:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated && user) {
      fetchProjects();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated, user]);

  const handleProjectCreated = () => {
    fetchProjects(); // Re-fetch projects to update the list and summary
  };

  const projectCounts = projects.reduce(
    (acc, project) => {
      acc[project.status] = (acc[project.status] || 0) + 1;
      return acc;
    },
    {
      [ProjectStatus.Pending]: 0,
      [ProjectStatus.InProgress]: 0,
      [ProjectStatus.Completed]: 0,
      [ProjectStatus.Canceled]: 0,
      [ProjectStatus.Draft]: 0, // Include draft status in counts
      messages: 5, // Placeholder for unread messages count
    } as { [key in ProjectStatus]: number } & { messages: number }
  );

  if (authLoading) {
    return (
      <div className="flex justify-center items-center min-h-[calc(100vh-64px)]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="p-8 text-center text-gray-700 dark:text-gray-300">
        <h2 className="text-2xl font-semibold mb-4">Access Denied</h2>
        <p>Please log in to view your dashboard.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left Column for Create Request Form */}
      <div className="lg:col-span-2">
        <CreateRequestForm onProjectCreated={handleProjectCreated} />
      </div>

      {/* Right Column for Project Status Summary */}
      <div className="lg:col-span-1">
        <ProjectStatusSummary projectCounts={projectCounts} />
      </div>

      {/* Recent Projects Section - Full Width */}
      <div className="lg:col-span-3">
        <RecentProjectsGrid projects={projects} loading={loading} error={error} />
      </div>
    </div>
  );
};

export default DashboardPage;