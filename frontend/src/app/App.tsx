import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from '../features/auth/store/auth.store';
import LoginPage from '../pages/auth/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage';
import { useNetworkSync } from '../shared/hooks/useNetworkSync';
import HomePage from '../pages/home/HomePage';
import DevDashboardPage from '../pages/dev/DevDashboardPage';
import { CommandPalette } from '../widgets/CommandPalette';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

const App = () => {
  useNetworkSync();

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <CommandPalette />
              <HomePage />
            </ProtectedRoute>
          }
        />
        
        {/* Developer Mode Dashboard */}
        <Route
          path="/dev"
          element={
            <ProtectedRoute>
              <DevDashboardPage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
};

export default App;
