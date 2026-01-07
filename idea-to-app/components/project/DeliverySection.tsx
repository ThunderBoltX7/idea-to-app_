import React, { useState } from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Modal from '../ui/Modal';
import { Delivery, Project } from '../../types';
import {
  ArrowDownTrayIcon,
  GlobeAltIcon,
  CodeBracketIcon,
  ShareIcon,
  CheckIcon,
} from '@heroicons/react/24/outline';
import { ROUTES } from '../../lib/constants';
import * as projectService from '../../services/projectService';

interface DeliverySectionProps {
  project: Project;
  onProjectUpdated: (updatedProject: Project) => void;
}

const DeliverySection: React.FC<DeliverySectionProps> = ({ project, onProjectUpdated }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [shareLink, setShareLink] = useState('');
  const [copySuccess, setCopySuccess] = useState(false);
  const delivery: Delivery | undefined = project.deliveries?.[0]; // Assuming one delivery for simplicity

  const handleGenerateShareLink = async () => {
    // In a real application, this would involve creating a unique shareable URL
    // and storing it in the project record in the database.
    // For now, we'll construct a client-side link.
    const newShareLink = `${window.location.origin}${ROUTES.PUBLIC_PROJECT_VIEW.replace(':id', project.id)}`;
    setShareLink(newShareLink);
    setIsModalOpen(true);
    setCopySuccess(false);

    // Update the project with the generated shareable link in the backend
    try {
      const updatedProject = await projectService.updateProject(project.id, { sharedUrl: newShareLink });
      onProjectUpdated(updatedProject);
    } catch (error) {
      console.error('Failed to update project with share link:', error);
      // Optionally handle error for user
    }
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(shareLink);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000); // Reset success message after 2 seconds
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <Card title="Project Delivery" className="mt-6">
      {delivery ? (
        <div className="space-y-4">
          {delivery.fileUrl && (
            <a
              href={delivery.fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-md hover:bg-gray-100 dark:hover:bg-gray-600 transition duration-200"
            >
              <span className="flex items-center text-gray-800 dark:text-gray-200 font-medium">
                <ArrowDownTrayIcon className="h-5 w-5 mr-3 text-indigo-500" />
                Download Project ZIP
              </span>
              <span className="text-sm text-indigo-600 dark:text-indigo-400">Download</span>
            </a>
          )}
          {delivery.githubUrl && (
            <a
              href={delivery.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-md hover:bg-gray-100 dark:hover:bg-gray-600 transition duration-200"
            >
              <span className="flex items-center text-gray-800 dark:text-gray-200 font-medium">
                <CodeBracketIcon className="h-5 w-5 mr-3 text-indigo-500" />
                View GitHub Repository
              </span>
              <span className="text-sm text-indigo-600 dark:text-indigo-400">View</span>
            </a>
          )}
          {delivery.liveUrl && (
            <a
              href={delivery.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-md hover:bg-gray-100 dark:hover:bg-gray-600 transition duration-200"
            >
              <span className="flex items-center text-gray-800 dark:text-gray-200 font-medium">
                <GlobeAltIcon className="h-5 w-5 mr-3 text-indigo-500" />
                View Live Application
              </span>
              <span className="text-sm text-indigo-600 dark:text-indigo-400">View</span>
            </a>
          )}
          {delivery.description && (
            <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-md text-sm text-gray-700 dark:text-gray-300">
              <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Delivery Notes:</h4>
              <p>{delivery.description}</p>
            </div>
          )}

          <Button
            variant="secondary"
            className="w-full mt-4"
            onClick={handleGenerateShareLink}
            icon={<ShareIcon className="h-5 w-5" />}
          >
            Generate Share Link
          </Button>
        </div>
      ) : (
        <p className="text-gray-600 dark:text-gray-400 text-center py-4">
          No deliverables available yet.
        </p>
      )}

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Share Project">
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Copy this link to share your project publicly:
        </p>
        <Input
          type="text"
          value={shareLink}
          readOnly
          className="w-full bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-600"
          onClick={(e) => (e.target as HTMLInputElement).select()}
        />
        <Button
          variant="primary"
          className="mt-4 w-full"
          onClick={copyToClipboard}
          icon={copySuccess ? <CheckIcon className="h-5 w-5" /> : <ShareIcon className="h-5 w-5" />}
        >
          {copySuccess ? 'Copied!' : 'Copy Link'}
        </Button>
      </Modal>
    </Card>
  );
};

export default DeliverySection;