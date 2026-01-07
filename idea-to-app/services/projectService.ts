import { Project, CreateProjectPayload, UpdateProjectPayload, UploadDeliveryPayload, ProjectStatus, User, ProjectType, Delivery } from '../types'; // Imported ProjectType and Delivery
import { generateUUID } from '../utils/helpers';
import { getCurrentUser } from './authService';
import { MOCK_ADMIN_USER, MOCK_USER } from './mockAuthData'; // Import mock users from authService

// Mock database for projects
const mockProjects: Project[] = [
  {
    id: 'proj-001',
    userId: MOCK_USER.id,
    user: MOCK_USER,
    title: 'E-commerce Website Redesign',
    description: 'A complete overhaul of our existing e-commerce platform. Focus on mobile responsiveness, modern UI, and improved checkout flow. Needs integration with Stripe and Shopify API.',
    type: ProjectType.Website, // Corrected ProjectType usage
    budget: 15000,
    deadline: '2024-09-30T23:59:59Z',
    status: ProjectStatus.InProgress,
    files: [{ id: 'file-001', projectId: 'proj-001', fileName: 'old_site_mockups.pdf', fileUrl: 'https://example.com/files/old_site_mockups.pdf', mimeType: 'application/pdf', size: 2345678, createdAt: '2024-07-01T10:00:00Z' }],
    deliveries: [],
    messages: [],
    activityLogs: [],
    createdAt: '2024-07-01T10:00:00Z',
    updatedAt: '2024-07-15T14:30:00Z',
    internalNotes: 'Initial meeting held, scope confirmed. Design phase 50% complete.',
  },
  {
    id: 'proj-002',
    userId: MOCK_USER.id,
    user: MOCK_USER,
    title: 'Mobile Task Manager App',
    description: 'Cross-platform mobile application (iOS & Android) for managing daily tasks. Features include task creation, due dates, reminders, and category filtering.',
    type: ProjectType.App, // Corrected ProjectType usage
    budget: 8000,
    deadline: '2024-10-31T23:59:59Z',
    status: ProjectStatus.Pending,
    files: [{ id: 'file-002', projectId: 'proj-002', fileName: 'app_wireframes.png', fileUrl: 'https://picsum.photos/seed/wireframe/800/600', mimeType: 'image/png', size: 123456, createdAt: '2024-07-05T11:00:00Z' }],
    deliveries: [],
    messages: [],
    activityLogs: [],
    createdAt: '2024-07-05T11:00:00Z',
    updatedAt: '2024-07-05T11:00:00Z',
    internalNotes: '',
  },
  {
    id: 'proj-003',
    userId: MOCK_ADMIN_USER.id, // Admin also can create projects
    user: MOCK_ADMIN_USER,
    title: 'AI Content Summarizer Tool',
    description: 'A web-based AI tool that takes a long article URL and generates a concise summary. Should use a large language model and handle various content types.',
    type: ProjectType.AITool, // Corrected ProjectType usage
    budget: 20000,
    deadline: '2024-11-30T23:59:59Z',
    status: ProjectStatus.Completed,
    files: [],
    deliveries: [{
      id: 'del-001',
      projectId: 'proj-003',
      fileUrl: 'https://example.com/deliveries/ai_summarizer.zip',
      githubUrl: 'https://github.com/example/ai-summarizer',
      liveUrl: 'https://ai-summarizer.vercel.app',
      deliveredAt: '2024-11-20T10:00:00Z',
      description: 'Initial deployment, review and provide feedback.',
    }],
    messages: [],
    activityLogs: [],
    createdAt: '2024-07-10T09:00:00Z',
    updatedAt: '2024-11-20T10:00:00Z',
    sharedUrl: `http://localhost:5173/#/p/proj-003`,
    internalNotes: 'Deployed to Vercel. Need to add user authentication in next iteration.',
  },
  {
    id: 'proj-004',
    userId: MOCK_USER.id,
    user: MOCK_USER,
    title: 'Personal Portfolio Website',
    description: 'A simple, elegant portfolio website to showcase my design projects and contact information. Minimalistic design, fast loading, and responsive.',
    type: ProjectType.Website, // Corrected ProjectType usage
    budget: 1200,
    deadline: '2024-08-15T23:59:59Z',
    status: ProjectStatus.Completed,
    files: [{ id: 'file-003', projectId: 'proj-004', fileName: 'portfolio_designs.zip', fileUrl: 'https://example.com/files/portfolio_designs.zip', mimeType: 'application/zip', size: 543210, createdAt: '2024-07-08T14:00:00Z' }],
    deliveries: [{
      id: 'del-002',
      projectId: 'proj-004',
      fileUrl: 'https://example.com/deliveries/portfolio.zip',
      githubUrl: 'https://github.com/example/my-portfolio',
      liveUrl: 'https://my-portfolio.vercel.app',
      deliveredAt: '2024-08-10T11:00:00Z',
      description: 'Final website delivered, responsive and optimized for speed.',
    }],
    messages: [],
    activityLogs: [],
    createdAt: '2024-07-08T14:00:00Z',
    updatedAt: '2024-08-10T11:00:00Z',
    sharedUrl: `http://localhost:5173/#/p/proj-004`,
    internalNotes: 'Client very happy with the outcome. Consider testimonial request.',
  },
  {
    id: 'proj-005',
    userId: MOCK_USER.id,
    user: MOCK_USER,
    title: 'Internal Tools Dashboard',
    description: 'Build an internal dashboard for sales team to track leads, customer interactions, and generate reports. Requires integration with Salesforce.',
    type: ProjectType.App, // Corrected ProjectType usage
    budget: 10000,
    deadline: '2024-12-31T23:59:59Z',
    status: ProjectStatus.InProgress,
    files: [],
    deliveries: [],
    messages: [],
    activityLogs: [],
    createdAt: '2024-07-12T16:00:00Z',
    updatedAt: '2024-07-20T09:00:00Z',
    internalNotes: 'Backend API integration started.',
  },
];

