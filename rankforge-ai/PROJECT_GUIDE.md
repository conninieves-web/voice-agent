# RankForge AI — Complete Project Guide

---

## 1. PROJECT OVERVIEW

**RankForge AI** ek AI-powered SEO SaaS platform hai jo SEO agencies ke liye banaya ja raha hai. Ye **60+ professional SEO tools**, AI content creation, automated auditing, aur client reporting ek dashboard mein provide karta hai.

### Kya Karta Hai:
- Website SEO audit (E-E-A-T, On-Page, Technical, Speed)
- AI-powered content writing (DeepSeek/OpenAI)
- Keyword research + clustering + cannibalization detection
- Backlink analysis + link prospecting
- Schema/structured data generation
- Local SEO (rank grid, geo-tagging)
- AEO/GEO optimization (AI search readiness)
- Client-ready PDF reports
- YouTube SEO checker
- 50+ micro SEO tools

### Kiske Liye Hai:
- SEO agencies (multiple clients manage karna)
- Freelance SEO professionals
- Website owners (DIY SEO)

---

## 2. TECH STACK

| Layer | Technology | Kyun |
|-------|-----------|------|
| Frontend | React 19 + TypeScript | Modern, fast, type-safe |
| Build | Vite 6 | Super fast dev server + build |
| Styling | Tailwind CSS v4 | Utility-first, dark theme |
| Router | React Router v7 | Code-split lazy loading |
| Auth | Firebase Auth | Email/Password + Google OAuth |
| Database | Firebase Firestore | NoSQL, realtime, free tier |
| Storage | Firebase Storage | File uploads |
| Backend | Vercel Serverless Functions | Auto-scaling, zero config |
| AI | DeepSeek (primary) + OpenAI (BYOK) | Cheap + powerful |
| Data | Apify (primary) + CORS proxy (fallback) | Real crawl/SERP data |
| Charts | Recharts | React-native charts |
| PDF | jsPDF + html2canvas | Client-side PDF generation |
| Icons | Lucide React + Material Symbols | Modern icon sets |
| Hosting | Vercel | CDN + edge network |

---

## 3. HOW IT OPERATES (Architecture)

```
USER → Browser (React SPA)
         │
         ├─── Client-Side Tools (no API needed)
         │    └── HTML parsing, SEO checks, scoring
         │
         ├─── /api/proxy (CORS Proxy)
         │    └── Fetch target websites for analysis
         │
         ├─── /api/apify (Data Layer)
         │    └── Real crawl, SERP, maps data
         │
         ├─── /api/deepseek (AI Brain)
         │    └── Beyond SEO prompts → smart output
         │
         └─── Firebase (Storage)
              ├── Auth (users)
              ├── Firestore (data, quotas, audits)
              └── Storage (files, screenshots)
```

### Data Flow for an Audit:
1. User enters URL + clicks "Run Audit"
2. **Quota check** — daily/weekly limits verified (95% = auto-stop)
3. **Data fetch** — Apify (if token) → CORS proxy (fallback) → Advisory mode
4. **Analysis** — Client-side HTML parsing OR AI processing (DeepSeek)
5. **Results** — Scores, findings, recommendations displayed
6. **Confidence badge** — Shows data source + reliability level
7. **Export** — PDF report or CSV download

### The "Brain" (Beyond SEO):
Every AI call goes through `buildPrompt()` which prepends the Beyond SEO system prompt:
- No-fluff rules (every recommendation needs: Issue → Evidence → Impact → Fix → Priority)
- Data quality labels (Confirmed/Directional/Estimated/Not Verified)
- Never invent data
- Focus on real outcomes (not just traffic)

---

## 4. QUOTA SYSTEM (Daily/Weekly Auto-Stop)

### How It Works:
- Each user has daily + weekly audit limits based on plan
- When EITHER quota reaches **95%**, ALL running tasks are paused
- Tasks resume automatically next day (daily) or next Monday (weekly)
- Usage is tracked in Firestore `usageLimits/{userId}`

### Plan Limits:

| Plan | Daily Audits | Weekly Audits | AI Tokens/Day |
|------|-------------|--------------|---------------|
| Free | 10 | 50 | 5,000 |
| Professional | 50 | 300 | 50,000 |
| Enterprise | 200 | 1,200 | 200,000 |
| Lifetime | 500 | 3,000 | 500,000 |

### UI Behavior:
- QuotaBar shows progress (green < 80%, yellow 80-94%, red 95%+)
- At 95%: "PAUSED" badge appears, all tool buttons disabled
- At 95%: warning message shown to user

---

## 5. SECURITY FEATURES

