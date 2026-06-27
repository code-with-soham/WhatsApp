import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuthStore } from '../stores/authStore';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  const navigate = useNavigate();
  const setUser = useAuthStore((state) => state.setUser);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { data } = await axios.post('/api/v1/auth/login', { email, password });
      if (data.success) {
        setUser(data.user);
        navigate('/');
      }
    } catch (err: any) {
      if (err.response?.data?.errors && err.response.data.errors.length > 0) {
        setError(err.response.data.errors.map((e: any) => e.message).join(', '));
      } else {
        setError(err.response?.data?.message || 'An error occurred');
      }
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-background">
      <div className="w-full max-w-md p-8 space-y-6 bg-card rounded shadow-md border border-border">
        <h2 className="text-2xl font-bold text-center text-foreground">Login</h2>
        {error && <p className="text-destructive text-sm text-center">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground">Email</label>
            <input 
              type="email" 
              autoComplete="email"
              className="w-full px-3 py-2 border border-input rounded bg-background text-foreground"
              value={email} onChange={(e) => setEmail(e.target.value)} required 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground">Password</label>
            <input 
              type="password" 
              autoComplete="current-password"
              className="w-full px-3 py-2 border border-input rounded bg-background text-foreground"
              value={password} onChange={(e) => setPassword(e.target.value)} required 
            />
          </div>
          <button type="submit" className="w-full py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90">
            Login
          </button>
        </form>
        <p className="text-sm text-center text-muted-foreground">
          Don't have an account? <Link to="/register" className="text-primary hover:underline">Register here</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
