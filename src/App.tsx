import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useAuthStore } from './store';
import { Navbar } from './components/layout/Navbar';

// Lazy load pages
const LoginPage = React.lazy(() => import('./pages/auth/LoginPage'));
const OtpPage = React.lazy(() => import('./pages/auth/OtpPage'));
const DashboardPage = React.lazy(() => import('./pages/dashboard/DashboardPage'));
const CreateEscrowPage = React.lazy(() => import('./pages/escrow/CreateEscrowPage'));
const EscrowDetailsPage = React.lazy(() => import('./pages/escrow/EscrowDetailsPage'));
const ChatPage = React.lazy(() => import('./pages/chat/ChatPage'));
const DisputePage = React.lazy(() => import('./pages/dispute/DisputePage'));
const ProfilePage = React.lazy(() => import('./pages/profile/ProfilePage'));

const queryClient = new QueryClient();

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const token = useAuthStore(state => state.token);
  if (!token) return <Navigate to="/login" replace />;
  return <>{children}</>;
};

const AppContent: React.FC = () => {
  const location = useLocation();
  const showNavbar = !['/login', '/otp'].includes(location.pathname);

  return (
    <div className="min-h-screen pb-24 max-w-md mx-auto bg-gray-50 relative shadow-xl overflow-x-hidden">
      <React.Suspense fallback={<div className="flex items-center justify-center h-screen">Loading...</div>}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/otp" element={<OtpPage />} />
          <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
          <Route path="/escrow/new" element={<ProtectedRoute><CreateEscrowPage /></ProtectedRoute>} />
          <Route path="/escrow/:id" element={<ProtectedRoute><EscrowDetailsPage /></ProtectedRoute>} />
          <Route path="/chat/:id" element={<ProtectedRoute><ChatPage /></ProtectedRoute>} />
          <Route path="/dispute/:id" element={<ProtectedRoute><DisputePage /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </React.Suspense>
      {showNavbar && <Navbar />}
    </div>
  );
};

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
