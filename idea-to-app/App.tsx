import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { ChatProvider } from './contexts/ChatContext';
import Navbar from './components/ui/Navbar';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import ProjectDetailsPage from './pages/ProjectDetailsPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import AdminProjectDetailsPage from './pages/AdminProjectDetailsPage';
import PublicProjectPage from './pages/PublicProjectPage';
import { ROUTES } from './lib/constants';
import LoadingSpinner from './components/ui/LoadingSpinner';
import { UserRole } from './types';


// PrivateRoute component to protect routes based on authentication
const PrivateRoute: React.FC<{ children: React.ReactNode; adminOnly?: boolean }> = ({ children, adminOnly = false }) => {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[calc(100vh-64px)]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!isAuthenticated) {
    // Redirect unauthenticated users to login, preserving the attempted route in state
    return <Navigate to={ROUTES.LOGIN} state={{ from: window.location.hash.substring(1) }} replace />;
  }

  if (adminOnly && user?.role !== UserRole.Admin) {
    // Redirect non-admin users from admin-only routes
    return <Navigate to={ROUTES.DASHBOARD} replace />;
  }

  return <>{children}</>;
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <HashRouter>
        <AuthProvider>
          <ChatProvider>
            <AppContent />
          </ChatProvider>
        </AuthProvider>
      </HashRouter>
    </ThemeProvider>
  );
};

const AppContent: React.FC = () => {
  // const { theme } = useTheme(); // Use theme if needed for specific class on body, already handled by ThemeProvider
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path={ROUTES.HOME} element={<LandingPage />} />
          <Route path={ROUTES.LOGIN} element={<AuthPage />} />
          <Route path={ROUTES.SIGNUP} element={<AuthPage />} />
          <Route path={ROUTES.FORGOT_PASSWORD} element={<AuthPage />} /> {/* Placeholder */}

          <Route
            path={ROUTES.DASHBOARD}
            element={
              <PrivateRoute>
                <DashboardPage />
              </PrivateRoute>
            }
          />
          <Route
            path={ROUTES.PROJECT_DETAILS}
            element={
              <PrivateRoute>
                <ProjectDetailsPage />
              </PrivateRoute>
            }
          />
          <Route
            path={ROUTES.ADMIN_DASHBOARD}
            element={
              <PrivateRoute adminOnly>
                <AdminDashboardPage />
              </PrivateRoute>
            }
          />
          <Route
            path={ROUTES.ADMIN_PROJECT_DETAILS}
            element={
              <PrivateRoute adminOnly>
                <AdminProjectDetailsPage />
              </PrivateRoute>
            }
          />

          {/* Public project view, no auth required */}
          <Route path={ROUTES.PUBLIC_PROJECT_VIEW} element={<PublicProjectPage />} />

          {/* Fallback for unknown routes */}
          <Route path="*" element={<p className="text-center p-8 text-red-500">404 - Page Not Found</p>} />
        </Routes>
      </main>
    </div>
  );
};

export default App;