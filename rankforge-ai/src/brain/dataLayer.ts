/**
 * Beyond SEO Data Layer
 * Apify-first with CORS proxy fallback
 * Implements capability detection (5 audit modes)
 */

export type DataMode = 'apify' | 'native' | 'advisory';
export type Confidence = 'confirmed' | 'directional' | 'estimated' | 'not_verified';

interface FetchResult {
  mode: DataMode;
  confidence: Confidence;
  data: unknown;
}

// Blocked private IPs (SSRF protection)
const BLOCKED_PATTERNS = [
  /^https?:\/\/localhost/i,
  /^https?:\/\/127\./,
  /^https?:\/\/10\./,
  /^https?:\/\/192\.168\./,
  /^https?:\/\/172\.(1[6-9]|2[0-9]|3[0-1])\./,
  /^https?:\/\/0\./,
  /^https?:\/\/\[::1\]/,
];

function isBlockedURL(url: string): boolean {
  return BLOCKED_PATTERNS.some((pattern) => pattern.test(url));
}

/**
 * Smart data fetcher with Apify-first + CORS fallback chain
 */
export async function fetchSEOData(url: string, mode: 'crawl' | 'page' = 'page'): Promise<FetchResult> {
  // Security check
  if (isBlockedURL(url)) {
    return { mode: 'advisory', confidence: 'not_verified', data: null };
  }

  const apifyToken = localStorage.getItem('apifyToken');

  // MODE 1: Apify Intelligence Mode (preferred)
  if (apifyToken) {
    try {
      const res = await fetch('/api/apify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-apify-token': apifyToken,
        },
        body: JSON.stringify({
          actor: mode === 'crawl' ? 'crawl' : 'scrape',
          input: {
            startUrls: [{ url }],
            maxCrawlPages: mode === 'crawl' ? 50 : 1,
          },
        }),
      });
      if (res.ok) {
        const data = await res.json();
        return { mode: 'apify', confidence: 'confirmed', data: data.items };
      }
    } catch {
      // Fall through to next mode
    }
  }

  // MODE 3: Native Scraping (CORS proxy chain)
  const proxies = [
    `/api/proxy?url=${encodeURIComponent(url)}`,
    `https://corsproxy.io/?${encodeURIComponent(url)}`,
    `https://api.allorigins.win/get?url=${encodeURIComponent(url)}`,
  ];

  for (const proxyUrl of proxies) {
    try {
      const res = await fetch(proxyUrl);
      if (res.ok) {
        const data = await res.json();
        const html = data.html || data.contents || data;
        return { mode: 'native', confidence: 'directional', data: html };
      }
    } catch {
      continue;
    }
  }

  // MODE 5: Advisory Mode (no data available)
  return { mode: 'advisory', confidence: 'not_verified', data: null };
}

/**
 * Fetch SERP data via Apify
 */
export async function fetchSERPData(query: string, location = 'Pakistan'): Promise<FetchResult> {
  const apifyToken = localStorage.getItem('apifyToken');
  if (!apifyToken) {
    return { mode: 'advisory', confidence: 'not_verified', data: null };
  }

  try {
    const res = await fetch('/api/apify', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-apify-token': apifyToken,
      },
      body: JSON.stringify({
        actor: 'serp',
        input: {
          queries: query,
          countryCode: location === 'Pakistan' ? 'pk' : 'us',
          maxPagesPerQuery: 1,
        },
      }),
    });
    if (res.ok) {
      const data = await res.json();
      return { mode: 'apify', confidence: 'confirmed', data: data.items };
    }
  } catch {
    // Fall through
  }

  return { mode: 'advisory', confidence: 'not_verified', data: null };
}
