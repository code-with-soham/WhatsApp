import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/Login';
import { useAuthStore } from './stores/authStore';

function App() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return (
    <Router>
      <div className="min-h-screen bg-background text-foreground">
        <Routes>
          <Route path="/" element={
            isAuthenticated ? (
              <div className="flex flex-col h-screen items-center justify-center space-y-4">
                <h1 className="text-4xl font-bold text-primary">Real-Time Messaging Platform</h1>
                <p className="text-xl">Welcome back to your dashboard!</p>
              </div>
            ) : (
              <Navigate to="/login" replace />
            )
          } />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
