import type { VercelRequest, VercelResponse } from '@vercel/node';

const ACTORS: Record<string, string> = {
  crawl: 'apify/website-content-crawler',
  scrape: 'apify/web-scraper',
  serp: 'apify/google-search-scraper',
  trends: 'apify/google-trends-scraper',
  maps: 'compass/crawler-google-places',
  reviews: 'compass/Google-Maps-Reviews-Scraper',
  pagespeed: 'alizarin_refrigerator-owner/pagespeed-insights',
};

// Credit-safe defaults (enforced server-side)
const CREDIT_LIMITS: Record<string, Record<string, number>> = {
  crawl: { maxCrawlPages: 50 },
  scrape: { maxCrawlPages: 1 },
  serp: { maxPagesPerQuery: 1 },
  maps: { maxResults: 20 },
};

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, x-apify-token');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });

  const { actor, input } = req.body || {};
  if (!actor) return res.status(400).json({ error: 'Actor name required' });

  // Token: user-provided OR server env var
  const token = (req.headers['x-apify-token'] as string) || process.env.APIFY_API_TOKEN;
  if (!token) return res.status(400).json({ error: 'Apify token required. Set in Settings or contact admin.' });

  const actorId = ACTORS[actor] || actor;

  // Enforce credit-safe limits
  const safeInput = { ...input };
  const limits = CREDIT_LIMITS[actor];
  if (limits) {
    Object.entries(limits).forEach(([key, maxVal]) => {
      if (!safeInput[key] || safeInput[key] > maxVal) {
        safeInput[key] = maxVal;
      }
    });
  }

  try {
    const apiUrl = `https://api.apify.com/v2/acts/${actorId.replace('/', '~')}/run-sync-get-dataset-items?token=${token}`;

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(safeInput),
    });

    if (!response.ok) {
      const errorText = await response.text();
      return res.status(response.status).json({ error: `Apify error: ${errorText}` });
    }

    const items = await response.json();
    res.status(200).json({ items, source: 'apify', actor: actorId });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Apify call failed';
    res.status(500).json({ error: message });
  }
}
