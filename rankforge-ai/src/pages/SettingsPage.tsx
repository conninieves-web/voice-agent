import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function SettingsPage() {
  const { profile } = useAuth();
  const [apifyToken, setApifyToken] = useState(localStorage.getItem('apifyToken') || '');
  const [openaiKey, setOpenaiKey] = useState(localStorage.getItem('openaiApiKey') || '');
  const [deepseekKey, setDeepseekKey] = useState(localStorage.getItem('deepseekApiKey') || '');
  const [saved, setSaved] = useState(false);

  function handleSave() {
    if (apifyToken) localStorage.setItem('apifyToken', apifyToken);
    if (openaiKey) localStorage.setItem('openaiApiKey', openaiKey);
    if (deepseekKey) localStorage.setItem('deepseekApiKey', deepseekKey);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold mb-6">Settings</h1>

      {/* Profile Section */}
      <section className="glass-card p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">Profile</h2>
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-[#94a3b8]">Name</span>
            <span>{profile?.displayName || 'N/A'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#94a3b8]">Email</span>
            <span>{profile?.email || 'N/A'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#94a3b8]">Plan</span>
            <span className="capitalize px-2 py-0.5 rounded bg-[#625fff]/20 text-[#625fff] text-sm">
              {profile?.level || 'free'}
            </span>
          </div>
        </div>
      </section>

      {/* API Keys Section */}
      <section className="glass-card p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">API Keys (BYOK)</h2>
        <p className="text-sm text-[#94a3b8] mb-4">
          Your keys are stored locally in your browser. We never send them to our servers.
        </p>
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-[#94a3b8] mb-1">Apify API Token</label>
            <input
              type="password"
              value={apifyToken}
              onChange={(e) => setApifyToken(e.target.value)}
              placeholder="apify_api_..."
              className="w-full px-4 py-2 rounded-lg bg-[#334155] border border-[#475569] text-white focus:border-[#625fff] focus:outline-none text-sm"
            />
          </div>
          <div>
            <label className="block text-sm text-[#94a3b8] mb-1">OpenAI API Key (optional)</label>
            <input
              type="password"
              value={openaiKey}
              onChange={(e) => setOpenaiKey(e.target.value)}
              placeholder="sk-..."
              className="w-full px-4 py-2 rounded-lg bg-[#334155] border border-[#475569] text-white focus:border-[#625fff] focus:outline-none text-sm"
            />
          </div>
          <div>
            <label className="block text-sm text-[#94a3b8] mb-1">DeepSeek API Key</label>
            <input
              type="password"
              value={deepseekKey}
              onChange={(e) => setDeepseekKey(e.target.value)}
              placeholder="sk-..."
              className="w-full px-4 py-2 rounded-lg bg-[#334155] border border-[#475569] text-white focus:border-[#625fff] focus:outline-none text-sm"
            />
          </div>
        </div>
        <button onClick={handleSave} className="btn-primary mt-4">
          Save Keys
        </button>
        {saved && <p className="text-[#00bb7f] text-sm mt-2">Saved!</p>}
      </section>
    </div>
  );
}
