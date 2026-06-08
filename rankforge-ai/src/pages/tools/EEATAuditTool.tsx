import { useState } from 'react';
import { useQuota } from '../../context/QuotaContext';
import { fetchSEOData, type DataMode, type Confidence } from '../../brain/dataLayer';
import { Shield, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';

interface AuditCheck {
  id: string;
  name: string;
  result: 'pass' | 'fail' | 'manual' | 'unknown';
  details: string;
  severity: 'critical' | 'warning' | 'info';
}

interface AuditCategory {
  name: string;
  score: number;
  checks: AuditCheck[];
}

export default function EEATAuditTool() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<AuditCategory[] | null>(null);
  const [dataSource, setDataSource] = useState<{ mode: DataMode; confidence: Confidence } | null>(null);
  const [overallScore, setOverallScore] = useState(0);
  const { consumeQuota, canPerformAction, isQuotaExhausted } = useQuota();

  async function runAudit() {
    if (!url) return;
    if (!canPerformAction()) return;

    setLoading(true);
    setResults(null);

    const consumed = await consumeQuota('audit');
    if (!consumed) {
      setLoading(false);
      return;
    }

    try {
      const { mode, confidence, data } = await fetchSEOData(url, 'page');
      setDataSource({ mode, confidence });

      // Parse HTML and run checks
      const categories = runEEATChecks(data as string);
      setResults(categories);

      const total = categories.reduce((sum, cat) => sum + cat.score, 0);
      setOverallScore(Math.round(total / categories.length));
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">E-E-A-T Audit Tool</h1>
      <p className="text-[#94a3b8] mb-6">Analyze any website for Experience, Expertise, Authority, and Trust signals.</p>

      {/* Input */}
      <div className="glass-card p-6 mb-6">
        <div className="flex gap-3">
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com"
            className="flex-1 px-4 py-3 rounded-lg bg-[#334155] border border-[#475569] text-white focus:border-[#00dbe9] focus:outline-none"
          />
          <button
            onClick={runAudit}
            disabled={loading || !url || isQuotaExhausted}
            className="btn-cta px-6 disabled:opacity-50"
          >
            {loading ? 'Auditing...' : 'Run Audit'}
          </button>
        </div>
        {isQuotaExhausted && (
          <p className="text-[#fb2c36] text-sm mt-2">Quota exhausted (95%). Tasks paused.</p>
        )}
      </div>

      {/* Data Source Badge */}
      {dataSource && (
        <div className="flex items-center gap-2 mb-4">
          <span className="text-xs px-2 py-1 rounded-full bg-[#334155] text-[#94a3b8]">
            Data: {dataSource.mode === 'apify' ? 'Apify' : dataSource.mode === 'native' ? 'CORS Proxy' : 'Advisory'}
          </span>
          <span className={`text-xs px-2 py-1 rounded-full ${
            dataSource.confidence === 'confirmed' ? 'bg-[#00bb7f]/20 text-[#00bb7f]' :
            dataSource.confidence === 'directional' ? 'bg-[#f99c00]/20 text-[#f99c00]' :
            'bg-[#fb2c36]/20 text-[#fb2c36]'
          }`}>
            {dataSource.confidence}
          </span>
        </div>
      )}

      {/* Overall Score */}
      {results && results.length > 0 && (
        <div className="glass-card p-6 mb-6 text-center">
          <p className="text-sm text-[#94a3b8] mb-2">Overall E-E-A-T Score</p>
          <p className={`text-5xl font-bold ${
            overallScore >= 80 ? 'text-[#00bb7f]' :
            overallScore >= 60 ? 'text-[#f99c00]' : 'text-[#fb2c36]'
          }`}>
            {overallScore}/100
          </p>
        </div>
      )}

      {/* Results */}
      {results && results.map((category) => (
        <div key={category.name} className="glass-card p-6 mb-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">{category.name}</h3>
            <span className={`text-lg font-bold ${
              category.score >= 80 ? 'text-[#00bb7f]' :
              category.score >= 60 ? 'text-[#f99c00]' : 'text-[#fb2c36]'
            }`}>
              {category.score}/100
            </span>
          </div>
          <div className="space-y-2">
            {category.checks.map((check) => (
              <div key={check.id} className="flex items-center gap-3 py-2 border-b border-[#334155] last:border-0">
                {check.result === 'pass' ? (
                  <CheckCircle size={16} className="text-[#00bb7f] shrink-0" />
                ) : check.result === 'fail' ? (
                  <XCircle size={16} className="text-[#fb2c36] shrink-0" />
                ) : (
                  <AlertTriangle size={16} className="text-[#f99c00] shrink-0" />
                )}
                <div className="flex-1">
                  <p className="text-sm">{check.name}</p>
                  {check.details && <p className="text-xs text-[#94a3b8]">{check.details}</p>}
                </div>
                <span className={`text-[10px] px-1.5 py-0.5 rounded uppercase ${
                  check.severity === 'critical' ? 'bg-[#fb2c36]/20 text-[#fb2c36]' :
                  check.severity === 'warning' ? 'bg-[#f99c00]/20 text-[#f99c00]' :
                  'bg-[#334155] text-[#94a3b8]'
                }`}>
                  {check.severity}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// Client-side E-E-A-T checks
function runEEATChecks(htmlContent: unknown): AuditCategory[] {
  if (!htmlContent || typeof htmlContent !== 'string') {
    return [{
      name: 'Advisory Mode',
      score: 0,
      checks: [{ id: 'no-data', name: 'No data available', result: 'unknown', details: 'Could not fetch site. Advisory mode only.', severity: 'info' }],
    }];
  }

  const html = htmlContent.toLowerCase();
  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlContent, 'text/html');

  function check(id: string, name: string, condition: boolean, severity: 'critical' | 'warning' | 'info' = 'warning', details = ''): AuditCheck {
    return { id, name, result: condition ? 'pass' : 'fail', details, severity };
  }

  const authorityChecks: AuditCheck[] = [
    check('ssl', 'SSL Certificate (HTTPS)', html.includes('https://'), 'critical'),
    check('favicon', 'Has Favicon', !!doc.querySelector('link[rel*="icon"]'), 'warning'),
    check('canonical', 'Canonical Tag', !!doc.querySelector('link[rel="canonical"]'), 'warning'),
    check('og_tags', 'Open Graph Tags', !!doc.querySelector('meta[property^="og:"]'), 'warning'),
    check('semantic_html', 'Semantic HTML', !!(doc.querySelector('header') && doc.querySelector('main')), 'warning'),
    check('structured_data', 'Schema/JSON-LD', html.includes('application/ld+json'), 'warning'),
  ];

  const trustChecks: AuditCheck[] = [
    check('about_page', 'Has About Page Link', html.includes('/about'), 'warning'),
    check('contact_page', 'Has Contact Page', html.includes('/contact') || html.includes('mailto:'), 'warning'),
    check('privacy_policy', 'Privacy Policy', html.includes('privacy'), 'critical'),
    check('terms', 'Terms of Service', html.includes('terms'), 'warning'),
    check('phone', 'Phone Number Visible', /\+?\d[\d\s-]{8,}/.test(html), 'info'),
    check('address', 'Physical Address', html.includes('address') || html.includes('location'), 'info'),
  ];

  const expertiseChecks: AuditCheck[] = [
    check('author_box', 'Author Information', html.includes('author'), 'warning'),
    check('publish_date', 'Publish Date', html.includes('date') || !!doc.querySelector('time'), 'info'),
    check('sources', 'Sources/References', html.includes('reference') || html.includes('source') || html.includes('citation'), 'info'),
    check('credentials', 'Expert Credentials', html.includes('credential') || html.includes('certified') || html.includes('experience'), 'warning'),
  ];

  const experienceChecks: AuditCheck[] = [
    check('reviews', 'Reviews/Testimonials', html.includes('review') || html.includes('testimonial'), 'info'),
    check('case_studies', 'Case Studies/Portfolio', html.includes('case study') || html.includes('portfolio') || html.includes('project'), 'info'),
    check('social_proof', 'Social Proof', html.includes('client') || html.includes('partner') || html.includes('trusted'), 'info'),
  ];

  function calcScore(checks: AuditCheck[]): number {
    if (checks.length === 0) return 0;
    const passed = checks.filter((c) => c.result === 'pass').length;
    return Math.round((passed / checks.length) * 100);
  }

  return [
    { name: 'Authority & Technical', score: calcScore(authorityChecks), checks: authorityChecks },
    { name: 'Trust Signals', score: calcScore(trustChecks), checks: trustChecks },
    { name: 'Expertise', score: calcScore(expertiseChecks), checks: expertiseChecks },
    { name: 'Experience', score: calcScore(experienceChecks), checks: experienceChecks },
  ];
}
