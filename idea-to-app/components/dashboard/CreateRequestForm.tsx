import React, { useState, FormEvent } from 'react';
import Input from '../ui/Input';
import Textarea from '../ui/Textarea';
import Select from '../ui/Select';
import FileUpload from '../ui/FileUpload';
import Button from '../ui/Button';
import Card from '../ui/Card';
import { CreateProjectPayload, ProjectFile, ProjectType, ProjectStatus, GenerateAIProjectResponse } from '../../types';
import { PROJECT_TYPE_OPTIONS } from '../../lib/constants';
import { useAuth } from '../../contexts/AuthContext';
import * as projectService from '../../services/projectService';
import * as geminiService from '../../services/geminiService';
import { downloadZipFromBase64 } from '../../utils/helpers';
import { SparklesIcon, DocumentArrowDownIcon } from '@heroicons/react/24/outline';

interface CreateRequestFormProps {
  onProjectCreated: (project: CreateProjectPayload) => void;
}

const CreateRequestForm: React.FC<CreateRequestFormProps> = ({ onProjectCreated }) => {
  const { user } = useAuth();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [projectType, setProjectType] = useState<ProjectType>(ProjectType.Website);
  const [budget, setBudget] = useState<number | undefined>(undefined);
  const [deadline, setDeadline] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [aiGeneratedProject, setAiGeneratedProject] = useState<GenerateAIProjectResponse | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) {
      setError('You must be logged in to create a project.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      let uploadedFile: ProjectFile | undefined;
      if (selectedFile) {
        // In a real app, this would upload the file to a cloud storage and get a URL
        // For now, we'll mock a file URL and metadata
        uploadedFile = {
          id: 'file-' + Date.now(),
          projectId: '', // Will be updated by backend
          fileName: selectedFile.name,
          fileUrl: `https://example.com/uploads/${selectedFile.name}`,
          mimeType: selectedFile.type,
          size: selectedFile.size,
          createdAt: new Date().toISOString(),
        };
      }

      const newProject: CreateProjectPayload = {
        title,
        description,
        type: projectType,
        budget: budget || undefined,
        deadline: deadline || undefined,
        files: uploadedFile ? [uploadedFile] : [],
        status: ProjectStatus.Pending,
      };

      await projectService.createProject(newProject, user.id);
      onProjectCreated(newProject);
      // Clear form
      setTitle('');
      setDescription('');
      setProjectType(ProjectType.Website);
      setBudget(undefined);
      setDeadline('');
      setSelectedFile(null);
      setAiGeneratedProject(null);
      alert('Project request submitted successfully!');
    } catch (err) {
      setError('Failed to submit project request. Please try again.');
      console.error('Project submission error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateWithAI = async () => {
    if (!user) {
      setError('You must be logged in to use AI generation.');
      return;
    }
    if (!title || !description || !projectType) {
      setError('Please provide a title, description, and project type for AI generation.');
      return;
    }

    setAiLoading(true);
    setError(null);
    setAiGeneratedProject(null);

    try {
      const aiResponse = await geminiService.generateProjectWithAI({ title, description, type: projectType });
      setAiGeneratedProject(aiResponse);

      // Optionally, create a DRAFT project in the system with AI-generated content
      const aiDraftProject: CreateProjectPayload = {
        title: `AI-Generated: ${title}`,
        description: `**AI Generated Output:**\n\n**Folder Structure:**\n\`\`\`\n${aiResponse.folderStructure}\n\`\`\`\n\n**README:**\n\`\`\`\n${aiResponse.readmeContent}\n\`\`\`\n\n**Basic UI Snippet:**\n\`\`\`html\n${aiResponse.basicUI}\n\`\`\`\n\n--- Original Request ---\nTitle: ${title}\nDescription: ${description}\nType: ${projectType}`,
        type: projectType,
        status: ProjectStatus.Draft,
      };
      await projectService.createProject(aiDraftProject, user.id);
      alert('AI project structure generated! You can download the ZIP.');

    } catch (err) {
      setError('AI generation failed. Please try again or refine your prompt.');
      console.error('AI generation error:', err);
    } finally {
      setAiLoading(false);
    }
  };

  const handleDownloadAIGeneratedZip = () => {
    if (aiGeneratedProject?.zipBase64) {
      downloadZipFromBase64(aiGeneratedProject.zipBase64, `${title.replace(/\s+/g, '-')}-ai-project.zip`);
    }
  };

  return (
    <Card title="Create New Project Request">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Project Title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          placeholder="e.g., E-commerce Website, Task Manager App"
        />
        <Textarea
          label="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          placeholder="Describe your idea in detail. What features should it have? What problem does it solve?"
        />
        <Select
          label="Project Type"
          options={PROJECT_TYPE_OPTIONS}
          value={projectType}
          onChange={(e) => setProjectType(e.target.value as ProjectType)}
        />
        <Input
          label="Budget (Optional)"
          type="number"
          value={budget || ''}
          onChange={(e) => setBudget(parseFloat(e.target.value) || undefined)}
          placeholder="e.g., 5000"
        />
        <Input
          label="Deadline (Optional)"
          type="date"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
        />
        <FileUpload
          label="Upload Files (e.g., wireframes, mockups)"
          onFileChange={setSelectedFile}
          acceptedFileTypes={['image/*', '.pdf', '.zip']}
          maxSizeMB={10}
        />

        {error && <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>}

        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            type="submit"
            variant="primary"
            loading={loading}
            disabled={loading || aiLoading}
            className="flex-1"
          >
            Submit Request
          </Button>
          <Button
            type="button"
            variant="secondary"
            loading={aiLoading}
            disabled={loading || aiLoading || !title || !description}
            onClick={handleGenerateWithAI}
            className="flex-1"
            icon={<SparklesIcon className="h-5 w-5" />}
          >
            Generate with AI
          </Button>
        </div>

        {aiGeneratedProject && (
          <Card title="AI-Generated Project Output" className="mt-6 border border-indigo-200 dark:border-indigo-700">
            <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
              The AI has generated a basic structure for your project. You can download the ZIP to get started!
            </p>
            <div className="space-y-4 mb-4">
              <div>
                <h4 className="font-semibold mb-1 text-gray-800 dark:text-gray-200">Folder Structure:</h4>
                <pre className="bg-gray-100 dark:bg-gray-900 p-3 rounded-md text-sm overflow-x-auto text-gray-700 dark:text-gray-300">
                  {aiGeneratedProject.folderStructure}
                </pre>
              </div>
              <div>
                <h4 className="font-semibold mb-1 text-gray-800 dark:text-gray-200">README.md Content:</h4>
                <pre className="bg-gray-100 dark:bg-gray-900 p-3 rounded-md text-sm overflow-x-auto text-gray-700 dark:text-gray-300">
                  {aiGeneratedProject.readmeContent}
                </pre>
              </div>
              <div>
                <h4 className="font-semibold mb-1 text-gray-800 dark:text-gray-200">Basic UI (HTML/CSS):</h4>
                <pre className="bg-gray-100 dark:bg-gray-900 p-3 rounded-md text-sm overflow-x-auto text-gray-700 dark:text-gray-300">
                  {aiGeneratedProject.basicUI}
                </pre>
              </div>
            </div>
            <Button
              variant="primary"
              onClick={handleDownloadAIGeneratedZip}
              icon={<DocumentArrowDownIcon className="h-5 w-5" />}
            >
              Download AI Project (ZIP)
            </Button>
          </Card>
        )}
      </form>
    </Card>
  );
};

export default CreateRequestForm;