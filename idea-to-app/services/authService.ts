import { User, UserRole } from '../types';
import { generateUUID } from '../utils/helpers';

// In a real application, this would involve API calls to your backend (e.g., /api/auth/login)
// and handling JWT tokens. For this demo, we'll simulate it.

const MOCK_ADMIN_USER: User = {
  id: 'admin-123',
  email: 'admin@example.com',
  name: 'Admin User',
  avatarUrl: 'https://picsum.photos/seed/admin/100/100',
  role: UserRole.Admin,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

const MOCK_USER: User = {
  id: 'user-456',
  email: 'user@example.com',
  name: 'Regular User',
  avatarUrl: 'https://picsum.photos/seed/user/100/100',
  role: UserRole.User,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

interface LoginResponse {
  user: User;
  token: string; // Placeholder for JWT
}

interface SignupResponse {
  user: User;
  token: string;
}

export const login = async (email: string, password: string): Promise<User> => {
  console.log('Attempting login for:', email);
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (email === 'admin@example.com' && password === 'password') {
        resolve(MOCK_ADMIN_USER);
      } else if (email === 'user@example.com' && password === 'password') {
        resolve(MOCK_USER);
      } else {
        reject(new Error('Invalid credentials'));
      }
    }, 1000); // Simulate API call delay
  });
};

export const signup = async (email: string, password: string, name: string): Promise<User> => {
  console.log('Attempting signup for:', email, name);
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // In a real app, you'd check if email exists and create a new user in the DB
      if (email === 'admin@example.com' || email === 'user@example.com') {
        reject(new Error('Email already registered.'));
      } else {
        const newUser: User = {
          id: generateUUID(),
          email,
          name,
          avatarUrl: `https://picsum.photos/seed/${name.replace(/\s+/g, '')}/100/100`,
          role: UserRole.User,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        resolve(newUser);
      }
    }, 1000); // Simulate API call delay
  });
};

export const logout = () => {
  console.log('User logged out.');
  // In a real app, invalidate JWT token on backend if session-based
  // or simply clear client-side token.
  localStorage.removeItem('currentUser');
};

export const getCurrentUser = async (): Promise<User | null> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const storedUserJson = localStorage.getItem('currentUser');
      if (storedUserJson) {
        resolve(JSON.parse(storedUserJson));
      } else {
        resolve(null);
      }
    }, 100); // Small delay to simulate async fetch
  });
};
