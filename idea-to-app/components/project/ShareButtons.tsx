import React from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { Project } from '../../types';
import { SHARE_URLS } from '../../lib/constants';
import { ShareIcon } from '@heroicons/react/24/outline';
import {
  FaWhatsapp,
  FaXTwitter,
  FaLinkedinIn,
} from 'react-icons/fa6'; // Assuming Font Awesome 6 is available or similar icons

interface ShareButtonsProps {
  project: Project;
}

const ShareButtons: React.FC<ShareButtonsProps> = ({ project }) => {
  const projectTitle = project.title;
  const projectDescription = project.description;
  const projectUrl = project.sharedUrl || `${window.location.origin}/p/${project.id}`; // Fallback if no sharedUrl is set

  const handleShare = (platform: 'whatsapp' | 'x' | 'linkedin') => {
    let url = '';
    switch (platform) {
      case 'whatsapp':
        url = SHARE_URLS.WHATSAPP(`Check out my new project: ${projectTitle}`, projectUrl);
        break;
      case 'x':
        url = SHARE_URLS.X(`Just launched my project "${projectTitle}"! Check it out:`, projectUrl);
        break;
      case 'linkedin':
        url = SHARE_URLS.LINKEDIN(projectTitle, projectDescription, projectUrl);
        break;
      default:
        break;
    }
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  if (!project.sharedUrl) {
    return null; // Don't show share buttons if no shareable link exists
  }

  return (
    <Card title="Share Project" className="mt-6">
      <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">
        Spread the word! Share your completed project with your network.
      </p>
      <div className="flex gap-4 flex-wrap">
        <Button
          onClick={() => handleShare('whatsapp')}
          className="bg-green-500 hover:bg-green-600 text-white"
          icon={<FaWhatsapp className="h-5 w-5" />}
        >
          WhatsApp
        </Button>
        <Button
          onClick={() => handleShare('x')}
          className="bg-gray-900 hover:bg-gray-700 text-white dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
          icon={<FaXTwitter className="h-5 w-5" />}
        >
          X (Twitter)
        </Button>
        <Button
          onClick={() => handleShare('linkedin')}
          className="bg-blue-700 hover:bg-blue-800 text-white"
          icon={<FaLinkedinIn className="h-5 w-5" />}
        >
          LinkedIn
        </Button>
      </div>
    </Card>
  );
};

export default ShareButtons;