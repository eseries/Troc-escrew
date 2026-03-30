import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button, Input } from '../../components/ui';
import { ShieldCheck } from 'lucide-react';
import { authApi } from '../../services/api';
import { useAuthStore } from '../../store';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const setAuth = useAuthStore(state => state.setAuth);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    try {
      const data = await authApi.login({ email, password });
      setAuth(data, data.token);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-8 flex flex-col justify-center min-h-[90vh] bg-white">
      <div className="space-y-4 mb-10 text-center">
        <div className="mx-auto w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6">
          <ShieldCheck size={40} strokeWidth={2.5} />
        </div>
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">troc.ng</h1>
        <p className="text-gray-500 font-medium">Safe & secure escrow for your transactions</p>
      </div>

      <form onSubmit={handleLogin} className="space-y-6">
        {error && <p className="text-red-500 text-sm text-center font-medium">{error}</p>}
        <Input 
          label="Email Address" 
          placeholder="e.g. user@example.com" 
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Input 
          label="Password" 
          placeholder="Enter your password" 
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <Button type="submit" className="w-full" isLoading={isLoading}>
          Login
        </Button>
      </form>

      <p className="mt-8 text-center text-sm text-gray-500">
        Don't have an account? <Link to="/register" className="text-primary font-semibold">Register</Link>
      </p>
    </div>
  );
};

export default LoginPage;
