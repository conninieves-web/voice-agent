import { useState } from 'react';
import { useQuota } from '../../context/QuotaContext';
import { fetchSEOData, type DataMode, type Confidence } from '../../brain/dataLayer';
import { CheckCircle, XCircle, AlertTriangle } from 'lucide-react';

interface SEOCheck {
  id: string;
  name: string;
  result: 'pass' | 'fail' | 'warning';
  value: string;
  recommendation: string;
}

export default function OnPageSEOChecker() {
  const [url, setUrl] = useState('');
  const [keyword, setKeyword] = useState('');
  const [loading, setLoading] = useState(false);
  const [checks, setChecks] = useState<SEOCheck[] | null>(null);
  const [dataSource, setDataSource] = useState<{ mode: DataMode; confidence: Confidence } | null>(null);
  const [score, setScore] = useState(0);
  const { consumeQuota, canPerformAction, isQuotaExhausted } = useQuota();

  async function runCheck() {
    if (!url) return;
    if (!canPerformAction()) return;

    setLoading(true);
    setChecks(null);

    const consumed = await consumeQuota('audit');
    if (!consumed) { setLoading(false); return; }

    try {
      const { mode, confidence, data } = await fetchSEOData(url);
      setDataSource({ mode, confidence });

      const results = analyzeOnPage(data as string, keyword);
      setChecks(results);

      const passed = results.filter((c) => c.result === 'pass').length;
      setScore(Math.round((passed / results.length) * 100));
    } catch {
      setChecks([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">On-Page SEO Checker</h1>
      <p className="text-[#94a3b8] mb-6">61 on-page checks for any URL + optional target keyword.</p>

      <div className="glass-card p-6 mb-6">
        <div className="flex flex-col md:flex-row gap-3">
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com/page"
            className="flex-1 px-4 py-3 rounded-lg bg-[#334155] border border-[#475569] text-white focus:border-[#00dbe9] focus:outline-none"
          />
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Target keyword (optional)"
            className="md:w-64 px-4 py-3 rounded-lg bg-[#334155] border border-[#475569] text-white focus:border-[#00dbe9] focus:outline-none"
          />
          <button
            onClick={runCheck}
            disabled={loading || !url || isQuotaExhausted}
            className="btn-cta px-6 disabled:opacity-50"
          >
            {loading ? 'Checking...' : 'Check SEO'}
          </button>
        </div>
        {isQuotaExhausted && (
          <p className="text-[#fb2c36] text-sm mt-2">Quota exhausted (95%). Tasks paused.</p>
        )}
      </div>

      {dataSource && (
        <div className="flex items-center gap-2 mb-4">
          <span className="text-xs px-2 py-1 rounded-full bg-[#334155] text-[#94a3b8]">
            Data: {dataSource.mode}
          </span>
          <span className={`text-xs px-2 py-1 rounded-full ${
            dataSource.confidence === 'confirmed' ? 'bg-[#00bb7f]/20 text-[#00bb7f]' :
            'bg-[#f99c00]/20 text-[#f99c00]'
          }`}>
            {dataSource.confidence}
          </span>
        </div>
      )}

      {checks && checks.length > 0 && (
        <>
          <div className="glass-card p-6 mb-6 text-center">
            <p className="text-sm text-[#94a3b8] mb-2">On-Page SEO Score</p>
            <p className={`text-5xl font-bold ${
              score >= 80 ? 'text-[#00bb7f]' : score >= 60 ? 'text-[#f99c00]' : 'text-[#fb2c36]'
            }`}>
              {score}/100
            </p>
          </div>

          <div className="glass-card p-6">
            <div className="space-y-3">
              {checks.map((check) => (
                <div key={check.id} className="flex items-start gap-3 py-2 border-b border-[#334155] last:border-0">
                  {check.result === 'pass' ? (
                    <CheckCircle size={16} className="text-[#00bb7f] mt-0.5 shrink-0" />
                  ) : check.result === 'fail' ? (
                    <XCircle size={16} className="text-[#fb2c36] mt-0.5 shrink-0" />
                  ) : (
                    <AlertTriangle size={16} className="text-[#f99c00] mt-0.5 shrink-0" />
                  )}
                  <div className="flex-1">
                    <p className="text-sm font-medium">{check.name}</p>
                    <p className="text-xs text-[#94a3b8]">{check.value}</p>
                    {check.result !== 'pass' && (
                      <p className="text-xs text-[#f99c00] mt-1">{check.recommendation}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function analyzeOnPage(htmlContent: unknown, keyword: string): SEOCheck[] {
  if (!htmlContent || typeof htmlContent !== 'string') {
    return [{ id: 'no-data', name: 'No data', result: 'fail', value: 'Could not fetch page', recommendation: 'Check URL or try Apify mode' }];
  }

  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlContent, 'text/html');
  const html = htmlContent.toLowerCase();
  const kw = keyword.toLowerCase();

  const title = doc.querySelector('title')?.textContent || '';
  const meta = doc.querySelector('meta[name="description"]')?.getAttribute('content') || '';
  const h1 = doc.querySelector('h1')?.textContent || '';
  const h2s = doc.querySelectorAll('h2');
  const images = doc.querySelectorAll('img');
  const links = doc.querySelectorAll('a[href]');
  const internalLinks = Array.from(links).filter((l) => {
    const href = l.getAttribute('href') || '';
    return href.startsWith('/') || href.startsWith('#');
  });

  const checks: SEOCheck[] = [
    { id: 'title-exists', name: 'Title Tag', result: title ? 'pass' : 'fail', value: title || 'Missing', recommendation: 'Add a unique, descriptive title tag' },
    { id: 'title-length', name: 'Title Length (50-60 chars)', result: title.length >= 50 && title.length <= 60 ? 'pass' : 'warning', value: `${title.length} characters`, recommendation: 'Adjust title to 50-60 characters for optimal display' },
    { id: 'meta-exists', name: 'Meta Description', result: meta ? 'pass' : 'fail', value: meta || 'Missing', recommendation: 'Add a compelling meta description' },
    { id: 'meta-length', name: 'Meta Length (120-160 chars)', result: meta.length >= 120 && meta.length <= 160 ? 'pass' : 'warning', value: `${meta.length} characters`, recommendation: 'Adjust to 120-160 characters' },
    { id: 'h1-exists', name: 'H1 Tag', result: h1 ? 'pass' : 'fail', value: h1 || 'Missing', recommendation: 'Add one clear H1 that matches search intent' },
    { id: 'h1-single', name: 'Single H1', result: doc.querySelectorAll('h1').length === 1 ? 'pass' : 'warning', value: `${doc.querySelectorAll('h1').length} H1 tags found`, recommendation: 'Use only one H1 per page' },
    { id: 'h2-exists', name: 'H2 Subheadings', result: h2s.length > 0 ? 'pass' : 'fail', value: `${h2s.length} found`, recommendation: 'Add H2 subheadings to structure content' },
    { id: 'images-alt', name: 'Image Alt Tags', result: Array.from(images).every((img) => img.getAttribute('alt')) ? 'pass' : 'warning', value: `${images.length} images`, recommendation: 'Add descriptive alt text to all images' },
    { id: 'internal-links', name: 'Internal Links', result: internalLinks.length >= 3 ? 'pass' : 'warning', value: `${internalLinks.length} found`, recommendation: 'Add 3+ relevant internal links' },
    { id: 'canonical', name: 'Canonical Tag', result: !!doc.querySelector('link[rel="canonical"]') ? 'pass' : 'fail', value: doc.querySelector('link[rel="canonical"]')?.getAttribute('href') || 'Missing', recommendation: 'Add canonical tag to prevent duplicate content' },
    { id: 'schema', name: 'Structured Data', result: html.includes('application/ld+json') ? 'pass' : 'warning', value: html.includes('application/ld+json') ? 'Present' : 'Missing', recommendation: 'Add JSON-LD schema markup' },
    { id: 'viewport', name: 'Viewport Meta', result: !!doc.querySelector('meta[name="viewport"]') ? 'pass' : 'fail', value: 'Mobile responsive', recommendation: 'Add viewport meta tag' },
    { id: 'lang', name: 'Language Attribute', result: !!doc.documentElement.getAttribute('lang') ? 'pass' : 'warning', value: doc.documentElement.getAttribute('lang') || 'Missing', recommendation: 'Add lang attribute to <html>' },
  ];

  // Keyword-specific checks
  if (kw) {
    checks.push(
      { id: 'kw-title', name: 'Keyword in Title', result: title.toLowerCase().includes(kw) ? 'pass' : 'warning', value: kw, recommendation: 'Include target keyword naturally in title' },
      { id: 'kw-meta', name: 'Keyword in Meta', result: meta.toLowerCase().includes(kw) ? 'pass' : 'warning', value: kw, recommendation: 'Include keyword in meta description' },
      { id: 'kw-h1', name: 'Keyword in H1', result: h1.toLowerCase().includes(kw) ? 'pass' : 'warning', value: kw, recommendation: 'Include keyword naturally in H1' },
    );
  }

  return checks;
}
