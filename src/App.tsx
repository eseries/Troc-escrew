import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Navbar } from './components/layout/Navbar';
import { Toaster } from 'react-hot-toast';

// Lazy load pages
const LandingPage = React.lazy(() => import('./pages/landing/LandingPage'));
const LoginPage = React.lazy(() => import('./pages/auth/LoginPage'));
const RegisterPage = React.lazy(() => import('./pages/auth/RegisterPage'));
const OtpPage = React.lazy(() => import('./pages/auth/OtpPage'));
const VerifyPage = React.lazy(() => import('./pages/verify/VerifyPage'));
const DashboardPage = React.lazy(() => import('./pages/dashboard/DashboardPage'));
const EscrowsPage = React.lazy(() => import('./pages/escrows/EscrowsPage'));
const CreateEscrowPage = React.lazy(() => import('./pages/escrow/CreateEscrowPage'));
const EscrowDetailsPage = React.lazy(() => import('./pages/escrow/EscrowDetailsPage'));
const AnalyticsPage = React.lazy(() => import('./pages/analytics/AnalyticsPage'));
const ChatPage = React.lazy(() => import('./pages/chat/ChatPage'));
const DisputePage = React.lazy(() => import('./pages/dispute/DisputePage'));
const ProfilePage = React.lazy(() => import('./pages/profile/ProfilePage'));

const queryClient = new QueryClient();

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // For demo purposes, we can bypass strict check or just check if user exists
  return <>{children}</>;
};

const AppContent: React.FC = () => {
  const location = useLocation();
  const hideNavbarPaths = ['/login', '/register', '/otp', '/', '/landing'];
  const showNavbar = !hideNavbarPaths.includes(location.pathname);

  return (
    <div className="min-h-screen max-w-md mx-auto bg-white relative shadow-2xl overflow-x-hidden flex flex-col">
      <div className="flex-1 pb-24">
        <React.Suspense fallback={
          <div className="flex flex-col items-center justify-center h-screen space-y-4">
            <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
            <p className="text-sm font-bold text-primary animate-pulse tracking-widest uppercase">troc.ng</p>
          </div>
        }>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/landing" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/otp" element={<OtpPage />} />
            <Route path="/verify" element={<ProtectedRoute><VerifyPage /></ProtectedRoute>} />
            <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
            <Route path="/escrows" element={<ProtectedRoute><EscrowsPage /></ProtectedRoute>} />
            <Route path="/escrow/new" element={<ProtectedRoute><CreateEscrowPage /></ProtectedRoute>} />
            <Route path="/escrow/:id" element={<ProtectedRoute><EscrowDetailsPage /></ProtectedRoute>} />
            <Route path="/analytics" element={<ProtectedRoute><AnalyticsPage /></ProtectedRoute>} />
            <Route path="/chat/:id" element={<ProtectedRoute><ChatPage /></ProtectedRoute>} />
            <Route path="/dispute/:id" element={<ProtectedRoute><DisputePage /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </React.Suspense>
      </div>
      {showNavbar && <Navbar />}
      <Toaster position="top-center" reverseOrder={false} />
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
