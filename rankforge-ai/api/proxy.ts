import type { VercelRequest, VercelResponse } from '@vercel/node';

// SSRF Protection: block private/internal IPs
const BLOCKED_PATTERNS = [
  /^https?:\/\/localhost/i,
  /^https?:\/\/127\./,
  /^https?:\/\/10\./,
  /^https?:\/\/192\.168\./,
  /^https?:\/\/172\.(1[6-9]|2[0-9]|3[0-1])\./,
  /^https?:\/\/0\./,
  /^https?:\/\/\[::1\]/,
  /^https?:\/\/169\.254\./, // link-local
  /^https?:\/\/fc00:/,      // IPv6 private
  /^https?:\/\/fe80:/,      // IPv6 link-local
];

function isBlocked(url: string): boolean {
  return BLOCKED_PATTERNS.some((p) => p.test(url));
}

// Simple in-memory rate limiter
const rateLimiter = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 30; // requests per minute
const RATE_WINDOW = 60_000;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimiter.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimiter.set(ip, { count: 1, resetAt: now + RATE_WINDOW });
    return true;
  }
  if (entry.count >= RATE_LIMIT) return false;
  entry.count++;
  return true;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  if (req.method === 'OPTIONS') return res.status(200).end();

  const { url } = req.query;
  if (!url || typeof url !== 'string') {
    return res.status(400).json({ error: 'URL parameter required' });
  }

  // Security checks
  if (isBlocked(url)) {
    return res.status(403).json({ error: 'Blocked: private/internal URLs not allowed' });
  }

  // Rate limiting
  const clientIP = (req.headers['x-forwarded-for'] as string)?.split(',')[0] || 'unknown';
  if (!checkRateLimit(clientIP)) {
    return res.status(429).json({ error: 'Rate limit exceeded. Try again in 1 minute.' });
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);

    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; RankForgeBot/1.0; +https://rankforge.ai)',
      },
      redirect: 'follow',
      signal: controller.signal,
    });

    clearTimeout(timeout);

    const html = await response.text();

    // Limit response size (max 5MB)
    if (html.length > 5_000_000) {
      return res.status(413).json({ error: 'Response too large (>5MB)' });
    }

    res.status(200).json({
      html,
      status: response.status,
      url: response.url,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Fetch failed';
    res.status(500).json({ error: message });
  }
}
