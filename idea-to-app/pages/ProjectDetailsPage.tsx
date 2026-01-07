import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Project } from '../types';
import * as projectService from '../services/projectService';
import ProjectInfoCard from '../components/project/ProjectInfoCard';
import StatusTimeline from '../components/project/StatusTimeline';
import ChatPanel from '../components/project/ChatPanel';
import DeliverySection from '../components/project/DeliverySection';
import ShareButtons from '../components/project/ShareButtons';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import { useAuth } from '../contexts/AuthContext';
import { ROUTES } from '../lib/constants';

const ProjectDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated, user, loading: authLoading } = useAuth();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProjectDetails = async () => {
    if (!id || !user) return; // Wait for user to be loaded
    setLoading(true);
    setError(null);
    try {
      const fetchedProject = await projectService.getProjectDetails(id);
      if (fetchedProject && fetchedProject.userId === user.id) {
        setProject(fetchedProject);
      } else {
        setError('Project not found or you do not have permission to view it.');
      }
    } catch (err) {
      setError('Failed to load project details.');
      console.error('Error fetching project details:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!authLoading && isAuthenticated && user) {
      fetchProjectDetails();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, isAuthenticated, user, authLoading]);

  const handleProjectUpdated = (updatedProject: Project) => {
    setProject(updatedProject);
  };


  if (authLoading || loading) {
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
        <p>Please log in to view project details.</p>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="container mx-auto p-8 text-center text-red-600 dark:text-red-400">
        <h2 className="text-2xl font-semibold mb-4">Error</h2>
        <p>{error || 'Project not found.'}</p>
        <Button onClick={() => navigate(ROUTES.DASHBOARD)} className="mt-6">
          Back to Dashboard
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <div className="mb-6">
        <Button variant="ghost" onClick={() => navigate(-1)} icon={<ArrowLeftIcon className="h-4 w-4" />}>
          Back to Dashboard
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left/Main Column */}
        <div className="lg:col-span-2 space-y-6">
          <ProjectInfoCard project={project} />
          {project.status && <StatusTimeline currentStatus={project.status} />}
          {project.id && <DeliverySection project={project} onProjectUpdated={handleProjectUpdated} />}
          {project.sharedUrl && <ShareButtons project={project} />}
        </div>

        {/* Right Column for Chat */}
        {project.id && <ChatPanel projectId={project.id} />}
      </div>
    </div>
  );
};

export default ProjectDetailsPage;