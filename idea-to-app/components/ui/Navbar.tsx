import React, { useState, Fragment } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, Transition } from '@headlessui/react';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { ROUTES, DEFAULT_AVATAR_URL, USER_ROLE_LABELS } from '../../lib/constants';
import Button from './Button';
import { SunIcon, MoonIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { UserCircleIcon, Cog6ToothIcon, ArrowRightEndOnRectangleIcon } from '@heroicons/react/24/solid';

const Navbar: React.FC = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigationLinks = [
    { name: 'Dashboard', href: ROUTES.DASHBOARD, current: true, show: isAuthenticated },
    { name: 'My Requests', href: ROUTES.MY_REQUESTS, current: false, show: isAuthenticated },
    { name: 'Contact', href: ROUTES.CONTACT, current: false, show: true },
    ...(user?.role === 'ADMIN' ? [{ name: 'Admin Panel', href: ROUTES.ADMIN_DASHBOARD, current: false, show: true }] : []),
  ];

  const handleLogout = () => {
    logout();
    navigate(ROUTES.HOME);
  };

  const MobileNavButton: React.FC<{ children: React.ReactNode; onClick: () => void }> = ({ children, onClick }) => (
    <button
      onClick={onClick}
      className="block w-full text-left px-4 py-2 text-base font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
    >
      {children}
    </button>
  );

  return (
    <nav className="bg-white dark:bg-gray-800 shadow-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to={ROUTES.HOME} className="flex-shrink-0 flex items-center">
              <img className="h-8 w-auto" src="/logo.svg" alt="Idea to App Logo" />
              <span className="ml-2 text-xl font-bold text-gray-900 dark:text-white">Idea to App</span>
            </Link>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navigationLinks.filter(link => link.show).map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className="text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 px-3 py-2 rounded-md text-sm font-medium"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-1"
            >
              {theme === 'dark' ? <SunIcon className="h-5 w-5" /> : <MoonIcon className="h-5 w-5" />}
            </Button>

            {/* User Dropdown / Auth Buttons */}
            {isAuthenticated ? (
              <Menu as="div" className="relative ml-3">
                <div>
                  <Menu.Button className="max-w-xs bg-gray-800 rounded-full flex items-center text-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white">
                    <span className="sr-only">Open user menu</span>
                    <img
                      className="h-8 w-8 rounded-full"
                      src={user?.avatarUrl || DEFAULT_AVATAR_URL}
                      alt="User Avatar"
                    />
                  </Menu.Button>
                </div>
                <Transition
                  as={Fragment}
                  enter="transition ease-out duration-100"
                  enterFrom="transform opacity-0 scale-95"
                  enterTo="transform opacity-100 scale-100"
                  leave="transition ease-in duration-75"
                  leaveFrom="transform opacity-100 scale-100"
                  leaveTo="transform opacity-0 scale-95"
                >
                  <Menu.Items className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg py-1 bg-white dark:bg-gray-700 ring-1 ring-black ring-opacity-5 focus:outline-none z-50">
                    <div className="px-4 py-2 text-sm text-gray-700 dark:text-gray-200 border-b border-gray-200 dark:border-gray-600">
                      <p className="font-medium">{user?.name || user?.email}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{USER_ROLE_LABELS[user?.role || 'USER']}</p>
                    </div>
                    <Menu.Item>
                      {({ active }) => (
                        <Link
                          to={ROUTES.PROFILE_SETTINGS}
                          className={`${
                            active ? 'bg-gray-100 dark:bg-gray-600' : ''
                          } flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-200`}
                        >
                          <Cog6ToothIcon className="h-4 w-4 mr-2" />
                          Profile
                        </Link>
                      )}
                    </Menu.Item>
                    <Menu.Item>
                      {({ active }) => (
                        <button
                          onClick={handleLogout}
                          className={`${
                            active ? 'bg-gray-100 dark:bg-gray-600' : ''
                          } flex items-center w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200`}
                        >
                          <ArrowRightEndOnRectangleIcon className="h-4 w-4 mr-2" />
                          Sign out
                        </button>
                      )}
                    </Menu.Item>
                  </Menu.Items>
                </Transition>
              </Menu>
            ) : (
              <div className="hidden md:flex space-x-2">
                <Button variant="secondary" size="sm" onClick={() => navigate(ROUTES.LOGIN)}>
                  Sign In
                </Button>
                <Button variant="primary" size="sm" onClick={() => navigate(ROUTES.SIGNUP)}>
                  Sign Up
                </Button>
              </div>
            )}

            {/* Mobile menu button */}
            <div className="-mr-2 flex md:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Open main menu"
              >
                {mobileMenuOpen ? (
                  <XMarkIcon className="block h-6 w-6" aria-hidden="true" />
                ) : (
                  <Bars3Icon className="block h-6 w-6" aria-hidden="true" />
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu panel */}
      <Transition
        show={mobileMenuOpen}
        enter="transition ease-out duration-200 transform"
        enterFrom="-translate-y-full opacity-0"
        enterTo="translate-y-0 opacity-100"
        leave="transition ease-in duration-150 transform"
        leaveFrom="translate-y-0 opacity-100"
        leaveTo="-translate-y-full opacity-0"
        className="md:hidden bg-white dark:bg-gray-800 shadow-lg absolute w-full z-30"
      >
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          {navigationLinks.filter(link => link.show).map((item) => (
            <Link
              key={item.name}
              to={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 block px-3 py-2 rounded-md text-base font-medium"
            >
              {item.name}
            </Link>
          ))}
          {isAuthenticated ? (
            <>
              <MobileNavButton onClick={() => { navigate(ROUTES.PROFILE_SETTINGS); setMobileMenuOpen(false); }}>
                Profile
              </MobileNavButton>
              <MobileNavButton onClick={() => { handleLogout(); setMobileMenuOpen(false); }}>
                Sign out
              </MobileNavButton>
            </>
          ) : (
            <>
              <MobileNavButton onClick={() => { navigate(ROUTES.LOGIN); setMobileMenuOpen(false); }}>
                Sign In
              </MobileNavButton>
              <MobileNavButton onClick={() => { navigate(ROUTES.SIGNUP); setMobileMenuOpen(false); }}>
                Sign Up
              </MobileNavButton>
            </>
          )}
        </div>
      </Transition>
    </nav>
  );
};

export default Navbar;