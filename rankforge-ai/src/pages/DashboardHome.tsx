import { useAuth } from '../context/AuthContext';
import { useQuota } from '../context/QuotaContext';
import { Shield, CheckCircle2, Key, ExternalLink, Brain, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const quickTools = [
  { name: 'E-E-A-T Audit', path: '/dashboard/eeat-audit', icon: <Shield size={20} />, color: '#00dbe9' },
  { name: 'On-Page SEO', path: '/dashboard/on-page-seo', icon: <CheckCircle2 size={20} />, color: '#625fff' },
  { name: 'Keyword Research', path: '/dashboard/keyword-research', icon: <Key size={20} />, color: '#ac4bff' },
  { name: 'Backlinks Audit', path: '/dashboard/backlinks-audit', icon: <ExternalLink size={20} />, color: '#3080ff' },
  { name: 'AI Content Writer', path: '/dashboard/content-writer', icon: <Brain size={20} />, color: '#00bb7f' },
  { name: 'SEO Roadmap', path: '/dashboard/seo-roadmap', icon: <TrendingUp size={20} />, color: '#f99c00' },
];

export default function DashboardHome() {
  const { profile } = useAuth();
  const { quota } = useQuota();

  return (
    <div>
      {/* Welcome */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-1">
          Welcome back, {profile?.displayName || 'User'}
        </h1>
        <p className="text-[#94a3b8]">Your SEO command center. Choose a tool to get started.</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="glass-card p-5">
          <p className="text-xs text-[#94a3b8] uppercase tracking-wider mb-1">Today's Audits</p>
          <p className="text-2xl font-bold">{quota?.dailyUsed ?? 0}</p>
        </div>
        <div className="glass-card p-5">
          <p className="text-xs text-[#94a3b8] uppercase tracking-wider mb-1">This Week</p>
          <p className="text-2xl font-bold">{quota?.weeklyUsed ?? 0}</p>
        </div>
        <div className="glass-card p-5">
          <p className="text-xs text-[#94a3b8] uppercase tracking-wider mb-1">Plan</p>
          <p className="text-2xl font-bold capitalize">{profile?.level ?? 'Free'}</p>
        </div>
      </div>

      {/* Quick Tools */}
      <h2 className="text-lg font-semibold mb-4">Quick Access</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {quickTools.map((tool) => (
          <Link
            key={tool.path}
            to={tool.path}
            className="glass-card p-5 flex items-center gap-4 hover:border-[#475569] transition-colors"
          >
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: `${tool.color}20`, color: tool.color }}
            >
              {tool.icon}
            </div>
            <span className="font-medium">{tool.name}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