const findProjectIndex = (projectId: string) => mockProjects.findIndex(p => p.id === projectId);

export const createProject = async (payload: CreateProjectPayload, userId: string): Promise<Project> => {
  console.log('Creating project:', payload, 'for user:', userId);
  return new Promise((resolve) => {
    setTimeout(async () => {
      const currentUser = await getCurrentUser();
      if (!currentUser || currentUser.id !== userId) {
        throw new Error('Unauthorized project creation');
      }

      const newProject: Project = {
        id: generateUUID(),
        userId: currentUser.id,
        user: currentUser,
        title: payload.title,
        description: payload.description,
        type: payload.type,
        budget: payload.budget,
        deadline: payload.deadline,
        status: payload.status || ProjectStatus.Pending,
        // Ensure createdAt is added to each ProjectFile
        files: payload.files ? payload.files.map(f => ({ ...f, projectId: generateUUID(), id: generateUUID(), createdAt: new Date().toISOString() })) : [],
        deliveries: [],
        messages: [],
        activityLogs: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      mockProjects.push(newProject);
      console.log('Project created:', newProject);
      resolve(newProject);
    }, 1000);
  });
};

export const getProjects = async (userId?: string, isAdmin?: boolean): Promise<Project[]> => {
  console.log('Fetching projects for userId:', userId, 'isAdmin:', isAdmin);
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (isAdmin) {
        resolve(mockProjects);
      } else if (userId) {
        resolve(mockProjects.filter(p => p.userId === userId));
      } else {
        reject(new Error('Unauthorized: Must provide userId or be admin to fetch projects.'));
      }
    }, 800);
  });
};

export const getProjectDetails = async (projectId: string): Promise<Project | null> => {
  console.log('Fetching project details for:', projectId);
  return new Promise((resolve) => {
    setTimeout(() => {
      const project = mockProjects.find(p => p.id === projectId);
      resolve(project || null);
    }, 500);
  });
};

export const updateProject = async (projectId: string, payload: UpdateProjectPayload): Promise<Project> => {
  console.log('Updating project:', projectId, 'with payload:', payload);
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const index = findProjectIndex(projectId);
      if (index === -1) {
        reject(new Error('Project not found'));
        return;
      }
      mockProjects[index] = {
        ...mockProjects[index],
        ...payload,
        updatedAt: new Date().toISOString(),
      };
      console.log('Project updated:', mockProjects[index]);
      resolve(mockProjects[index]);
    }, 1000);
  });
};

export const updateProjectStatus = async (projectId: string, status: ProjectStatus): Promise<Project> => {
  console.log('Updating project status:', projectId, 'to:', status);
  return updateProject(projectId, { status });
};

export const uploadDeliverables = async (projectId: string, payload: UploadDeliveryPayload): Promise<Delivery> => {
  console.log('Uploading deliverables for project:', projectId, 'payload:', payload);
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const index = findProjectIndex(projectId);
      if (index === -1) {
        reject(new Error('Project not found'));
        return;
      }
      const newDelivery: Delivery = {
        id: generateUUID(),
        projectId: projectId,
        ...payload,
        deliveredAt: new Date().toISOString(),
      };
      mockProjects[index].deliveries = [...(mockProjects[index].deliveries || []), newDelivery];
      mockProjects[index].status = ProjectStatus.Completed; // Automatically set to completed
      mockProjects[index].updatedAt = new Date().toISOString();
      console.log('Deliverables uploaded and status updated:', newDelivery);
      resolve(newDelivery);
    }, 1500);
  });
};

export const updateInternalNotes = async (projectId: string, notes: string): Promise<Project> => {
  console.log('Updating internal notes for project:', projectId);
  return updateProject(projectId, { internalNotes: notes });
};

export const assignProject = async (projectId: string, assignedTo: 'AI' | 'Human'): Promise<Project> => {
  console.log('Assigning project:', projectId, 'to:', assignedTo);
  return updateProject(projectId, { assignedTo });
};