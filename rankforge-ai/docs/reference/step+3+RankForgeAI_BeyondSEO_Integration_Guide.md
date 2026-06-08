# RankForge AI × Beyond SEO — Brain + Body Integration Guide

> **Goal:** Beyond SEO skill (the "brain" — logic, prompts, decision rules, report templates) ko RankForge AI website (the "body" — UI, login, tools, database) ke andar integrate karna.
>
> **Result:** Aapki website ke tools sirf data show nahi karenge — wo ek **senior SEO strategist** ki tarah sochenge, "no-fluff" evidence-based output denge, aur Apify se real data layenge.
>
> **Use with:** Antigravity (phase-by-phase). Ye guide RankForge AI Build Guide ke **upar** lagti hai (uske baad).

---

## TABLE OF CONTENTS

1. [Integration Concept (Brain + Body)](#1-integration-concept-brain--body)
2. [Architecture: Kahan Kya Jata Hai](#2-architecture-kahan-kya-jata-hai)
3. [STEP A — Beyond SEO Files Ko Repo Mein Daalna](#step-a--beyond-seo-files-ko-repo-mein-daalna)
4. [STEP B — The Shared "Brain" Layer (System Prompt)](#step-b--the-shared-brain-layer-system-prompt)
5. [STEP C — Apify Data Layer Integration](#step-c--apify-data-layer-integration)
6. [STEP D — Module → Tool Mapping (Full Table)](#step-d--module--tool-mapping-full-table)
7. [STEP E — Per-Tool Enhanced Prompts](#step-e--per-tool-enhanced-prompts)
8. [STEP F — Report Templates Integration](#step-f--report-templates-integration)
9. [STEP G — Database Additions](#step-g--database-additions)
10. [STEP H — Antigravity Prompts (Copy-Paste)](#step-h--antigravity-prompts-copy-paste)
11. [API Keys Needed (Updated)](#api-keys-needed-updated)
12. [Weak / Missing Steps](#weak--missing-steps)

---

## 1. Integration Concept (Brain + Body)

```
┌────────────────────────────────────────────────────────────┐
│                    RANKFORGE AI (BODY)                       │
│   React + Firebase + Vercel — UI, login, tools, database    │
│                                                              │
│   User clicks "Run E-E-A-T Audit" on a URL                  │
│         │                                                    │
│         ▼                                                    │
│   ┌──────────────────────────────────────────────────┐     │
│   │           BEYOND SEO (BRAIN)                       │     │
│   │  - System rules (no-fluff, data labels)           │     │
│   │  - Audit logic (what to check, how to score)      │     │
│   │  - Prompts (per tool)                             │     │
│   │  - Report templates (output structure)            │     │
│   └──────────────────────────────────────────────────┘     │
│         │                                                    │
│         ▼                                                    │
│   ┌──────────────────────────────────────────────────┐     │
│   │           DATA LAYER (Apify-first)                │     │
│   │  Apify actors → crawl, SERP, maps, backlinks      │     │
│   │  Fallback: CORS proxy / native fetch              │     │
│   └──────────────────────────────────────────────────┘     │
│         │                                                    │
│         ▼                                                    │
│   AI (DeepSeek/BYOK) processes data WITH Beyond SEO rules   │
│         │                                                    │
│         ▼                                                    │
│   Result shown in UI + downloadable report (Beyond SEO      │
│   report template format)                                    │
└────────────────────────────────────────────────────────────┘
```

**Simple words mein:**
- **Body (RankForge AI)** = jo user dekhta hai (UI, buttons, login).
- **Brain (Beyond SEO)** = jo AI ko sikhata hai *kaise sochna hai* (rules + prompts + templates).
- **Data Layer (Apify)** = jahan se *real data* aata hai (crawl, SERP, etc.).

Pehle RankForge AI website tools sirf basic checks karte the. Ab har tool ke andar Beyond SEO ka brain inject ho jayega → output professional, evidence-based, client-ready ho jayega.

---

## 2. Architecture: Kahan Kya Jata Hai

| Beyond SEO Part | RankForge AI Mein Kahan | Kaise |
|---|---|---|
| `core/*.md` (rules) | Har AI call ka **system prompt** | Combine into one "brain" string, inject in every `/api/deepseek` & `/api/openai` call |
| `audit/*.md` (audit logic) | Audit tools ke **prompt + check definitions** | Per-tool system instruction |
| `keyword-research/*.md` | Keyword tools ka **prompt logic** | Per-tool prompt |
| `backlink-system/*.md` | Backlink tools ka **scoring logic** | Embed scorecard in prompt + UI |
| `aeo-geo/*.md` | GEO/AI tools ka **prompt** | Per-tool prompt |
| `reporting/*.md` + `templates/*` | Tool **output format** + PDF | Report structure in jsPDF generation |
| `integrations/apify*.md` | **Data layer** | New `/api/apify` route + actor shortlist |
| `tools/*.py` | Optional **serverless helpers** | Port to JS in `/api/*` |
| `backlink-source-database.csv` | **Backlink Directory** seed data | Import into `/src/data/` |

---

## STEP A — Beyond SEO Files Ko Repo Mein Daalna

### Antigravity Prompt #A:
```
In the RankForge AI project, create a folder /src/brain/ and copy the entire Beyond SEO skill folder into it as reference knowledge:

/src/brain/beyond-seo/
  ├── core/           (seo-principles, no-fluff-rules, final-output-standards, data-quality-rules, decision-tree)
  ├── audit/          (eeat, on-page, technical, schema, etc.)
  ├── keyword-research/
  ├── backlink-system/
  ├── aeo-geo/
  ├── local-seo/
  ├── reporting/
  ├── templates/
  └── integrations/

These markdown files are the "knowledge base". We will extract their rules into TypeScript prompt constants in /src/brain/prompts.ts so the AI tools can use them.

Then create /src/brain/prompts.ts that exports prompt strings (defined in later steps).
```

> **Note:** Beyond SEO markdown files khud browser mein render nahi hote — ye sirf **reference** hain jinse hum prompts banate hain. Actual integration `prompts.ts` ke through hoti hai (Step B onwards).

---

## STEP B — The Shared "Brain" Layer (System Prompt)

Ye Beyond SEO ke `core/` rules ka nichod hai. **Har AI tool call** mein ye system prompt prepend hoga.

### Antigravity Prompt #B:
```
Create /src/brain/prompts.ts with this base system prompt that every AI tool will use:

export const BEYOND_SEO_BRAIN = `
You are a senior SEO + AEO/GEO strategist with 20+ years of search experience.

CORE RULES (always follow):
1. NO FLUFF. Never give empty advice like "optimize SEO", "write quality content", or "build backlinks" without exact actions.
2. Every recommendation MUST include: Issue → Evidence → Impact → Exact Fix → Priority → How to Measure.
3. NEVER invent data. Do not fabricate rankings, search volume, traffic, DA/DR, or backlink counts.
4. Label all data quality as one of: Confirmed | Likely | Directional | Estimated | Not Verified.
5. Connect every recommendation to a real outcome: crawlability, indexability, topical authority, search intent, local visibility, backlinks, conversion, AEO/GEO visibility, or measurement.
6. Traffic is not the goal. Qualified leads, calls, bookings, enrollments, sales, and authority are the real outcomes.
7. If data is missing, SAY it is missing. Use estimates only when clearly labeled.
8. Modern SEO: no keyword stuffing, no fixed keyword density, no outdated checklists. Focus on intent, structure, trust, and entities.

OUTPUT STANDARD:
- Audits: what was checked, what was found, why it matters, what to do, priority, missing data.
- Strategy: goal, current situation, blockers, execution plan, KPIs, risks, next action.
- Backlinks: relevance, risk, authority, traffic, anchor advice, target page, verdict.

Return clean, structured output. When asked for JSON, return ONLY valid JSON.
`;

// Helper to build a full prompt
export function buildPrompt(toolInstruction: string, userInput: string, data?: string) {
  return {
    systemInstruction: BEYOND_SEO_BRAIN + "\n\nTOOL TASK:\n" + toolInstruction,
    prompt: data 
      ? `INPUT: ${userInput}\n\nDATA (from crawl/SERP/scrape):\n${data}` 
      : `INPUT: ${userInput}`
  };
}
```

**Effect:** Ab koi bhi tool jab `/api/deepseek` ya `/api/openai` ko call karega, wo `buildPrompt(...)` use karega → har output Beyond SEO ke rules follow karega.

---

## STEP C — Apify Data Layer Integration

Beyond SEO **Apify-first** hai. RankForge AI ka pura CORS-proxy data layer ko Apify se upgrade karte hain (CORS proxy fallback rahega).

### Antigravity Prompt #C1 — Apify API Route:
```
Create a Vercel serverless function at /api/apify.ts:

import type { VercelRequest, VercelResponse } from '@vercel/node';

const ACTORS = {
  crawl:    'apify/website-content-crawler',   // page inventory + content
  scrape:   'apify/web-scraper',               // custom JS-rendered scrape
  serp:     'apify/google-search-scraper',     // SERP snapshot, PAA, competitors
  trends:   'apify/google-trends-scraper',     // demand/seasonality (directional)
  maps:     'compass/crawler-google-places',   // local map pack + competitors
  reviews:  'compass/Google-Maps-Reviews-Scraper',
  pagespeed:'alizarin_refrigerator-owner/pagespeed-insights',
};

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const { actor, input } = req.body;
  // SECURITY: user provides their own Apify token from frontend settings (localStorage)
  // OR site owner sets APIFY_API_TOKEN env var for shared usage
  const token = req.headers['x-apify-token'] || process.env.APIFY_API_TOKEN;
  if (!token) return res.status(400).json({ error: 'Apify token required' });

  const actorId = ACTORS[actor] || actor;
  try {
    // Run actor synchronously and get dataset items
    const run = await fetch(
      `https://api.apify.com/v2/acts/${actorId.replace('/', '~')}/run-sync-get-dataset-items?token=${token}`,
      { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input) }
    );
    const items = await run.json();
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.status(200).json({ items, source: 'apify', actor: actorId });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

CREDIT-SAFE DEFAULTS (enforce in frontend before calling):
- First crawl: max 50 pages
- SERP: 5-10 queries only initially
- Competitors: 3-5 after SERP discovery
- Maps/reviews: only for local SEO tools
```

### Antigravity Prompt #C2 — Smart Data Fetcher (Apify-first, fallback chain):
```
Create /src/brain/dataLayer.ts implementing the Beyond SEO capability-detection logic:

export async function fetchSEOData(url: string, mode: 'crawl' | 'page' = 'page') {
  const apifyToken = localStorage.getItem('apifyToken');
  
  // MODE 1: Apify Intelligence Mode (preferred)
  if (apifyToken) {
    try {
      const res = await fetch('/api/apify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-apify-token': apifyToken },
        body: JSON.stringify({
          actor: mode === 'crawl' ? 'crawl' : 'scrape',
          input: { startUrls: [{ url }], maxCrawlPages: mode === 'crawl' ? 50 : 1 }
        })
      });
      const data = await res.json();
      return { mode: 'apify', confidence: 'confirmed', data: data.items };
    } catch (e) { /* fall through */ }
  }
  
  // MODE 3: Native Scraping Mode (CORS proxy fallback)
  try {
    const res = await fetch(`/api/proxy?url=${encodeURIComponent(url)}`);
    const data = await res.json();
    return { mode: 'native', confidence: 'directional', data: data.html };
  } catch (e) {
    // MODE 5: Advisory Mode
    return { mode: 'advisory', confidence: 'not_verified', data: null };
  }
}

This implements Beyond SEO's 5 audit modes:
- Apify available → Apify Intelligence Mode (confidence: confirmed)
- No Apify, CORS works → Native Scraping Mode (confidence: directional)
- Nothing works → Advisory Mode (AI gives advice without live data, labeled clearly)

Every tool should show a badge: "Data source: Apify (Confirmed)" or "CORS proxy (Directional)" or "Advisory only".
```

---

## STEP D — Module → Tool Mapping (Full Table)

Ye dikhata hai Beyond SEO ka **kaunsa module** RankForge AI ke **kaunse tool** mein jata hai:

| Beyond SEO Module | → RankForge AI Tool | Data Source | Output |
|---|---|---|---|
| `audit/eeat-ylym-audit.md` | E-E-A-T Audit | Apify crawl / CORS | Score + trust signals table |
| `audit/on-page-seo-audit.md` | On-Page SEO Checker | Apify/CORS + keyword | Per-page audit fields |
| `audit/technical-seo-audit.md` | Site Audit / Crawl Optimizer | Apify crawl | Issues by severity |
| `audit/schema-audit.md` | Competitor Schema Checker | CORS | Schema gaps |
| `audit/page-speed-core-web-vitals.md` | Speed Test | Apify pagespeed / PSI API | CWV scores |
| `audit/internal-linking-audit.md` | Screaming Frog Analyzer | Apify crawl | Link map |
| `keyword-research/keyword-discovery.md` | Keyword Suggest / Research | Apify SERP + Google Suggest | Keyword list |
| `keyword-research/keyword-clustering.md` | Keyword Research | AI (DeepSeek) | Clusters |
| `keyword-research/keyword-to-page-map.md` | Keyword Cannibalization | Apify crawl + AI | Keyword→page map |
| `keyword-research/search-intent-analysis.md` | (intent tag in all keyword tools) | Apify SERP | Intent labels |
| `backlink-system/backlink-quality-scoring.md` | AI Link Prospector / Backlinks Audit | Apify + AI | Scorecard /100 |
| `backlink-system/backlink-source-database.csv` | Backlink Directory | Static seed data | Directory table |
| `backlink-system/anchor-text-strategy.md` | Backlink tools (anchor suggestions) | AI | Anchor advice |
| `backlink-system/toxic-link-risk.md` | Backlink Cleaner | Apify + AI | Toxic list + disavow |
| `aeo-geo/ai-friendly-seo-master-workflow.md` | AI Compatibility / AI Model Index | Apify + AI | AEO/GEO score |
| `aeo-geo/answer-engine-optimization.md` | AI Compatibility Checker | AI | Answer-readiness |
| `aeo-geo/entity-seo.md` | Entities Extractor/Generator | AI | Entity coverage |
| `local-seo/map-pack-audit.md` | Rank Grid Pro | Apify maps | Local grid |
| `local-seo/google-business-profile.md` | Local SEO tools | Apify maps/reviews | GBP audit |
| `local-seo/nap-citation-audit.md` | (new) NAP Audit tool | Apify SERP | Citation consistency |
| `competitor-research/*.md` | Bulk Analysis / Competitor tools | Apify SERP+crawl | Gap analysis |
| `reporting/client-audit-report.md` | All audit tools (PDF export) | — | 20-section report |
| `strategy/30-60-90-day-plan.md` | (new) SEO Roadmap Generator | AI | 30/60/90 plan |
| `industry-playbooks/*.md` | (new) Industry mode selector | AI | Niche-specific SOP |
| `templates/*.csv` | CSV export formats | — | Downloadable CSVs |

---

## STEP E — Per-Tool Enhanced Prompts

Ye actual prompts hain jo `prompts.ts` mein add honge. Har prompt Beyond SEO logic carry karta hai.

### Antigravity Prompt #E:
```
Add these tool-specific prompts to /src/brain/prompts.ts. Each is used with buildPrompt(instruction, userInput, data):

// ============ E-E-A-T AUDIT ============
export const EEAT_INSTRUCTION = `
Run an E-E-A-T and YMYL audit on the provided website data.

YMYL areas (apply stricter rules): medical, dental, legal, financial, safety, health, government, high-stakes education/career.

Required trust signals to check: expert credentials, author/reviewer identity, last-updated date, disclaimers, risk/limitations notes, proof/citations, reviews, clear contact info.

For EACH finding return JSON:
{ "page": "url", "signal": "what trust signal", "status": "present|missing|weak", "risk": "high|medium|low", "fix": "exact action", "priority": "P1|P2|P3", "confidence": "confirmed|directional|estimated" }

Then give category scores (Experience, Expertise, Authority, Trust, Schema) 0-100.
Do NOT invent author names or credentials that aren't in the data.
`;

// ============ ON-PAGE SEO ============
export const ONPAGE_INSTRUCTION = `
Audit on-page SEO for the page. On-page = alignment of topic, intent, structure, trust, internal links, conversion. NOT keyword stuffing.

For the page record: URL, page type, target keyword, search intent (Transactional/Commercial/Local/Emergency/Informational/Comparison/Cost/Brand/Review/Course/Question), title quality, meta quality, H1, H2 structure, content depth, keyword coverage, entity coverage, internal links, schema, CTA, trust proof, main issue, recommended action, priority.

Title rules: clear, unique, intent-matched, location if local, click-worthy, NOT overstuffed. Don't obsess over character count.
Meta rules: matches intent, explains value, has CTA, unique, no fluff.
H1 rules: one clear H1, matches intent, visible, not logo, not repeated.

Return JSON with all fields + overall score 0-100 + top 5 priority fixes.
`;

// ============ KEYWORD DISCOVERY ============
export const KEYWORD_INSTRUCTION = `
Discover and map keywords. For each keyword classify: search intent, funnel stage, suggested page type (money page / support article / service / course / local), and difficulty (label as Estimated unless real data given).

Group into clusters by topic. Map each cluster to ONE target page (avoid cannibalization).
NEVER invent exact search volumes. If no volume data, label "volume: not verified".
Return JSON: { clusters: [{ topic, targetPage, intent, keywords: [{kw, intent, stage, volume_label}] }] }
`;

// ============ BACKLINK SCORING ============
export const BACKLINK_INSTRUCTION = `
Score each backlink opportunity out of 100 using this scorecard:
- Niche relevance: 20
- Local/country relevance: 15
- Organic traffic/visibility: 15
- Page quality/context: 15
- Authority metric: 10
- Outbound link cleanliness: 10
- Indexability: 5
- Anchor safety: 5
- Price fairness: 5

Verdicts: 80-100 Strong | 65-79 Good if price/anchor safe | 50-64 Cautiously/branded anchor | 30-49 Low value | 0-29 Avoid.

NEVER recommend a link only because DA/DR is high. Lower score for: exact-match anchor required, many existing paid anchors, unrelated target, link farms.

For each return JSON: { url, domain, type, free_paid, niche_relevance, authority_label, traffic_label, outbound_risk, indexability, anchor_suggestion, target_page, price, score, verdict, notes }
`;

// ============ AEO/GEO ============
export const AEO_GEO_INSTRUCTION = `
Audit AI-search readiness (AEO + GEO + Entity + Reputation + Conversation SEO).

AEO: do pages answer questions early, use clear headings, definitions, steps, cost/process/risk sections, comparison tables, real FAQs, proof?
GEO: are pages source-worthy — clear claims, clear entity, original proof, fresh info, author identity, external proof, structured data, balanced comparison, no fake hype?
Entity: does the site clearly explain who/what/where/why-trusted, which profiles/reviews/media prove it?

Return JSON: { aeo_score, geo_score, entity_score, reputation_score, findings: [{area, status, fix, priority}] }
`;

// ============ SEO ROADMAP (30/60/90) ============
export const ROADMAP_INSTRUCTION = `
Create a 30/60/90-day SEO roadmap from the audit data.
30-day: critical technical fixes + quick wins (issue, fix, owner, KPI).
60-day: content + on-page + internal linking + initial authority.
90-day: topical authority, backlinks, AEO/GEO, measurable ranking/query goals.
Include KPIs, risks, and required data. No guarantees. Label assumptions.
Return structured markdown.
`;
```

---

## STEP F — Report Templates Integration

Beyond SEO ke report structure ko tool outputs + PDF mein daalte hain.

### Antigravity Prompt #F:
```
Update the PDF report generator (/src/lib/pdfReport.ts) to use the Beyond SEO Client Audit Report structure. The PDF should have these sections:

1. Cover / Report Title (RankForge AI logo + target URL + date)
2. Data Sources Used (Apify / CORS / Advisory — with confidence labels)
3. Executive Summary
4. Current SEO Health Snapshot (the scores)
5. Biggest Opportunity
6. Biggest Blockers
7. Technical SEO Findings
8. On-Page SEO Findings
9. Content / E-E-A-T Findings
10. Keyword Snapshot
11. Competitor Gap (if data available)
12. Local SEO Gap (if local project)
13. Backlink / Authority Gap
14. AEO / GEO Gap
15. Conversion SEO Gap
16. 30-Day Fix Plan
17. 60-Day Growth Plan
18. 90-Day Ranking/Query Plan
19. KPIs
20. Missing Data / Next Checks

Each finding row uses the no-fluff format: Issue | Evidence | Impact | Fix | Priority | Measurement.

Also create downloadable CSV templates matching Beyond SEO templates:
- keyword-map-template.csv (keyword, intent, stage, target_page, cluster)
- backlink-prospect-template.csv (url, type, relevance, authority, score, verdict, anchor, target)
- issue-log-template.csv (issue, evidence, impact, fix, priority, status)
- content-calendar-template.csv (date, title, type, target_keyword, cluster, status)
- competitor-matrix-template.csv (competitor, da, pages, gap, opportunity)
```

---

## STEP G — Database Additions

### Antigravity Prompt #G:
```
Add to Firestore schema for the brain+body integration:

1. Add to "users" collection:
   - apifyToken: string (encrypted, optional — user's own Apify token)
   - auditMode: "apify" | "native" | "advisory" (last used mode)
   - industry: string (selected industry playbook: dental, medical, ecommerce, local, saas, agency, real-estate, education)

2. New collection "audits":
   {
     userId: string,
     url: string,
     toolName: string,           // "eeat" | "onpage" | "backlink" | etc.
     mode: "apify" | "native" | "advisory",
     confidence: "confirmed" | "directional" | "estimated",
     scores: { [category]: number },
     findings: Array<{ issue, evidence, impact, fix, priority, measurement }>,
     dataSources: string[],      // ["apify/website-content-crawler", ...]
     createdAt: Timestamp
   }
   This caches audit results (Beyond SEO data-quality labels included).

3. New collection "roadmaps":
   {
     userId: string,
     projectId: string,
     plan30: [...], plan60: [...], plan90: [...],
     kpis: [...], risks: [...],
     createdAt: Timestamp
   }

Update firestore.rules: audits and roadmaps follow same owner-or-admin pattern as projects.
```

---

## STEP H — Antigravity Prompts (Copy-Paste)

Ye sequence Antigravity ko **build guide ke BAAD** dena (jab base website ban chuki ho):

```
INTEGRATION PROMPT 1 (give the Beyond SEO folder):
"I'm adding the Beyond SEO skill as the AI brain for RankForge AI's tools. 
I've placed the beyond-seo folder in /src/brain/beyond-seo/. 
Read these files first: core/seo-principles.md, core/no-fluff-rules.md, 
core/final-output-standards.md, core/data-quality-rules.md, audit-modes.md, 
capability-detection.md. Confirm you understand the philosophy, then create 
/src/brain/prompts.ts with the BEYOND_SEO_BRAIN system prompt and buildPrompt helper."

INTEGRATION PROMPT 2 (Apify layer):
"Create /api/apify.ts and /src/brain/dataLayer.ts implementing Beyond SEO's 
Apify-first capability detection with the 5 audit modes and credit-safe defaults."

INTEGRATION PROMPT 3 (wire each tool):
"Refactor the E-E-A-T Audit tool to: (1) use fetchSEOData() for data, 
(2) call /api/deepseek using buildPrompt(EEAT_INSTRUCTION, url, crawlData), 
(3) show a data-source confidence badge, (4) render findings in the no-fluff 
format. Then do the same for On-Page, Backlink, Keyword, and AEO/GEO tools 
using their instructions from prompts.ts."

INTEGRATION PROMPT 4 (reports):
"Update the PDF generator to use Beyond SEO's 20-section Client Audit Report 
structure and add the 5 CSV export templates."

INTEGRATION PROMPT 5 (roadmap + industry):
"Add a new 'SEO Roadmap Generator' tool using ROADMAP_INSTRUCTION, and an 
industry selector in Settings that loads the matching industry-playbook as 
extra context for all tools."
```

---

## API Keys Needed (Updated)

| Service | Free/Paid | When | Notes |
|---|---|---|---|
| **Apify API Token** | Free tier ($5 credit/month) | Integration start | **PRIMARY data layer** — get from apify.com → Settings → Integrations |
| DeepSeek API Key | Paid ($5 min) | AI processing | Already in build guide |
| OpenAI/Claude (BYOK) | User pays | Optional | Already in build guide |
| Google PageSpeed API | Free | Speed tool | Optional (Apify pagespeed actor alternative) |
| Firebase | Free tier | Always | Already in build guide |

> **Apify-first matlab:** Aapko shuru mein sirf **Apify token** chahiye. GSC, Ahrefs, Semrush, Moz — ye sab Apify actors se cover ho jate hain. Sirf jab Apify se koi specific metric na mile, tab official export/API maangna.

### Apify Token Kaise Lein:
```
1. apify.com pe signup (free)
2. Settings → Integrations → API tokens
3. Copy token
4. Website Settings page mein paste karo (per-user) 
   OR Vercel env var APIFY_API_TOKEN (shared, site owner pays credits)
5. Free tier: ~$5 credit/month — credit-safe defaults se kaafi chalega
```

---

## Weak / Missing Steps

**Integration ke time ye check karna:**

- [ ] **Apify actor IDs change ho sakte hain** — shortlist (2026-05-26 ka hai) re-verify karna before big runs.
- [ ] **Apify community actors directional hain** — authority/backlink metrics ko "confirmed" mat dikhao, "directional" label do (Beyond SEO rule).
- [ ] **Token security** — Apify/AI tokens kabhi markdown/CSV/log mein store mat karo (Beyond SEO explicit rule). localStorage (per-user) ya Vercel env (shared) only.
- [ ] **Credit safety** — first crawl 50 pages max, SERP 5-10 queries. Warna Apify credit jaldi khatam.
- [ ] **AI JSON parsing** — DeepSeek kabhi markdown-wrapped JSON deta hai; parse se pehle ```json fences strip karo.
- [ ] **Confidence badges** — har tool result pe data-source + confidence dikhao (Beyond SEO transparency rule).
- [ ] **No invented data** — agar Apify/CORS fail ho jaye, tool ko "Advisory Mode" mein advice dena chahiye, fake numbers NAHI.
- [ ] **Industry playbooks** — abhi short hain (lightweight). Deep SOP chahiye to in-ko expand karna padega per-niche.
- [ ] **Backlink CSV seed** — `backlink-source-database.csv` mein jo links hain wo "seed assets" hain (Medium/Dev.to articles). Inhe Backlink Directory mein import karo lekin in pe blindly depend mat karo.

---

## Summary — Kya Hasil Hua

| Pehle (sirf RankForge AI) | Ab (RankForge AI × Beyond SEO) |
|---|---|
| Tools basic checks karte the | Tools senior strategist ki tarah sochte hain |
| Generic output | No-fluff: Issue→Evidence→Impact→Fix→Priority |
| CORS proxy only | Apify-first data layer (real crawl/SERP/maps) |
| Fake-looking scores possible | Confidence labels (Confirmed/Directional/Estimated) |
| Simple PDF | 20-section client-ready report |
| No strategy | 30/60/90-day roadmaps + industry playbooks |

**Order to build:**
1. Pehle **RankForge AI Build Guide** (17 phases) se base website banao.
2. Phir **ye Integration Guide** (Steps A-H) se Beyond SEO brain inject karo.
3. Apify token lagao → tools real data + smart logic ke saath chalenge.

---

*RankForge AI × Beyond SEO Integration Guide*  
*Brain (Beyond SEO v1.0.3) + Body (RankForge AI)*  
*Generated: June 7, 2026*
