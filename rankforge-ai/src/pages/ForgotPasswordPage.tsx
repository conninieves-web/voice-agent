import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const { resetPassword } = useAuth();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    try {
      await resetPassword(email);
      setSent(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to send reset email');
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f172a] p-4">
      <div className="glass-card p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">Reset Password</h2>

        {sent ? (
          <div className="text-center">
            <p className="text-[#00bb7f] mb-4">Reset link sent to {email}</p>
            <Link to="/login" className="text-[#625fff] hover:underline">Back to Login</Link>
          </div>
        ) : (
          <>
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
              <button type="submit" className="w-full btn-primary py-3">
                Send Reset Link
              </button>
            </form>
            <p className="mt-4 text-center text-sm text-[#94a3b8]">
              <Link to="/login" className="text-[#625fff] hover:underline">Back to Login</Link>
            </p>
          </>
        )}
      </div>
    </div>
  );
}
