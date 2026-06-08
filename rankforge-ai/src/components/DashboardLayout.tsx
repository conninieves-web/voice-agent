import { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import QuotaBar from './QuotaBar';
import {
  LayoutDashboard, Shield, CheckCircle2, Bug, Gauge, Compass, FileDown,
  FileSpreadsheet, EyeOff, Monitor, ExternalLink, Server, PenLine,
  Presentation, Wand2, Lightbulb, Tags, Key, BookMarked, Cpu, Building2,
  Skull, Ban, Share2, TrendingUp, ArrowLeftRight, Code2, MapPin, Image,
  Play, Search, Package, Puzzle, ShoppingBag, Send, HelpCircle, Settings,
  DollarSign, ChevronLeft, ChevronRight, LogOut, Menu, X,
} from 'lucide-react';

interface NavItem {
  name: string;
  path: string;
  icon: React.ReactNode;
}

interface NavGroup {
  label: string;
  items: NavItem[];
}

const navGroups: NavGroup[] = [
  {
    label: 'Dashboard',
    items: [
      { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={18} /> },
    ],
  },
  {
    label: 'Technical SEO',
    items: [
      { name: 'E-E-A-T Audit', path: '/dashboard/eeat-audit', icon: <Shield size={18} /> },
      { name: 'On-Page SEO', path: '/dashboard/on-page-seo', icon: <CheckCircle2 size={18} /> },
      { name: 'Site Audit', path: '/dashboard/site-audit', icon: <Bug size={18} /> },
      { name: 'Speed Test', path: '/dashboard/speed-test', icon: <Gauge size={18} /> },
      { name: 'Crawl Optimizer', path: '/dashboard/crawl-optimizer', icon: <Compass size={18} /> },
      { name: 'Robots Analyzer', path: '/dashboard/robots-analyzer', icon: <FileDown size={18} /> },
      { name: 'Duplicate Checker', path: '/dashboard/duplicate-checker', icon: <FileSpreadsheet size={18} /> },
      { name: 'Plagiarism Checker', path: '/dashboard/plagiarism-checker', icon: <EyeOff size={18} /> },
      { name: 'Screaming Frog', path: '/dashboard/screaming-frog', icon: <Monitor size={18} /> },
      { name: 'Backlinks Audit', path: '/dashboard/backlinks-audit', icon: <ExternalLink size={18} /> },
      { name: 'Bulk Analysis', path: '/dashboard/bulk-analysis', icon: <Server size={18} /> },
    ],
  },
  {
    label: 'AI Content',
    items: [
      { name: 'Content Writer', path: '/dashboard/content-writer', icon: <PenLine size={18} /> },
      { name: 'Outline Creator', path: '/dashboard/outline-creator', icon: <Presentation size={18} /> },
      { name: 'Watermark Remover', path: '/dashboard/watermark-remover', icon: <Wand2 size={18} /> },
    ],
  },
  {
    label: 'Semantic SEO',
    items: [
      { name: 'Entities Extractor', path: '/dashboard/entities-extractor', icon: <Lightbulb size={18} /> },
      { name: 'N-Grams Extractor', path: '/dashboard/ngrams-extractor', icon: <Tags size={18} /> },
      { name: 'NLP Keywords', path: '/dashboard/nlp-keywords', icon: <Key size={18} /> },
      { name: 'Grammar Generator', path: '/dashboard/grammar-generator', icon: <BookMarked size={18} /> },
    ],
  },
  {
    label: 'Link Building',
    items: [
      { name: 'AI Link Prospector', path: '/dashboard/ai-link-prospector', icon: <Cpu size={18} /> },
      { name: 'Backlink Directory', path: '/dashboard/backlink-directory', icon: <Building2 size={18} /> },
      { name: 'Expired Domains', path: '/dashboard/expired-domains', icon: <Skull size={18} /> },
      { name: 'CSV Generator', path: '/dashboard/csv-generator', icon: <FileSpreadsheet size={18} /> },
      { name: 'Backlink Cleaner', path: '/dashboard/backlink-cleaner', icon: <Ban size={18} /> },
      { name: 'Backlink Indexer', path: '/dashboard/backlink-indexer', icon: <Share2 size={18} /> },
    ],
  },
  {
    label: 'Keywords',
    items: [
      { name: 'Keyword Suggest', path: '/dashboard/keyword-suggest', icon: <Lightbulb size={18} /> },
      { name: 'Keyword Research', path: '/dashboard/keyword-research', icon: <Key size={18} /> },
      { name: 'Ubersuggest', path: '/dashboard/ubersuggest', icon: <TrendingUp size={18} /> },
      { name: 'Cannibalization', path: '/dashboard/keyword-cannibalization', icon: <ArrowLeftRight size={18} /> },
    ],
  },
  {
    label: 'Schema SEO',
    items: [
      { name: 'Schema Generator', path: '/dashboard/schema-generator', icon: <Code2 size={18} /> },
      { name: 'Competitor Schema', path: '/dashboard/competitor-schema', icon: <Code2 size={18} /> },
    ],
  },
  {
    label: 'Local SEO',
    items: [
      { name: 'Rank Grid Pro', path: '/dashboard/rank-grid', icon: <MapPin size={18} /> },
      { name: 'Image Geo Tagger', path: '/dashboard/image-geo-tagger', icon: <Image size={18} /> },
    ],
  },
  {
    label: 'GEO / AI SEO',
    items: [
      { name: 'LLMs.txt Generator', path: '/dashboard/llms-txt', icon: <FileDown size={18} /> },
      { name: 'AI Model Index', path: '/dashboard/ai-model-index', icon: <Monitor size={18} /> },
      { name: 'AI Compatibility', path: '/dashboard/ai-compatibility', icon: <Cpu size={18} /> },
    ],
  },
  {
    label: 'YouTube SEO',
    items: [
      { name: 'YouTube Checker', path: '/dashboard/youtube-seo', icon: <Play size={18} /> },
    ],
  },
  {
    label: 'Integrations',
    items: [
      { name: 'Google Search Console', path: '/dashboard/gsc', icon: <Search size={18} /> },
      { name: 'Bing Webmaster', path: '/dashboard/bing-webmaster', icon: <Search size={18} /> },
    ],
  },
  {
    label: 'Learn',
    items: [
      { name: 'Encyclopedia', path: '/dashboard/encyclopedia', icon: <BookMarked size={18} /> },
      { name: 'Resources', path: '/dashboard/resources', icon: <Package size={18} /> },
      { name: 'Courses', path: '/dashboard/courses', icon: <Play size={18} /> },
    ],
  },
  {
    label: 'SEO Tools',
    items: [
      { name: '50+ Micro Tools', path: '/dashboard/seo-tools', icon: <Puzzle size={18} /> },
    ],
  },
  {
    label: 'Marketplace',
    items: [
      { name: 'Guest Posts', path: '/dashboard/guest-posts', icon: <ShoppingBag size={18} /> },
      { name: 'Niche Submissions', path: '/dashboard/niche-submissions', icon: <Send size={18} /> },
    ],
  },
  {
    label: 'Support',
    items: [
      { name: 'Helpdesk', path: '/dashboard/helpdesk', icon: <HelpCircle size={18} /> },
      { name: 'Settings', path: '/dashboard/settings', icon: <Settings size={18} /> },
      { name: 'Upgrade', path: '/dashboard/upgrade', icon: <DollarSign size={18} /> },
    ],
  },
];

export default function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { profile, logout } = useAuth();

  return (
    <div className="flex h-screen bg-[#0f172a]">
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:static z-50 h-full bg-[#1e293b] border-r border-[#334155] transition-all duration-300
          ${collapsed ? 'w-16' : 'w-64'}
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Logo */}
        <div className="flex items-center justify-between p-4 border-b border-[#334155]">
          {!collapsed && (
            <h1 className="text-lg font-bold bg-gradient-to-r from-[#00dbe9] to-[#625fff] bg-clip-text text-transparent">
              RankForge AI
            </h1>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:block p-1 rounded hover:bg-[#334155] text-[#94a3b8]"
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
          <button
            onClick={() => setMobileOpen(false)}
            className="lg:hidden p-1 rounded hover:bg-[#334155] text-[#94a3b8]"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="overflow-y-auto h-[calc(100%-130px)] p-2">
          {navGroups.map((group) => (
            <div key={group.label} className="mb-3">
              {!collapsed && (
                <p className="px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#64748b]">
                  {group.label}
                </p>
              )}
              {group.items.map((item) => {
                const isActive = location.pathname === item.path ||
                  (item.path !== '/dashboard' && location.pathname.startsWith(item.path));
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileOpen(false)}
                    className={`
                      flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors
                      ${isActive
                        ? 'bg-[#334155] text-[#00dbe9] border-l-2 border-[#00dbe9]'
                        : 'text-[#94a3b8] hover:bg-[#334155] hover:text-white'
                      }
                    `}
                    title={collapsed ? item.name : undefined}
                  >
                    {item.icon}
                    {!collapsed && <span>{item.name}</span>}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-3 border-t border-[#334155]">
          {!collapsed && (
            <div className="flex items-center justify-between">
              <span className="text-xs px-2 py-1 rounded-full bg-[#625fff]/20 text-[#625fff] font-medium capitalize">
                {profile?.level ?? 'free'}
              </span>
              <button
                onClick={logout}
                className="p-1 rounded hover:bg-[#334155] text-[#94a3b8]"
                title="Logout"
              >
                <LogOut size={16} />
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {/* Top Header */}
        <header className="sticky top-0 z-30 bg-[#0f172a]/80 backdrop-blur-lg border-b border-[#334155] px-6 py-3 flex items-center justify-between">
          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-2 rounded hover:bg-[#334155] text-[#94a3b8]"
          >
            <Menu size={20} />
          </button>
          <div className="flex-1" />
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#625fff] flex items-center justify-center text-sm font-bold">
              {profile?.displayName?.[0] ?? 'U'}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-6">
          <QuotaBar />
          <Outlet />
        </div>
      </main>
    </div>
  );
}
