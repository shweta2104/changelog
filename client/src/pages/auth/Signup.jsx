import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import { Sparkles, ArrowRight, Mail, Lock, User, Shield } from 'lucide-react';

export default function Signup() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'user',
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { signup, googleAuth } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRouteRedirect = (role) => {
    navigate(role === 'admin' ? '/admin/dashboard' : '/');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const user = await signup(formData);
      if (user && user.role) {
        handleRouteRedirect(user.role);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please check details.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const user = await googleAuth(credentialResponse.credential, formData.role);
      if (user && user.role) {
        handleRouteRedirect(user.role);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Google Sign-Up failed.');
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 flex flex-col justify-center items-center px-4 py-12 selection:bg-zinc-200">
      {/* Brand Header */}
      <div className="flex items-center gap-2.5 mb-8">
        <div className="h-8 w-8 rounded-lg bg-white border border-zinc-200 shadow-sm flex items-center justify-center text-zinc-900">
          <Sparkles size={16} />
        </div>
        <span className="font-semibold text-lg tracking-tight text-zinc-950">coss<span className="text-zinc-400">.ui</span></span>
      </div>

      {/* Auth Card */}
      <div className="w-full max-w-[420px] bg-white border border-zinc-200/80 rounded-2xl p-7 shadow-sm">
        <div className="space-y-1.5 mb-6">
          <h2 className="text-xl font-medium tracking-tight text-zinc-900">Create an account</h2>
          <p className="text-xs text-zinc-500">Join the workspace to manage or track product releases.</p>
        </div>

        {error && (
          <div className="mb-4 text-xs font-medium text-red-600 bg-red-50 border border-red-200 rounded-lg p-2.5">
            {error}
          </div>
        )}

        {/* Google OAuth Section */}
        <div className="flex justify-center mb-5">
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={() => setError('Google Authentication Failed')}
            theme="outline"
            shape="pill"
            size="large"
            width="340"
          />
        </div>

        <div className="relative my-5">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-zinc-200" /></div>
          <div className="relative flex justify-center text-[10px] uppercase font-mono tracking-wider">
            <span className="bg-white px-2 text-zinc-400">or with credentials</span>
          </div>
        </div>

        {/* Signup Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-zinc-700">Full Name</label>
            <div className="relative">
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Jane Doe"
                className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-900 focus:bg-white transition"
              />
              <User size={14} className="absolute right-3 top-3 text-zinc-400" />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-zinc-700">Email address</label>
            <div className="relative">
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="name@domain.com"
                className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-900 focus:bg-white transition"
              />
              <Mail size={14} className="absolute right-3 top-3 text-zinc-400" />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-zinc-700">Password</label>
            <div className="relative">
              <input
                type="password"
                name="password"
                required
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-900 focus:bg-white transition"
              />
              <Lock size={14} className="absolute right-3 top-3 text-zinc-400" />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-zinc-700">Role</label>
            <div className="relative">
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-2 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-900 focus:bg-white transition appearance-none cursor-pointer"
              >
                <option value="user">User (Viewer)</option>
                <option value="admin">Admin (Publisher)</option>
              </select>
              <Shield size={14} className="absolute right-3 top-3 text-zinc-400 pointer-events-none" />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-zinc-900 hover:bg-zinc-800 text-white font-medium text-xs rounded-lg py-2.5 transition flex items-center justify-center gap-1.5 disabled:opacity-50 mt-2 shadow-sm"
          >
            {isLoading ? 'Creating account...' : <><span>Create Account</span> <ArrowRight size={13} /></>}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-xs text-zinc-500">
            Already have an account?{' '}
            <Link to="/login" className="text-zinc-900 font-medium hover:underline underline-offset-4">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}