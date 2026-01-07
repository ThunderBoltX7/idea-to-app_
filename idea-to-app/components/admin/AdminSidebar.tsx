import React from 'react';
import { NavLink } from 'react-router-dom';
import { ROUTES } from '../../lib/constants';
import { Squares2X2Icon, FolderIcon, UsersIcon, ChartBarIcon } from '@heroicons/react/24/outline'; // Changed LayoutDashboardIcon to Squares2X2Icon

interface AdminSidebarProps {
  onLinkClick?: () => void; // Optional handler for mobile menu closing
}

const AdminSidebar: React.FC<AdminSidebarProps> = ({ onLinkClick }) => {
  const adminNavigation = [
    { name: 'Dashboard', href: ROUTES.ADMIN_DASHBOARD, icon: <Squares2X2Icon className="h-5 w-5" /> }, // Updated icon
    { name: 'Projects', href: ROUTES.ADMIN_DASHBOARD + '?tab=projects', icon: <FolderIcon className="h-5 w-5" /> }, // Use query param for sub-tabs
    { name: 'Users', href: ROUTES.ADMIN_DASHBOARD + '?tab=users', icon: <UsersIcon className="h-5 w-5" /> },
    { name: 'Analytics', href: ROUTES.ADMIN_DASHBOARD + '?tab=analytics', icon: <ChartBarIcon className="h-5 w-5" /> },
  ];

  return (
    <div className="bg-white dark:bg-gray-800 shadow-md p-4 rounded-lg h-full">
      <nav className="space-y-2">
        {adminNavigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            onClick={onLinkClick}
            className={({ isActive }) =>
              `flex items-center px-4 py-2 rounded-md text-sm font-medium
              ${isActive
                ? 'bg-indigo-100 dark:bg-indigo-700 text-indigo-700 dark:text-indigo-100'
                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
              }
              transition-colors duration-200`
            }
          >
            {item.icon}
            <span className="ml-3">{item.name}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default AdminSidebar;