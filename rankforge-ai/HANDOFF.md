# RankForge AI — Handoff Instructions for Next Session

## Project Location
```
Repository: conninieves-web/voice-agent
Branch: devin/1780913204-rankforge-ai-seo-platform
Directory: /rankforge-ai/
```

## What Has Been Completed (Phase 1-3 Core)

### ✓ Phase 1: Project Foundation
- Vite + React 19 + TypeScript (FIXED — original was missing React)
- Tailwind CSS v4 with @tailwindcss/vite plugin
- Dark theme with exact color variables
- Google Fonts (Manrope) + Material Symbols
- Path aliases configured (@/)
- ESLint setup

### ✓ Phase 2: Firebase Auth + Firestore
- Firebase initialization (src/lib/firebase.ts)
- AuthContext with Email/Password + Google OAuth
- User profile auto-creation on first login
- Admin detection by email
- Protected route component
- Firestore security rules (firestore.rules)

### ✓ Phase 3: Dashboard Layout + Routing
- Collapsible sidebar with 50+ navigation items
- All route groups (Technical SEO, AI Content, Semantic, Link Building, Keywords, Schema, Local, GEO/AI, YouTube, Integrations, Learn, SEO Tools, Marketplace, Support)
- Code-split lazy loading (React.lazy + Suspense)
- Mobile responsive (overlay sidebar)
- Active route highlighting
- Error Boundary component

### ✓ NEW: Quota System (Daily/Weekly with 95% Auto-Stop)
- QuotaContext with per-plan limits
- 95% threshold auto-pause mechanism
- Visual QuotaBar component with progress bars
- Firestore-backed usage tracking
- Auto-reset daily/weekly

### ✓ NEW: Security Features
- SSRF protection on CORS proxy (private IPs blocked)
- Rate limiting on proxy endpoint (30 req/min)
- Request size limits (5MB max)
- Input validation on all API routes
- CORS headers properly configured

### ✓ Beyond SEO Brain Layer
- prompts.ts with BEYOND_SEO_BRAIN system prompt
- Per-tool instructions (EEAT, OnPage, Keyword, Backlink, AEO/GEO, Roadmap)
- buildPrompt() helper function
- dataLayer.ts with Apify-first + CORS fallback chain

### ✓ API Routes (Vercel Serverless)
- /api/proxy — CORS proxy with SSRF protection + rate limiting
- /api/apify — Apify actor runner with credit-safe defaults
- /api/deepseek — DeepSeek AI chat completions

### ✓ Working Tool Pages
- E-E-A-T Audit Tool (19 automated checks, scoring, confidence badges)
- On-Page SEO Checker (13+ checks with keyword analysis)

---

## What's PENDING (Next Steps)

### Priority 1 — Complete More Tools (Phase 4-6)
1. Site Audit Tool (full site crawl analysis)
2. Speed Test (PageSpeed API integration)
3. AI Content Writer (12-step process with DeepSeek)
4. Keyword Research tools (discovery, clustering, cannibalization)
5. Backlinks Audit + AI Link Prospector
6. NLP tools (entities, n-grams, skip-grams)

### Priority 2 — More API Routes (Phase 7-10)
7. /api/openai — BYOK OpenAI/Claude proxy
8. /api/pagespeed — Google PageSpeed API
9. /api/gsc-token — Google Search Console OAuth
10. /api/webmaster-api — Bing Webmaster proxy

### Priority 3 — Beyond SEO Integration (Steps A-H from guide)
11. Copy beyond-seo/ folder into src/brain/beyond-seo/
12. Wire each tool to use buildPrompt() with correct instruction
13. Add confidence badges to all tool outputs
14. Implement PDF report generator (20-section structure)
15. Add CSV export templates

### Priority 4 — Additional Features
16. Admin Panel (Phase 14)
17. Payment System with manual approval (Phase 15)
18. LMS / Courses System (Phase 12)
19. Marketplace + Guest Posts (Phase 13)
20. Affiliate System (Phase 16)

### Priority 5 — Improvements
21. Agency/Team model (organizations collection)
22. Client management system
23. Scheduled auto-audits (Vercel Cron)
24. White-label PDF reports
25. Email notifications (SendGrid/Resend)
26. 2FA authentication
27. Dark/Light mode toggle
28. Desktop app (Electron wrapper)

---

## How to Continue

```bash
# 1. Clone and checkout branch
git clone https://github.com/conninieves-web/voice-agent.git
cd voice-agent
git checkout devin/1780913204-rankforge-ai-seo-platform
cd rankforge-ai

# 2. Install dependencies
npm install

# 3. Set up environment
cp .env.example .env.local
# Fill in Firebase config values

# 4. Run dev server
npm run dev
```

## File Tree
See FILE_TREE.md for complete structure.

## Key Architecture Decisions
- **Client-side audits** — Most SEO checks run in browser (DOMParser), no API needed
- **Apify-first data** — Real crawl/SERP data when token available, CORS proxy fallback
- **BYOK model** — Users bring their own API keys (stored in localStorage)
- **Quota system** — Per-plan daily/weekly limits, 95% auto-stop
- **Beyond SEO brain** — Every AI call gets the no-fluff system prompt prepended
- **Confidence labels** — All outputs show data source + confidence level
