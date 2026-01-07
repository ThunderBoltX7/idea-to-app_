import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Project } from '../types';
import * as projectService from '../services/projectService';
import ProjectInfoCard from '../components/project/ProjectInfoCard';
import StatusTimeline from '../components/project/StatusTimeline';
import DeliverySection from '../components/project/DeliverySection';
import ShareButtons from '../components/project/ShareButtons';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { HomeIcon } from '@heroicons/react/24/outline';
import Navbar from '../components/ui/Navbar'; // Re-use Navbar for public view

const PublicProjectPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProjectDetails = async () => {
      if (!id) {
        setError('No project ID provided.');
        setLoading(false);
        return;
      }
      setLoading(true);
      setError(null);
      try {
        const fetchedProject = await projectService.getProjectDetails(id);
        // Only show if project exists AND has a sharedUrl (indicating it's meant for public viewing)
        if (fetchedProject && fetchedProject.sharedUrl) {
          setProject(fetchedProject);
        } else {
          setError('Project not found or not marked for public sharing.');
        }
      } catch (err) {
        setError('Failed to load project details.');
        console.error('Error fetching public project details:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProjectDetails();
  }, [id]);

  const handleProjectUpdated = (updatedProject: Project) => {
    // This callback is passed to DeliverySection. For public view, it might not directly update DB
    // but useful if DeliverySection is used for admin view as well.
    setProject(updatedProject);
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="flex justify-center items-center min-h-[calc(100vh-64px)]">
          <LoadingSpinner size="lg" />
        </div>
      </>
    );
  }

  if (error || !project) {
    return (
      <>
        <Navbar />
        <div className="container mx-auto p-8 text-center text-red-600 dark:text-red-400 min-h-[calc(100vh-64px)] flex flex-col justify-center items-center">
          <h2 className="text-2xl font-semibold mb-4">Error</h2>
          <p>{error || 'Project not found or not publicly available.'}</p>
          <Link to="/">
            <Button className="mt-6" icon={<HomeIcon className="h-4 w-4" />}>
              Go to Homepage
            </Button>
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="container mx-auto p-4 sm:p-6 lg:p-8">
        <Card className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Public Project View</h1>
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            This project has been shared publicly.
          </p>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-1 space-y-6">
            <ProjectInfoCard project={project} />
            {project.status && <StatusTimeline currentStatus={project.status} />}
          </div>

          {/* Side Content */}
          <div className="lg:col-span-1 space-y-6">
            {project.id && <DeliverySection project={project} onProjectUpdated={handleProjectUpdated} />}
            {project.sharedUrl && <ShareButtons project={project} />}
          </div>
        </div>
      </div>
    </>
  );
};

export default PublicProjectPage;