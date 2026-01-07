import React, { useState, useEffect } from 'react';
import AdminSidebar from '../components/admin/AdminSidebar';
import Card from '../components/ui/Card';
import { useAuth } from '../contexts/AuthContext';
import { UserRole, Project, ProjectStatus } from '../types';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ROUTES } from '../lib/constants';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import ProjectsTable from '../components/admin/ProjectsTable';
import * as projectService from '../services/projectService';
import { ChartBarIcon, FolderIcon, UsersIcon } from '@heroicons/react/24/outline';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const AdminDashboardPage: React.FC = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'dashboard';

  const [projects, setProjects] = useState<Project[]>([]);
  const [loadingProjects, setLoadingProjects] = useState(true);
  const [projectsError, setProjectsError] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && (!user || user.role !== UserRole.Admin)) {
      navigate(ROUTES.HOME, { replace: true });
    }
  }, [user, authLoading, navigate]);

  const fetchAllProjects = async () => {
    setLoadingProjects(true);
    setProjectsError(null);
    try {
      // In a real app, this would be an admin-specific API call
      const allProjects = await projectService.getProjects(undefined, true);
      setProjects(allProjects);
    } catch (err) {
      setProjectsError('Failed to load all projects.');
      console.error('Error fetching all projects:', err);
    } finally {
      setLoadingProjects(false);
    }
  };

  useEffect(() => {
    if (user?.role === UserRole.Admin && activeTab === 'projects') {
      fetchAllProjects();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, activeTab]);

  const projectStatusData = Object.values(ProjectStatus).map(status => ({
    name: status,
    count: projects.filter(p => p.status === status).length,
  }));

  if (authLoading || !user || user.role !== UserRole.Admin) {
    return (
      <div className="flex justify-center items-center min-h-[calc(100vh-64px)]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  // --- Admin Dashboard Tab ---
  const AdminOverviewDashboard: React.FC = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <Card title="Total Projects" className="bg-indigo-50 dark:bg-indigo-900/20">
        <div className="flex items-center">
          <FolderIcon className="h-8 w-8 text-indigo-600 dark:text-indigo-400 mr-4" />
          <span className="text-4xl font-bold text-gray-900 dark:text-white">{projects.length}</span>
        </div>
      </Card>
      <Card title="Total Users (Mock)" className="bg-green-50 dark:bg-green-900/20">
        <div className="flex items-center">
          <UsersIcon className="h-8 w-8 text-green-600 dark:text-green-400 mr-4" />
          <span className="text-4xl font-bold text-gray-900 dark:text-white">50+</span>
        </div>
      </Card>
      <Card title="Pending Requests" className="bg-yellow-50 dark:bg-yellow-900/20">
        <div className="flex items-center">
          <ChartBarIcon className="h-8 w-8 text-yellow-600 dark:text-yellow-400 mr-4" />
          <span className="text-4xl font-bold text-gray-900 dark:text-white">{projects.filter(p => p.status === ProjectStatus.Pending).length}</span>
        </div>
      </Card>
      <Card title="Project Status Breakdown" className="lg:col-span-full">
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={projectStatusData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-gray-600" />
              <XAxis dataKey="name" className="text-xs text-gray-600 dark:text-gray-300" />
              <YAxis allowDecimals={false} className="text-xs text-gray-600 dark:text-gray-300" />
              <Tooltip
                contentStyle={{ backgroundColor: 'rgb(249 250 251)', borderColor: 'rgb(229 231 235)', borderRadius: '0.375rem', fontSize: '0.875rem' }}
                itemStyle={{ color: 'rgb(17 24 39)' }}
                wrapperStyle={{ color: 'rgb(17 24 39)' }}
                cursor={{ fill: 'rgba(0,0,0,0.1)' }}
              />
              <Bar dataKey="count" fill="#6366f1" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );

  // --- Admin Projects Tab ---
  const AdminProjectsTab: React.FC = () => (
    <ProjectsTable projects={projects} loading={loadingProjects} error={projectsError} currentUserRole={user.role} />
  );

  // --- Admin Users Tab ---
  const AdminUsersTab: React.FC = () => (
    <Card title="Manage Users">
      <p className="text-gray-600 dark:text-gray-300">
        User management features will be implemented here. For now, this is a placeholder.
      </p>
      {/* Example mock data or simple list */}
      <ul className="mt-4 space-y-2">
        <li className="flex justify-between items-center py-2 px-3 bg-gray-50 dark:bg-gray-700 rounded-md">
          <span className="font-medium text-gray-800 dark:text-gray-200">admin@example.com (Admin)</span>
          <span className="text-sm text-gray-500 dark:text-gray-400">Joined: 2023-01-01</span>
        </li>
        <li className="flex justify-between items-center py-2 px-3 bg-gray-50 dark:bg-gray-700 rounded-md">
          <span className="font-medium text-gray-800 dark:text-gray-200">user@example.com (User)</span>
          <span className="text-sm text-gray-500 dark:text-gray-400">Joined: 2023-02-15</span>
        </li>
      </ul>
    </Card>
  );

  // --- Admin Analytics Tab ---
  const AdminAnalyticsTab: React.FC = () => (
    <Card title="Analytics Overview">
      <p className="text-gray-600 dark:text-gray-300">
        Detailed analytics and reporting tools will be available here. This section is under development.
      </p>
      <div className="h-80 mt-6 w-full flex items-center justify-center bg-gray-50 dark:bg-gray-700 rounded-md">
        <p className="text-gray-400 dark:text-gray-500 text-lg italic">More charts coming soon!</p>
      </div>
    </Card>
  );


  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8 flex flex-col lg:flex-row gap-6">
      <div className="lg:w-1/4">
        <AdminSidebar />
      </div>
      <div className="lg:w-3/4">
        {activeTab === 'dashboard' && <AdminOverviewDashboard />}
        {activeTab === 'projects' && <AdminProjectsTab />}
        {activeTab === 'users' && <AdminUsersTab />}
        {activeTab === 'analytics' && <AdminAnalyticsTab />}
      </div>
    </div>
  );
};

export default AdminDashboardPage;