| Feature | Implementation | Location |
|---------|---------------|----------|
| SSRF Protection | Private IP blocklist (127.x, 10.x, 192.168.x, etc.) | api/proxy.ts + brain/dataLayer.ts |
| Rate Limiting | 30 requests/minute per IP | api/proxy.ts |
| Request Size Limit | Max 5MB response | api/proxy.ts |
| Auth Protection | Firebase Auth + ProtectedRoute component | App.tsx |
| Firestore Rules | Owner-or-admin pattern, deny-all default | firestore.rules |
| API Key Isolation | BYOK keys in localStorage only, never sent to our server | SettingsPage.tsx |
| CORS Headers | Properly configured on all API routes | api/*.ts |
| Input Validation | URL format + required fields checked | All tools |
| Error Boundaries | App-level crash protection | ErrorBoundary.tsx |
| Admin Protection | Double-check isAdmin before rendering admin routes | AuthContext.tsx |

---

## 6. DATABASE SCHEMA (Firestore)

### Current Collections:
```
users/{userId}          — Profile, plan level, admin flag
usageLimits/{userId}    — Daily/weekly quota tracking
projects/{projectId}    — User's SEO projects
audits/{auditId}        — Cached audit results
roadmaps/{roadmapId}    — 30/60/90 day plans
payments/{paymentId}    — Payment records + approval
tickets/{ticketId}      — Support tickets
tools/{cacheId}         — Tool result cache
scheduledAudits/{id}    — Automated audit schedules
```

### Planned Collections (not yet built):
```
organizations/{orgId}   — Agency/team model
clients/{clientId}      — Client management
guestPosts/{postId}     — Marketplace listings
affiliates/{userId}     — Affiliate program
courseProgress/{id}      — LMS progress tracking
nicheSubmissions/{id}   — Niche site submissions
```

---

## 7. COST BREAKDOWN

### To Build:
| Item | Cost |
|------|------|
| Development (AI-assisted) | $0 |
| Total | **$0** |

### Monthly Running Cost:

| Scale | Firebase | Vercel | DeepSeek | Domain | Total |
|-------|----------|--------|----------|--------|-------|
| 0-100 users | $0 | $0 | $2-5 | $1 | **$3-6/mo** |
| 100-1K users | $5-15 | $20 | $10-30 | $1 | **$36-66/mo** |
| 1K-10K users | $30-100 | $20-50 | $50-200 | $1 | **$100-350/mo** |

---

## 8. WHAT'S BEEN BUILT (Current State)

| Component | Status | Notes |
|-----------|--------|-------|
| Project foundation (Vite+React+TS) | DONE | All deps correct |
| Tailwind CSS v4 dark theme | DONE | Custom variables |
| Firebase Auth (Email+Google) | DONE | Auto profile creation |
| Dashboard Layout + Sidebar | DONE | 50+ nav items, responsive |
| Quota System (95% auto-stop) | DONE | Daily + Weekly |
| Security (SSRF, rate limit) | DONE | On proxy + data layer |
| Beyond SEO Brain (prompts) | DONE | System prompt + 6 tools |
| Data Layer (Apify + fallback) | DONE | 3-layer fallback |
| E-E-A-T Audit Tool | DONE | 19 checks, scoring |
| On-Page SEO Checker | DONE | 13+ checks + keyword |
| API Routes (3) | DONE | proxy, apify, deepseek |
| Firestore Rules | DONE | Owner-or-admin pattern |
| Error Boundary | DONE | Crash protection |
| Settings (BYOK keys) | DONE | localStorage storage |

---

## 9. WHAT NEEDS TO BE DONE (Pending)

### Phase 4-6 (Next Priority):
- [ ] Site Audit Tool (crawl-based analysis)
- [ ] Speed Test (PageSpeed API)
- [ ] AI Content Writer (12-step pipeline)
- [ ] Keyword Research (discovery + clustering)
- [ ] Backlinks Audit + Link Prospector
- [ ] NLP Tools (entities, n-grams)
- [ ] Schema Generator (50+ types)

### Phase 7-11:
- [ ] Local SEO (Rank Grid Pro, Image Geo Tagger)
- [ ] YouTube SEO Checker
- [ ] GSC + Bing Webmaster integration
- [ ] Bulk Analysis system
- [ ] 50+ micro SEO tools

### Phase 12-17:
- [ ] LMS / Courses System
- [ ] Marketplace (Guest Posts)
- [ ] Admin Panel
- [ ] Payment System (PayPal + manual approval)
- [ ] Affiliate System
- [ ] Final deployment (Vercel + Firebase deploy)

### Improvements (Post-launch):
- [ ] Agency team model (organizations)
- [ ] Client management
- [ ] Scheduled auto-audits (Vercel Cron)
- [ ] White-label reports
- [ ] Email notifications
- [ ] 2FA authentication
- [ ] Internationalization (Urdu, Hindi)
- [ ] Desktop app (Electron)

---

## 10. HOW TO ADD MORE FEATURES

### Adding a New Tool:
1. Create `/src/pages/tools/NewTool.tsx`
2. Add route in `App.tsx` (lazy loaded)
3. Import appropriate prompt from `brain/prompts.ts`
4. Use `fetchSEOData()` for data
5. Use `consumeQuota('audit')` before processing
6. Show confidence badge
7. Add to sidebar nav in `DashboardLayout.tsx`

### Adding a New API Route:
1. Create `/api/new-route.ts`
2. Add CORS headers
3. Add rate limiting if needed
4. Add to Vite proxy config (dev mode)

### Adding Beyond SEO Brain to a Tool:
```typescript
import { buildPrompt, EEAT_INSTRUCTION } from '../brain/prompts';

const { systemInstruction, prompt } = buildPrompt(EEAT_INSTRUCTION, url, crawlData);
const response = await fetch('/api/deepseek', {
  method: 'POST',
  body: JSON.stringify({ systemInstruction, prompt }),
});
```

---

## 11. DEPLOYMENT INSTRUCTIONS

```bash
# 1. Install Vercel CLI
npm i -g vercel

# 2. Login
vercel login

# 3. Set environment variables
vercel env add DEEPSEEK_API_KEY
vercel env add APIFY_API_TOKEN  # optional (shared)
vercel env add VITE_FIREBASE_API_KEY
vercel env add VITE_FIREBASE_AUTH_DOMAIN
vercel env add VITE_FIREBASE_PROJECT_ID
vercel env add VITE_FIREBASE_STORAGE_BUCKET
vercel env add VITE_FIREBASE_MESSAGING_SENDER_ID
vercel env add VITE_FIREBASE_APP_ID

# 4. Deploy
vercel --prod

# 5. Deploy Firestore rules
firebase deploy --only firestore:rules
```

---

*Generated: June 8, 2026*
*Project: RankForge AI — SEO SaaS Platform*
*For: conninieves SEO Agency*
