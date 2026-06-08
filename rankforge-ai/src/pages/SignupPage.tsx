import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function SignupPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signup, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    try {
      await signup(email, password, name);
      navigate('/dashboard');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Signup failed');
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
      setError(err instanceof Error ? err.message : 'Google signup failed');
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f172a] p-4">
      <div className="glass-card p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">Create Account</h2>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-[#fb2c36]/10 border border-[#fb2c36]/30 text-[#fb2c36] text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-[#94a3b8] mb-1">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-[#334155] border border-[#475569] text-white focus:border-[#625fff] focus:outline-none"
              required
            />
          </div>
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
          <div>
            <label className="block text-sm text-[#94a3b8] mb-1">Confirm Password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-[#334155] border border-[#475569] text-white focus:border-[#625fff] focus:outline-none"
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary py-3 disabled:opacity-50"
          >
            {loading ? 'Creating account...' : 'Create Account'}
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

        <p className="mt-6 text-center text-sm text-[#94a3b8]">
          Already have an account?{' '}
          <Link to="/login" className="text-[#625fff] hover:underline">Sign In</Link>
        </p>
      </div>
    </div>
  );
}
