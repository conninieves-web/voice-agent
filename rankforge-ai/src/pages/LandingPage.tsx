import { Link } from 'react-router-dom';
import { Shield, Zap, Brain, TrendingUp, Globe, BarChart3 } from 'lucide-react';

const features = [
  { icon: <Shield size={24} />, title: '60+ SEO Audit Checks', desc: 'E-E-A-T, On-Page, Technical — all automated' },
  { icon: <Brain size={24} />, title: 'AI-Powered Analysis', desc: 'Beyond SEO brain with no-fluff expert reasoning' },
  { icon: <Zap size={24} />, title: 'Instant Results', desc: 'Client-side audits in seconds, no waiting' },
  { icon: <TrendingUp size={24} />, title: 'Keyword Intelligence', desc: 'Discovery, clustering, cannibalization detection' },
  { icon: <Globe size={24} />, title: 'AEO/GEO Ready', desc: 'AI search optimization for next-gen visibility' },
  { icon: <BarChart3 size={24} />, title: 'Client Reports', desc: 'Professional PDF reports with confidence labels' },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0f172a]">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-[#00dbe9] to-[#625fff] bg-clip-text text-transparent">
          RankForge AI
        </h1>
        <div className="flex gap-4">
          <Link to="/login" className="px-4 py-2 text-sm text-[#94a3b8] hover:text-white transition-colors">
            Login
          </Link>
          <Link to="/signup" className="btn-cta text-sm">
            Get Started Free
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="text-center px-6 py-20 max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
          Your AI-Powered
          <span className="bg-gradient-to-r from-[#00dbe9] to-[#ac4bff] bg-clip-text text-transparent"> SEO Agency </span>
          in One Platform
        </h2>
        <p className="text-lg text-[#94a3b8] mb-8 max-w-2xl mx-auto">
          60+ professional SEO tools, AI content creation, audit automation, and client reporting.
          Built for agencies that deliver results, not fluff.
        </p>
        <div className="flex gap-4 justify-center">
          <Link to="/signup" className="btn-cta px-8 py-3 text-lg">
            Start Free Audit
          </Link>
          <Link to="/login" className="btn-primary px-8 py-3 text-lg">
            Login
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section className="px-6 py-16 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div key={f.title} className="glass-card p-6">
              <div className="w-10 h-10 rounded-lg bg-[#625fff]/20 flex items-center justify-center text-[#625fff] mb-4">
                {f.icon}
              </div>
              <h3 className="text-lg font-bold mb-2">{f.title}</h3>
              <p className="text-sm text-[#94a3b8]">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-8 border-t border-[#334155]">
        <p className="text-sm text-[#64748b]">© 2026 RankForge AI. Built for SEO professionals.</p>
      </footer>
    </div>
  );
}
