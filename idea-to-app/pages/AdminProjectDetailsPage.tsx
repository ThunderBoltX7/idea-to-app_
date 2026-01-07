import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Project, ProjectStatus, Delivery, UpdateProjectPayload, UploadDeliveryPayload, ProjectType } from '../types';
import * as projectService from '../services/projectService';
import ProjectInfoCard from '../components/project/ProjectInfoCard';
import StatusTimeline from '../components/project/StatusTimeline';
import ChatPanel from '../components/project/ChatPanel';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Select from '../components/ui/Select';
import Textarea from '../components/ui/Textarea';
import Input from '../components/ui/Input';
import FileUpload from '../components/ui/FileUpload';
import { ArrowLeftIcon, CloudArrowUpIcon, DocumentCheckIcon, UserCircleIcon, CpuChipIcon } from '@heroicons/react/24/outline'; // RobotIcon is conceptual or replaced with a similar available icon (CpuChipIcon used)
import { useAuth } from '../contexts/AuthContext';
import { ROUTES, PROJECT_STATUS_LABELS } from '../lib/constants';

const AdminProjectDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [newStatus, setNewStatus] = useState<ProjectStatus | ''>('');
  const [internalNotes, setInternalNotes] = useState('');
  const [assignedTo, setAssignedTo] = useState<'AI' | 'Human' | ''>('');

  const [deliveryFile, setDeliveryFile] = useState<File | null>(null);
  const [githubLink, setGithubLink] = useState('');
  const [liveLink, setLiveLink] = useState('');
  const [deliveryDescription, setDeliveryDescription] = useState('');
  const [uploadingDelivery, setUploadingDelivery] = useState(false);

  const fetchProjectDetails = async () => {
    if (!id) return;
    setLoading(true);
    setError(null);
    try {
      const fetchedProject = await projectService.getProjectDetails(id);
      if (fetchedProject) {
        setProject(fetchedProject);
        setNewStatus(fetchedProject.status);
        setInternalNotes(fetchedProject.internalNotes || '');
        setAssignedTo(fetchedProject.assignedTo || '');
      } else {
        setError('Project not found.');
      }
    } catch (err) {
      setError('Failed to load project details.');
      console.error('Error fetching project details:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!authLoading && user && id) {
      fetchProjectDetails();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, user, authLoading]);

  const handleUpdateProjectField = async (field: keyof UpdateProjectPayload, value: any) => {
    if (!project) return;
    setLoading(true);
    try {
      const updatedProject = await projectService.updateProject(project.id, { [field]: value });
      setProject(updatedProject);
      alert(`${field.charAt(0).toUpperCase() + field.slice(1)} updated successfully!`);
    } catch (err) {
      setError(`Failed to update ${field}.`);
      console.error(`Error updating ${field}:`, err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async () => {
    if (!newStatus || !project || newStatus === project.status) return;
    await handleUpdateProjectField('status', newStatus);
  };

  const handleSaveInternalNotes = async () => {
    if (!project || internalNotes === (project.internalNotes || '')) return;
    await handleUpdateProjectField('internalNotes', internalNotes);
  };

  const handleAssignTo = async () => {
    if (!assignedTo || !project || assignedTo === project.assignedTo) return;
    await handleUpdateProjectField('assignedTo', assignedTo);
  };

  const handleUploadDeliverables = async () => {
    if (!project || (!deliveryFile && !githubLink && !liveLink)) {
      setError('Please provide at least a file, GitHub link, or live link for delivery.');
      return;
    }
    setUploadingDelivery(true);
    setError(null);
    try {
      let fileUrl: string | undefined;
      if (deliveryFile) {
        // In a real app, this would upload the file to cloud storage (e.g., Uploadthing, Cloudinary)
        // and return a URL. For now, simulate.
        fileUrl = `https://example.com/deliveries/${project.id}/${deliveryFile.name}`;
      }

      const payload: UploadDeliveryPayload = {
        projectId: project.id,
        fileUrl,
        githubUrl: githubLink || undefined,
        liveUrl: liveLink || undefined,
        description: deliveryDescription || undefined,
      };

      await projectService.uploadDeliverables(project.id, payload);
      alert('Deliverables uploaded and project status updated to Completed!');
      // Refresh project details to reflect changes
      fetchProjectDetails();
      // Clear form
      setDeliveryFile(null);
      setGithubLink('');
      setLiveLink('');
      setDeliveryDescription('');
    } catch (err) {
      setError('Failed to upload deliverables.');
      console.error('Error uploading deliverables:', err);
    } finally {
      setUploadingDelivery(false);
    }
  };


  if (authLoading || loading) {
    return (
      <div className="flex justify-center items-center min-h-[calc(100vh-64px)]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!user || user.role !== 'ADMIN') {
    return (
      <div className="p-8 text-center text-red-600 dark:text-red-400">
        <h2 className="text-2xl font-semibold mb-4">Access Denied</h2>
        <p>You must be an administrator to view this page.</p>
        <Button onClick={() => navigate(ROUTES.HOME)} className="mt-6">
          Go to Home
        </Button>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="container mx-auto p-8 text-center text-red-600 dark:text-red-400">
        <h2 className="text-2xl font-semibold mb-4">Error</h2>
        <p>{error || 'Project not found.'}</p>
        <Button onClick={() => navigate(ROUTES.ADMIN_DASHBOARD)} className="mt-6">
          Back to Admin Dashboard
        </Button>
      </div>
    );
  }

  const statusOptions = Object.values(ProjectStatus).map((status) => ({
    value: status,
    label: PROJECT_STATUS_LABELS[status],
  }));

  const assignmentOptions = [
    { value: '', label: 'Select Assignment' },
    { value: 'Human', label: 'Human Developer' },
    { value: 'AI', label: 'AI Assistant' },
  ];

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <div className="mb-6">
        <Button variant="ghost" onClick={() => navigate(-1)} icon={<ArrowLeftIcon className="h-4 w-4" />}>
          Back to Projects
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left/Main Column */}
        <div className="lg:col-span-2 space-y-6">
          <ProjectInfoCard project={project} isAdminView={true} />
          {project.status && <StatusTimeline currentStatus={project.status} />}

          {/* Admin Actions */}
          <Card title="Admin Actions">
            <div className="space-y-6">
              {/* Change Status */}
              <div>
                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">Change Status</h3>
                <div className="flex gap-2">
                  <Select
                    options={statusOptions}
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value as ProjectStatus)}
                    className="flex-grow !mb-0"
                  />
                  <Button
                    onClick={handleUpdateStatus}
                    disabled={!newStatus || newStatus === project.status || loading}
                    loading={loading}
                    variant="primary"
                  >
                    Update
                  </Button>
                </div>
              </div>

              {/* Assign To */}
              <div>
                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">Assign To</h3>
                <div className="flex gap-2">
                  <Select
                    options={assignmentOptions}
                    value={assignedTo}
                    onChange={(e) => setAssignedTo(e.target.value as 'AI' | 'Human')}
                    className="flex-grow !mb-0"
                  />
                  <Button
                    onClick={handleAssignTo}
                    disabled={!assignedTo || assignedTo === project.assignedTo || loading}
                    loading={loading}
                    variant="primary"
                  >
                    Assign
                  </Button>
                </div>
                {project.assignedTo && (
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                    Currently assigned to: <span className="font-medium">{project.assignedTo}</span>
                  </p>
                )}
              </div>

              {/* Internal Notes */}
              <div>
                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">Internal Notes</h3>
                <Textarea
                  value={internalNotes}
                  onChange={(e) => setInternalNotes(e.target.value)}
                  placeholder="Add private notes about the project..."
                  className="!mb-0"
                />
                <Button
                  onClick={handleSaveInternalNotes}
                  disabled={internalNotes === (project.internalNotes || '') || loading}
                  loading={loading}
                  variant="secondary"
                  className="mt-2"
                >
                  Save Notes
                </Button>
              </div>

              {/* Upload Delivery */}
              <div>
                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">Upload Deliverables</h3>
                <div className="space-y-4">
                  <FileUpload
                    label="Project Files (ZIP, etc.)"
                    onFileChange={setDeliveryFile}
                    acceptedFileTypes={['.zip', '.tar.gz', '.rar', 'image/*', '.pdf']}
                    maxSizeMB={50}
                  />
                  <Input
                    label="GitHub Link (Optional)"
                    type="url"
                    value={githubLink}
                    onChange={(e) => setGithubLink(e.target.value)}
                    placeholder="https://github.com/your-project"
                  />
                  <Input
                    label="Live Link (Optional)"
                    type="url"
                    value={liveLink}
                    onChange={(e) => setLiveLink(e.target.value)}
                    placeholder="https://your-project.vercel.app"
                  />
                  <Textarea
                    label="Delivery Description (Optional)"
                    value={deliveryDescription}
                    onChange={(e) => setDeliveryDescription(e.target.value)}
                    placeholder="Provide notes or instructions for the client..."
                  />
                  {error && <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>}
                  <Button
                    onClick={handleUploadDeliverables}
                    loading={uploadingDelivery}
                    disabled={uploadingDelivery || loading || (!deliveryFile && !githubLink && !liveLink)}
                    variant="primary"
                    icon={<CloudArrowUpIcon className="h-5 w-5" />}
                  >
                    Upload & Deliver
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Right Column for Chat */}
        {project.id && <ChatPanel projectId={project.id} />}
      </div>
    </div>
  );
};

export default AdminProjectDetailsPage;