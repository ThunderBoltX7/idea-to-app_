import { User, UserRole } from '../types';

export const MOCK_ADMIN_USER: User = {
  id: 'admin-123',
  email: 'admin@example.com',
  name: 'Admin User',
  avatarUrl: 'https://picsum.photos/seed/admin/100/100',
  role: UserRole.Admin,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

export const MOCK_USER: User = {
  id: 'user-456',
  email: 'user@example.com',
  name: 'Regular User',
  avatarUrl: 'https://picsum.photos/seed/user/100/100',
  role: UserRole.User,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};
