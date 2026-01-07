import { ProjectStatus, ProjectType, UserRole } from '../types';

export const API_BASE_URL = (typeof process !== 'undefined' && process.env && process.env.REACT_APP_API_BASE_URL) ? process.env.REACT_APP_API_BASE_URL : 'http://localhost:3000/api';
export const ROUTES = {
  HOME: '/',
  DASHBOARD: '/dashboard',
  MY_REQUESTS: '/dashboard', // My Requests leads to dashboard view
  CONTACT: '/contact',
  LOGIN: '/login',
  SIGNUP: '/signup',
  FORGOT_PASSWORD: '/forgot-password',
  PROJECT_DETAILS: '/project/:id',
  ADMIN_DASHBOARD: '/admin',
  ADMIN_PROJECT_DETAILS: '/admin/project/:id',
  PUBLIC_PROJECT_VIEW: '/p/:id',
  PROFILE_SETTINGS: '/profile',
};

export const PROJECT_TYPE_OPTIONS = [
  { value: ProjectType.Website, label: 'Website' },
  { value: ProjectType.App, label: 'Mobile App' },
  { value: ProjectType.AITool, label: 'AI Tool' },
];

export const PROJECT_STATUS_LABELS: Record<ProjectStatus, string> = {
  [ProjectStatus.Pending]: 'Pending',
  [ProjectStatus.InProgress]: 'In Progress',
  [ProjectStatus.Completed]: 'Completed',
  [ProjectStatus.Canceled]: 'Canceled',
  [ProjectStatus.Draft]: 'Draft',
};

export const PROJECT_STATUS_COLORS: Record<ProjectStatus, string> = {
  [ProjectStatus.Pending]: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-100',
  [ProjectStatus.InProgress]: 'bg-blue-100 text-blue-800 dark:bg-blue-800 dark:text-blue-100',
  [ProjectStatus.Completed]: 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100',
  [ProjectStatus.Canceled]: 'bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-100',
  [ProjectStatus.Draft]: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
};

export const USER_ROLE_LABELS: Record<UserRole, string> = {
  [UserRole.User]: 'User',
  [UserRole.Admin]: 'Admin',
};

export const SOCKET_SERVER_URL = (typeof process !== 'undefined' && process.env && process.env.REACT_APP_SOCKET_SERVER_URL) ? process.env.REACT_APP_SOCKET_SERVER_URL : 'http://localhost:4000'; // Conceptual Socket.IO server URL
export const AI_MODEL_NAME = 'gemini-3-flash-preview'; // Default AI model for code generation
// Safely access process.env.API_KEY, assuming it's available as per guidelines, but preventing browser crash if 'process' is undefined.
export const GEMINI_API_KEY = (typeof process !== 'undefined' && process.env && process.env.API_KEY) ? process.env.API_KEY : '';

// Placeholder for user avatar if not available
export const DEFAULT_AVATAR_URL = 'https://picsum.photos/seed/avatar/100/100';

// Share links
export const SHARE_URLS = {
  WHATSAPP: (text: string, url: string) => `https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`,
  X: (text: string, url: string) => `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
  LINKEDIN: (title: string, summary: string, url: string) => `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}&summary=${encodeURIComponent(summary)}`,
};