import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogle() {
    setError('');
    try {
      await loginWithGoogle();
      navigate('/dashboard');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Google login failed');
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f172a] p-4">
      <div className="glass-card p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">Sign In</h2>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-[#fb2c36]/10 border border-[#fb2c36]/30 text-[#fb2c36] text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-[#94a3b8] mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-[#334155] border border-[#475569] text-white focus:border-[#625fff] focus:outline-none"
              required
            />
          </div>
          <div>
            <label className="block text-sm text-[#94a3b8] mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-[#334155] border border-[#475569] text-white focus:border-[#625fff] focus:outline-none"
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary py-3 disabled:opacity-50"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="my-4 flex items-center gap-3">
          <div className="flex-1 h-px bg-[#334155]" />
          <span className="text-xs text-[#64748b]">OR</span>
          <div className="flex-1 h-px bg-[#334155]" />
        </div>

        <button
          onClick={handleGoogle}
          className="w-full py-3 rounded-lg border border-[#475569] text-white hover:bg-[#334155] transition-colors"
        >
          Continue with Google
        </button>

        <div className="mt-6 text-center text-sm text-[#94a3b8]">
          <Link to="/forgot-password" className="text-[#625fff] hover:underline">
            Forgot password?
          </Link>
          <span className="mx-2">·</span>
          <Link to="/signup" className="text-[#625fff] hover:underline">
            Sign up free
          </Link>
        </div>
      </div>
    </div>
  );
}
