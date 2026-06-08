# RankForge AI — Complete Antigravity Build Guide

> **Project Name:** RankForge AI  
> **Copy Source:** SemanticsX (semanticsx.pk)  
> **Build Method:** Google Antigravity (Agentic AI IDE)  
> **Total Phases:** 17  
> **Estimated Build Time:** 4-6 weeks (Antigravity se speed up hoga)

---

## TABLE OF CONTENTS

1. [Prerequisites & API Keys](#1-prerequisites--api-keys)
2. [Tech Stack Summary](#2-tech-stack-summary)
3. [Phase 1: Project Foundation](#phase-1-project-foundation--vite--react--tailwind)
4. [Phase 2: Firebase Setup & Auth](#phase-2-firebase-setup--auth-system)
5. [Phase 3: Dashboard Layout](#phase-3-dashboard-layout--sidebar--routing)
6. [Phase 4: E-E-A-T & SEO Audit Tools](#phase-4-e-e-a-t--seo-audit-tools)
7. [Phase 5: AI Content Creation Tools](#phase-5-ai-content-creation-tools)
8. [Phase 6: NLP & Semantic Tools](#phase-6-nlp--semantic-tools)
9. [Phase 7: Link Building Tools](#phase-7-link-building-tools)
10. [Phase 8: Keyword Research Tools](#phase-8-keyword-research-tools)
11. [Phase 9: Schema SEO Tools](#phase-9-schema-seo-tools)
12. [Phase 10: Speed, Crawl & Technical Tools](#phase-10-speed-crawl--technical-tools)
13. [Phase 11: YouTube, Local, GEO SEO](#phase-11-youtube-local-geo-seo)
14. [Phase 12: LMS / Courses System](#phase-12-lms--courses-system)
15. [Phase 13: Marketplace, Helpdesk, Community](#phase-13-marketplace-helpdesk-community)
16. [Phase 14: Admin Panel](#phase-14-admin-panel)
17. [Phase 15: Payment System](#phase-15-payment-system)
18. [Phase 16: Affiliate System](#phase-16-affiliate-system)
19. [Phase 17: Security, Firestore Rules & Deployment](#phase-17-security-firestore-rules--deployment)
20. [Result Formats Reference](#result-formats-reference)
21. [Database Schema (Complete)](#database-schema-complete)
22. [Video/Course Content Structure](#videocourse-content-structure)
23. [Weak & Missing Steps Guide](#weak--missing-steps-guide)
24. [Cost Summary](#cost-summary)

---

## 1. Prerequisites & API Keys

### 1.1 Kab Kaun Si Key Chahiye (Phase-wise)

| Phase | API/Service | Free/Paid | When Needed | Where to Get |
|---|---|---|---|---|
| Phase 1 | Node.js 18+ | Free | Day 1 | https://nodejs.org |
| Phase 2 | Firebase Project | Free | Day 1 | https://console.firebase.google.com |
| Phase 2 | Google OAuth Client ID | Free | Day 1 | Firebase Console > Auth > Sign-in method > Google |
| Phase 4 | — (no API) | Free | — | Client-side HTML parsing, no key needed |
| Phase 5 | DeepSeek API Key | Paid ($5 min) | Week 2-3 | https://platform.deepseek.com |
| Phase 5 | OpenAI API Key (optional BYOK) | Paid (user pays) | Week 2-3 | https://platform.openai.com/api-keys |
| Phase 10 | Google PageSpeed API Key | Free | Week 3 | https://console.cloud.google.com (PageSpeed API enable) |
| Phase 10 | Google Search Console OAuth | Free | Week 3 | https://console.cloud.google.com (Search Console API) |
| Phase 10 | Bing Webmaster API Key | Free | Week 3 | https://www.bing.com/webmasters |
| Phase 10 | Google Indexing API | Free | Week 3 | https://console.cloud.google.com |
| Phase 15 | PayPal Business Account | Free to make | Week 5 | https://www.paypal.com |
| Phase 17 | Vercel Account | Free | Week 5-6 | https://vercel.com |
| Phase 17 | Domain (.pk or .com) | ~$10-15/yr | Week 6 | https://pknic.net.pk or any registrar |

### 1.2 API Key Setup Steps

#### DeepSeek API (Phase 5 mein chahiye)
```
1. Go to https://platform.deepseek.com
2. Sign up (email)
3. Go to "API Keys" → Create new key
4. Copy key → save as DEEPSEEK_API_KEY
5. Add $5 credit (minimum)
6. Model to use: "deepseek-chat"
7. Base URL: https://api.deepseek.com/v1/chat/completions
```

#### Google Cloud Console (Phase 10 mein chahiye)
```
1. Go to https://console.cloud.google.com
2. Create new project "RankForge AI"
3. Enable APIs:
   - PageSpeed Insights API
   - Google Search Console API  
   - Indexing API
4. Create OAuth 2.0 Client ID:
   - Application type: Web application
   - Authorized redirect URIs: https://your-domain.com/gsc-callback
5. Create API Key (for PageSpeed — no OAuth needed)
```

#### Firebase Setup (Phase 2 mein chahiye)
```
1. Go to https://console.firebase.google.com
2. Add Project → "rankforge-ai"
3. Enable Authentication:
   - Email/Password ✓
   - Google ✓
4. Create Firestore Database (production mode)
5. Enable Storage
6. Get config from Project Settings → Web app → Firebase SDK config
```

---

## 2. Tech Stack Summary

```
Frontend:   React 18 + Vite + TypeScript
Styling:    Tailwind CSS
Router:     React Router v6 (code-split / lazy loading)
Icons:      Lucide React + Material Symbols Outlined
Charts:     Recharts (AreaChart, LineChart, BarChart)
PDF Export: jsPDF + jspdf-autotable + html2canvas
Auth:       Firebase Auth (Email/Password + Google OAuth)
Database:   Firebase Firestore (NoSQL)
Storage:    Firebase Storage
Backend:    Vercel Serverless Functions (/api/*)
AI:         DeepSeek (server-side) + OpenAI/Claude (BYOK)
Hosting:    Vercel (CDN + Edge Network)
Analytics:  Google Analytics (gtag.js)
Font:       Manrope (Google Fonts)
```

### Theme Colors (Exact)
```css
/* Backgrounds */
--bg-primary:    #0f172a;  /* Tailwind slate-900 */
--bg-secondary:  #1e293b;  /* slate-800 */
--bg-card:       #334155;  /* slate-700 */
--bg-hover:      #475569;  /* slate-600 */

/* Accent Colors (Gradients) */
--accent-cyan:    #00dbe9;
--accent-indigo:  #625fff;
--accent-purple:  #ac4bff;
--accent-blue:    #3080ff;

/* Status Colors */
--success:  #00bb7f;
--error:    #fb2c36;
--warning:  #f99c00;

/* Text */
--text-primary:    #ffffff;
--text-secondary:  #e2e8f0;  /* slate-200 */
--text-muted:      #94a3b8;  /* slate-400 */

/* Buttons */
--btn-primary: gradient from #3080ff to #625fff;
--btn-cta: gradient from #00dbe9 to #625fff;
```

---

## Phase 1: Project Foundation — Vite + React + Tailwind

### API KEY NEEDED: ❌ None

### Antigravity Prompt #1:
```
Create a new React project with Vite and TypeScript called "rankforge-ai". Set up:

1. Vite with React + TypeScript template
2. Tailwind CSS v4 with a dark theme using these exact colors:
   - Background: #0f172a (primary), #1e293b (secondary), #334155 (cards)
   - Accent: #00dbe9 (cyan), #625fff (indigo), #ac4bff (purple), #3080ff (blue)
   - Success: #00bb7f, Error: #fb2c36, Warning: #f99c00
   - Text: white primary, #e2e8f0 secondary, #94a3b8 muted
3. Install these packages:
   - react-router-dom (v6)
   - firebase
   - recharts
   - lucide-react
   - jspdf
   - jspdf-autotable
   - html2canvas
4. Google Fonts: Manrope (weights: 400, 500, 700, 800)
5. Material Symbols Outlined (from Google Fonts CSS)
6. Set up the project structure:
   /src
     /components  (reusable UI components)
     /pages       (route pages)
     /hooks       (custom hooks)
     /lib         (firebase config, utils)
     /api         (Vercel serverless functions - /api folder at project root)
     /context     (React context providers)
     /data        (static data like backlink directory)
     /styles      (global styles)
   /api           (Vercel serverless functions at project root)
7. Create a base layout with dark glassmorphism card component
8. Add Google Analytics gtag.js with placeholder ID
```

### Result: 
- Project folder with all dependencies installed
- Dark theme configured
- Base layout ready

### Weak Steps to Check:
- [ ] Tailwind dark theme actually applied (check `tailwind.config.ts`)
- [ ] Manrope font loading (check `index.html` has Google Fonts link)
- [ ] Material Symbols loading
- [ ] All packages in `package.json`

---

## Phase 2: Firebase Setup & Auth System

### API KEY NEEDED: ✅ Firebase Project Config + Google OAuth Client ID

### Antigravity Prompt #2:
```
Set up Firebase Authentication for RankForge AI:

1. Create /src/lib/firebase.ts with Firebase config:
   - Import and initialize Firebase app
   - Export auth (getAuth), db (getFirestore), storage (getStorage)
   - Use environment variables for config: VITE_FIREBASE_API_KEY, VITE_FIREBASE_AUTH_DOMAIN, VITE_FIREBASE_PROJECT_ID, VITE_FIREBASE_STORAGE_BUCKET, VITE_FIREBASE_MESSAGING_SENDER_ID, VITE_FIREBASE_APP_ID

2. Create /src/context/AuthContext.tsx:
   - AuthProvider wrapping the app
   - useAuth hook returning: user, loading, isAdmin, userLevel
   - onAuthStateChanged listener
   - On login, check/create Firestore "users" document with:
     {
       uid: string,
       email: string,
       displayName: string,
       photoURL: string,
       level: "free" | "professional" | "enterprise" | "lifetime" | "admin",
       isAdmin: boolean (true if email matches admin email),
       projects: [],
       readArticles: {},
       createdAt: serverTimestamp(),
       lastLogin: serverTimestamp()
     }

3. Create LoginPage (/src/pages/LoginPage.tsx):
   - Dark card centered on dark background
   - Email + Password fields
   - "Sign In" button (blue gradient)
   - "Continue with Google" button
   - "Forgot password?" link
   - "Sign up free" link
   - Use signInWithEmailAndPassword and signInWithPopup with GoogleAuthProvider

4. Create SignupPage (/src/pages/SignupPage.tsx):
   - Same dark card style
   - Name, Email, Password, Confirm Password
   - "Create Account" button
   - "Continue with Google"
   - "Already have account? Sign In" link
   - Use createUserWithEmailAndPassword

5. Create ForgotPasswordPage (/src/pages/ForgotPasswordPage.tsx):
   - Email field + "Send Reset Link" button
   - sendPasswordResetEmail

6. Create ProtectedRoute component that redirects to /login if not authenticated

7. Use React Router v6 with these initial routes:
   - / → HomeScreen (landing page)
   - /login → LoginPage
   - /signup → SignupPage  
   - /forgot-password → ForgotPasswordPage
   - /dashboard → Dashboard (protected)
```

### Result Format:
- Login page: dark card with email/password + Google button
- After login: redirects to /dashboard
- User document created in Firestore "users" collection

### Weak Steps to Check:
- [ ] Firebase config environment variables set in `.env.local`
- [ ] Google OAuth enabled in Firebase Console
- [ ] Firestore "users" collection auto-created on first login
- [ ] Admin detection working (check email match)
- [ ] Protected routes redirect to /login

---

## Phase 3: Dashboard Layout — Sidebar + Routing

### API KEY NEEDED: ❌ None

### Antigravity Prompt #3:
```
Create the main dashboard layout for RankForge AI with a collapsible sidebar and code-split routing:

1. Create /src/components/DashboardLayout.tsx:
   - Left sidebar (collapsible, dark #1e293b background)
   - Top header bar with:
     - Search box
     - User avatar/menu (dropdown: Settings, Upgrade, Logout)
     - Notification bell
   - Main content area (scrollable)

2. Sidebar navigation with these groups and items (use Lucide React icons):

   GROUP: "Dashboard"
   - Dashboard (home icon) → /dashboard
   - Projects (briefcase) → /dashboard/projects

   GROUP: "Technical SEO" 
   - E-E-A-T Audit (shield) → /dashboard/eeat-audit
   - On-Page SEO (check-circle-2) → /dashboard/on-page-seo
   - Site Audit (bug) → /dashboard/site-audit
   - Speed Test (gauge) → /dashboard/speed-test
   - Crawl Optimizer (compass) → /dashboard/crawl-optimizer
   - Robots Analyzer (file-down) → /dashboard/robots-analyzer
   - Duplicate Checker (file-spreadsheet) → /dashboard/duplicate-checker
   - Plagiarism Checker (eye-off) → /dashboard/plagiarism-checker
   - Screaming Frog (monitor) → /dashboard/screaming-frog
   - Backlinks Audit (external-link) → /dashboard/backlinks-audit
   - Bulk Analysis (server) → /dashboard/bulk-analysis

   GROUP: "AI Content"
   - Content Writer (pen-line) → /dashboard/content-writer
   - Outline Creator (presentation) → /dashboard/outline-creator
   - Watermark Remover (wand-2) → /dashboard/watermark-remover

   GROUP: "Semantic SEO"
   - Entities Extractor (lightbulb) → /dashboard/entities-extractor
   - Entities Generator (lightbulb) → /dashboard/entities-generator
   - N-Grams Extractor (tags) → /dashboard/ngrams-extractor
   - Unique N-Grams (tags) → /dashboard/unique-ngrams
   - Skip-Grams (tags) → /dashboard/skip-grams
   - NLP Keywords (key) → /dashboard/nlp-keywords
   - Grammar Generator (book-marked) → /dashboard/grammar-generator

   GROUP: "Link Building"
   - AI Link Prospector (ai) → /dashboard/ai-link-prospector
   - Backlink Directory (building-2) → /dashboard/backlink-directory
   - Expired Domains (skull) → /dashboard/expired-domains
   - CSV Generator (file-spreadsheet) → /dashboard/csv-generator
   - Backlink Cleaner (ban) → /dashboard/backlink-cleaner
   - Backlink Indexer (share-2) → /dashboard/backlink-indexer

   GROUP: "Keywords"
   - Keyword Suggest (lightbulb) → /dashboard/keyword-suggest
   - Keyword Research (key) → /dashboard/keyword-research
   - Ubersuggest (trending-up) → /dashboard/ubersuggest
   - Keyword Cannibalization (arrow-left-right) → /dashboard/keyword-cannibalization

   GROUP: "Schema SEO"
   - Schema Generator (code-2) → /dashboard/schema-generator
   - Competitor Schema (code-2) → /dashboard/competitor-schema

   GROUP: "Local SEO"
   - Rank Grid Pro (map) → /dashboard/rank-grid
   - Image Geo Tagger (image) → /dashboard/image-geo-tagger

   GROUP: "GEO / AI SEO"
   - LLMs.txt Generator (file-down) → /dashboard/llms-txt
   - AI Model Index (monitor) → /dashboard/ai-model-index
   - AI Compatibility (monitor) → /dashboard/ai-compatibility
   - AI Agents (ai) → /dashboard/ai-agents

   GROUP: "YouTube SEO"
   - YouTube Checker (play) → /dashboard/youtube-seo

   GROUP: "Integrations"
   - Google Search Console (search) → /dashboard/gsc
   - Bing Webmaster (search) → /dashboard/bing-webmaster

   GROUP: "Learn"
   - Encyclopedia (book-marked) → /dashboard/encyclopedia
   - Resources (package) → /dashboard/resources
   - Courses (play) → /dashboard/courses

   GROUP: "SEO Tools"
   - 50+ Micro Tools (puzzle) → /dashboard/seo-tools

   GROUP: "Marketplace"
   - Guest Posts (shopping-bag) → /dashboard/guest-posts
   - Niche Submissions (send) → /dashboard/niche-submissions
   
   GROUP: "Support"
   - Helpdesk (help-circle) → /dashboard/helpdesk
   - Settings (gear icon) → /dashboard/settings
   - Upgrade (dollar-sign) → /dashboard/upgrade

3. All routes should use React.lazy() with Suspense for code-splitting
4. Sidebar should have:
   - Collapse/expand toggle
   - Active route highlighting (cyan accent left border)
   - Group headers (uppercase, muted text)
   - Scroll if menu overflows
5. Show user's plan badge in sidebar footer (Free/Pro/Enterprise/Lifetime)
6. Mobile responsive: sidebar becomes overlay on small screens
```

### Result:
- Sidebar with 50+ navigation items grouped into categories
- Code-split lazy loaded pages
- Dark theme with glass effect cards
- Responsive layout

### Weak Steps to Check:
- [ ] All routes correctly mapped
- [ ] Lazy loading working (React.lazy + Suspense)
- [ ] Sidebar collapse/expand working
- [ ] Mobile overlay mode working
- [ ] Active route highlighting

---

## Phase 4: E-E-A-T & SEO Audit Tools

### API KEY NEEDED: ❌ None (client-side HTML parsing)

### How It Works (Important to understand):
```
1. User enters target URL
2. Frontend calls /api/proxy?url=<TARGET_URL>
3. /api/proxy (Vercel serverless function) fetches target HTML and returns it
4. Client-side JavaScript parses the HTML
5. Runs 95 automated checks
6. Scores each category 0-100
7. Shows results in cards + charts + tables
8. Each check has a video tip (YouTube link)
9. User can download PDF report
```

### Antigravity Prompt #4A — CORS Proxy API:
```
Create a Vercel serverless function at /api/proxy.ts (in the /api folder at project root):

export default async function handler(req, res) {
  const { url } = req.query;
  if (!url) return res.status(400).json({ error: "URL required" });
  
  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; RankForgeBot/1.0)',
      },
      redirect: 'follow',
    });
    const html = await response.text();
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.status(200).json({ 
      html, 
      status: response.status,
      headers: Object.fromEntries(response.headers.entries()),
      url: response.url 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

Add fallback CORS proxies:
- Primary: /api/proxy (self-hosted)
- Fallback 1: https://corsproxy.io/?url=
- Fallback 2: https://api.allorigins.win/get?url=
- Fallback 3: https://api.codetabs.com/v1/proxy?quest=

Create a utility function fetchTargetHTML(url) that tries each proxy in order.
```

### Antigravity Prompt #4B — E-E-A-T Audit Tool:
```
Create the E-E-A-T Audit Tool page at /src/pages/EEATAuditTool.tsx:

This tool analyzes any website URL for E-E-A-T (Experience, Expertise, Authority, Trust) compliance with 95 automated checks.

INPUT:
- URL input field (with https:// prefix toggle)
- "Run Audit" button (cyan gradient)
- Option to enter sitemap URL (optional)

AUDIT CATEGORIES & CHECKS:
Create a checks configuration object with these categories:

CATEGORY 1: "Authority & Technical" (authority_technical)
Checks:
- ssl_enabled: "SSL Certificate (HTTPS)" - check if URL starts with https://
- has_favicon: "Has Favicon" - look for <link rel="icon"> in HTML
- has_logo: "Has Logo Image" - look for logo in header/nav
- has_sitemap_link: "Sitemap Link Present" - check for /sitemap.xml
- has_semantic_html: "Semantic HTML Tags" - check for <header>, <nav>, <main>, <article>, <section>, <footer>
- robots_has_sitemap: "Robots.txt Has Sitemap" - fetch /robots.txt and check Sitemap directive
- has_open_graph: "Open Graph Tags" - check for og: meta tags
- preferred_version: "Preferred Version Check" - check www vs non-www redirect
- trailing_slash_check: "Trailing Slash Check" - consistency
- has_canonical: "Canonical Tag Set" - check <link rel="canonical">
- homepage_not_noindex: "Homepage Not Noindex" - check robots meta tag
- homepage_title_not_home: "Homepage Title Not 'Home'" - check <title>
- homepage_content_visible: "Homepage Content Visible" - check body content length
- homepage_no_redirect_chains: "No Redirect Chains" - check redirect count
- index_php_redirect: "Index.php Redirect" - check /index.php redirect
- gtm_not_in_body: "GTM Not In Body" - check Google Tag Manager placement

CATEGORY 2: "About / Trust Signals" (about_trust)
Checks:
- has_about: "Has About Page" - look for /about link
- about_who_we_are: "About: Who We Are" - content analysis
- about_what_we_do: "About: What We Do"
- about_our_story: "About: Our Story"
- about_team_photos: "About: Team Photos" - check for images
- about_social_proof: "About: Social Proof"
- about_featured_websites: "About: Featured Websites"
- about_mailing_address: "About: Mailing Address"
- about_parent_company: "About: Parent Company"
- about_trusted_source: "About: Trusted Source"
- has_contact: "Has Contact Page" - look for /contact link
- has_address: "Has Physical Address"
- has_email: "Has Email" - check for mailto: or email pattern
- has_phone: "Has Phone Number"

CATEGORY 3: "Content & Trust" (content_trust)
Checks:
- has_privacy_policy: "Has Privacy Policy"
- has_terms: "Has Terms of Service"
- has_disclosure: "Has Disclosure/Disclaimer"
- has_editorial: "Has Editorial Guidelines"
- has_dmca: "Has DMCA Page"
- has_copyright: "Has Copyright Notice" - check footer
- copyright_current_year: "Copyright Year Current"
- has_author_box: "Has Author Box"
- author_has_bio: "Author Has Bio"
- author_has_image: "Author Has Image"
- author_has_social: "Author Has Social Links"
- has_authors_page: "Has Authors Page"
- multiple_authors: "Multiple Authors"
- no_admin_author: "No 'Admin' Author"
- has_publish_date: "Has Publish Date"
- has_modified_date: "Has Modified Date"
- has_sources: "Has Sources/References"
- has_toc: "Has Table of Contents"
- has_sponsored_tag: "Has Sponsored Tag"

CATEGORY 4: "Navigation & UX" (navigation_ux)
Checks:
- good_heading_structure: "Good Heading Structure" - H1 exists, proper hierarchy
- images_have_alt: "Images Have Alt Text"
- no_broken_images: "No Broken Images"
- has_breadcrumbs: "Has Breadcrumbs"
- has_search: "Has Search Functionality"
- has_back_to_top: "Has Back to Top Button"
- has_rss: "Has RSS Feed"
- has_html_sitemap: "Has HTML Sitemap"
- links_look_like_links: "Links Look Like Links" - check underline/color
- no_empty_links: "No Empty Links"
- no_empty_hash_links: "No Empty Hash Links"
- no_read_more_buttons: "No 'Read More' Buttons" (on homepage)
- no_sentence_headings: "No Sentence-Length Headings"
- no_background_images_content: "No Background Images As Content"
- no_hello_world: "No 'Hello World'" - check for default WordPress content
- no_uncategorized: "No 'Uncategorized'" - check for default categories
- no_staging_menu_links: "No Staging Links In Menu"
- no_duplicate_plugins: "No Duplicate Plugin Scripts"
- footer_has_menu: "Footer Has Menu"
- footer_social_links: "Footer Has Social Links"
- footer_website_description: "Footer Has Website Description"
- footer_parent_company: "Footer Parent Company"
- menu_footer_not_nofollow: "Footer Menu Not Nofollow"

CATEGORY 5: "Social Presence" (social_presence)
Checks:
- link_facebook: "Facebook Link"
- link_twitter: "Twitter/X Link"
- link_instagram: "Instagram Link"
- link_linkedin: "LinkedIn Link"
- link_youtube: "YouTube Link"
- link_pinterest: "Pinterest Link"
- link_tiktok: "TikTok Link"

CATEGORY 6: "Link Quality" (link_quality)
Checks:
- external_links_new_tab: "External Links Open New Tab"
- external_links_not_all_nofollow: "Not All External Links Nofollow"
- affiliate_nofollow: "Affiliate Links Nofollow"

CATEGORY 7: "Schema Markup" (schema_markup)
Checks:
- schema_organization: "Organization Schema"
- schema_website: "WebSite Schema"
- schema_webpage: "WebPage Schema"
- schema_article: "Article Schema"
- schema_person: "Person Schema"
- schema_faq: "FAQ Schema"
- schema_breadcrumb: "BreadcrumbList Schema"
- schema_localbusiness: "LocalBusiness Schema"
- schema_newsarticle: "NewsArticle Schema"
- schema_sitenavigation: "SiteNavigationElement Schema"

Each check has:
- id: string
- name: string (display name)
- description: string (what it checks)
- automated: boolean (whether auto-checked from HTML)
- videoTip: string (YouTube video URL for guidance)
- result: "pass" | "fail" | "manual" | "unknown"

RESULTS DISPLAY:
1. Score cards at top:
   - Experience: X/100 (cyan card)
   - Expertise: X/100 (indigo card)
   - Authority: X/100 (purple card)
   - Trust: X/100 (blue card)
   - Schema: X/100 (green card)

2. Each category expandable accordion:
   - Check name + pass/fail badge
   - Description
   - "Watch Video" button (links to YouTube tip)
   - Status: ✅ Pass | ❌ Fail | ⚠️ Manual Check

3. PDF Report download button:
   - Use jsPDF + jspdf-autotable
   - Generate PDF with all scores, checks, recommendations
   - Include date, target URL, overall score

4. Summary stats bar:
   - Total checks: 95
   - Passed: X
   - Failed: X
   - Manual: X

VIDEO TIPS: Each check has an associated YouTube video for guidance. 
Use placeholder YouTube IDs that can be replaced later. Format: 
videoTip: "https://youtu.be/VIDEO_ID"
```

### Result Format (What User Sees):
```
┌─────────────────────────────────────────────┐
│  E-E-A-T Audit Results for example.com      │
├─────────────────────────────────────────────┤
│ [Experience: 88/100] [Expertise: 92/100]    │
│ [Authority: 76/100]  [Trust: 95/100]        │
│ [Schema: 91/100]                            │
├─────────────────────────────────────────────┤
│ ▼ Authority & Technical (14/16 passed)      │
│   ✅ SSL Certificate (HTTPS)                │
│   ✅ Has Favicon                            │
│   ❌ Sitemap Link Present  [Watch Video ▶]  │
│   ✅ Semantic HTML Tags                     │
│   ...                                       │
├─────────────────────────────────────────────┤
│ [Download PDF Report] [Download CSV] [Share]│
└─────────────────────────────────────────────┘
```

### Antigravity Prompt #4C — On-Page SEO Checker:
```
Create On-Page SEO Checker at /src/pages/OnPageSEOChecker.tsx:

Same pattern as E-E-A-T but with 61 on-page SEO specific checks:

INPUT: Target URL + Target Keyword

CHECKS (organized by category):

Title Tag:
- title_exists: Title tag exists
- title_length: Title between 30-60 chars
- title_has_keyword: Title contains target keyword
- title_keyword_position: Keyword appears early in title
- title_unique: Title is unique (not generic)

Meta Description:
- meta_desc_exists: Meta description exists
- meta_desc_length: Between 120-160 chars
- meta_desc_has_keyword: Contains target keyword
- meta_desc_compelling: Has call to action words

Headings:
- h1_exists: Has exactly one H1
- h1_has_keyword: H1 contains keyword
- h2_exists: Has H2 subheadings
- heading_hierarchy: Proper H1→H2→H3 hierarchy
- heading_keyword_usage: Keywords in subheadings

Content:
- content_length: Content word count (show actual count, recommend 1500+)
- keyword_density: Keyword density 1-3%
- keyword_in_first_100: Keyword in first 100 words
- keyword_in_last_100: Keyword in last paragraph
- readability_score: Readability (Flesch score)
- no_thin_content: Not thin content (<300 words)

Images:
- images_have_alt: All images have alt text
- alt_has_keyword: At least one alt has keyword
- images_compressed: Image file sizes reasonable
- images_have_dimensions: Width/height specified
- lazy_loading: Lazy loading on below-fold images

Links:
- internal_links: Has internal links (count them)
- external_links: Has external authority links
- no_broken_links: No broken links (404)
- descriptive_anchors: Descriptive anchor text (not "click here")

Technical:
- canonical_set: Canonical URL set
- robots_index: Page is indexable
- mobile_viewport: Viewport meta tag
- language_set: HTML lang attribute
- charset_utf8: UTF-8 charset
- page_speed: Load time estimate

Schema:
- has_schema: Has structured data
- schema_valid: Schema appears valid

SCORE: Overall X/100 with color indicator
Each check: pass/fail + recommendation text

Same PDF export and video tip patterns as E-E-A-T tool.
```

### Weak Steps to Check:
- [ ] CORS proxy working (test with a real URL)
- [ ] HTML parsing correctly handles different encodings
- [ ] Checks work on both WordPress and non-WordPress sites
- [ ] PDF generation includes all checks and scores
- [ ] Video tip links working

---

## Phase 5: AI Content Creation Tools

### API KEY NEEDED: ✅ DeepSeek API Key (server-side) + OpenAI/Claude BYOK (optional)

### Antigravity Prompt #5A — DeepSeek API Route:
```
Create Vercel serverless function at /api/deepseek.ts:

import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  
  const { prompt, systemInstruction, responseMimeType, action, ...params } = req.body;
  
  const messages = [
    { role: 'system', content: systemInstruction || 'You are a helpful SEO assistant.' },
    { role: 'user', content: prompt }
  ];
  
  try {
    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.DEEPSEEK_API_KEY}`
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages,
        temperature: 0.7,
        max_tokens: 4096,
        ...(responseMimeType === 'application/json' ? { response_format: { type: 'json_object' } } : {})
      })
    });
    
    const data = await response.json();
    const text = data.choices[0]?.message?.content || '';
    
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.status(200).json({ text, usage: data.usage });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

Environment variable needed: DEEPSEEK_API_KEY
```

### Antigravity Prompt #5B — OpenAI/BYOK API Route:
```
Create Vercel serverless function at /api/openai.ts:

This route accepts the user's own API key and proxies to different AI providers:

export default async function handler(req, res) {
  const { prompt, apiKey, model, temperature = 0.7, maxTokens = 4096 } = req.body;
  
  let baseUrl, headers, body;
  
  if (model.startsWith('claude')) {
    // Anthropic Claude
    baseUrl = 'https://api.anthropic.com/v1/messages';
    headers = { 'x-api-key': apiKey, 'anthropic-version': '2023-06-01', 'Content-Type': 'application/json' };
    body = { model, max_tokens: maxTokens, messages: [{ role: 'user', content: prompt }] };
  } else if (model.startsWith('openai/')) {
    // OpenRouter
    baseUrl = 'https://openrouter.ai/api/v1/chat/completions';
    headers = { 'Authorization': `Bearer ${apiKey}`, 'Content-Type': 'application/json' };
    body = { model: model.replace('openai/', ''), messages: [{ role: 'user', content: prompt }], temperature, max_tokens: maxTokens };
  } else {
    // Direct OpenAI
    baseUrl = 'https://api.openai.com/v1/chat/completions';
    headers = { 'Authorization': `Bearer ${apiKey}`, 'Content-Type': 'application/json' };
    body = { model, messages: [{ role: 'user', content: prompt }], temperature, max_tokens: maxTokens };
  }
  
  const response = await fetch(baseUrl, { method: 'POST', headers, body: JSON.stringify(body) });
  const data = await response.json();
  
  // Normalize response
  const text = model.startsWith('claude') 
    ? data.content?.[0]?.text 
    : data.choices?.[0]?.message?.content;
  
  res.json({ text });
}

NOTE: This function uses the USER'S API key (passed from frontend localStorage).
The site owner pays $0 for this. Users bring their own key.
```

### Antigravity Prompt #5C — Content Writer (12-Step):
```
Create AI Content Writer page at /src/pages/ContentWriter.tsx:

This is a 12-step AI content creation workflow. The user goes through each step, and AI generates content at each stage.

SETTINGS PANEL (sidebar):
- API Key settings: 
  - OpenAI API Key (stored in localStorage as "openaiApiKey")
  - OpenRouter API Key (stored as "openrouterApiKey")  
  - Claude API Key (stored as "claudeApiKey")
  - If no key set: uses /api/deepseek (free, server-side)
- Target keyword input
- Content type dropdown (blog post, product page, landing page, etc.)
- Tone dropdown (professional, conversational, academic, etc.)
- Word count target (1000, 1500, 2000, 3000, 5000)

THE 12 STEPS (wizard-style, one at a time):

Step 1: Topic & Keyword Input
- User enters topic and primary keyword
- Shows related keywords suggestions

Step 2: Competitor Analysis
- Fetch top 5 competitor pages via CORS proxy
- Extract their headings, word count, entities
- Display comparison table

Step 3: Outline Generation
AI Prompt: "You are an expert content strategist who creates SEO-optimized content outlines. Create a comprehensive content outline for the topic '{keyword}' using these relevant keywords: {related_keywords}"

Step 4: Entity Extraction
AI Prompt: "You are an expert NLP entity extractor. Extract ALL named entities from the following content. Be comprehensive and thorough."

Step 5: Entity Generation  
AI Prompt: "Generate 30 highly relevant entities for SEO content about '{keyword}'."

Step 6: N-Gram Analysis
AI Prompt: "Extract meaningful 3-4 word phrases (n-grams) from the following content."

Step 7: NLP Keywords
AI Prompt: "Extract NLP keywords and semantic terms for SEO optimization related to '{keyword}'. Focus on latent semantic indexing (LSI) keywords. Return JSON: {'keywords': ['keyword1', 'keyword2', ...]}"

Step 8: Draft Generation
AI generates the full article based on outline + entities + NLP keywords

Step 9: Schema Generation
AI Prompt: "Generate Schema.org entities for this article."

Step 10: Content Optimization
Run On-Page SEO checks on the generated content

Step 11: Editing
Rich text editor (contentEditable div or simple markdown editor)
User can manually edit the AI-generated content

Step 12: Export & Publish
- Copy to clipboard
- Download as .docx / .txt / .html
- PDF export via jsPDF

RESULT FORMAT:
Each step shows a card with:
- Step number and title
- AI-generated output (formatted)
- "Regenerate" button
- "Next Step" button
- Progress bar showing 1/12 → 12/12
```

### Weak Steps to Check:
- [ ] localStorage API key storage working
- [ ] DeepSeek fallback working when no BYOK key
- [ ] All 12 steps generating properly
- [ ] PDF/DOCX export working
- [ ] Content editor working

---

## Phase 6: NLP & Semantic Tools

### API KEY NEEDED: ✅ DeepSeek (already set up in Phase 5)

### Antigravity Prompt #6:
```
Create 7 NLP/Semantic SEO tools. Each is a separate page, same dark theme layout.

ALL tools follow this pattern:
1. Input: text/keyword field
2. Processing: call /api/deepseek with specific prompt
3. Output: formatted results in table/card layout
4. Export: CSV + PDF download

TOOL 1: Entities Extractor (/src/pages/EntitiesExtractor.tsx)
- Input: Paste content (textarea) OR URL to fetch
- AI Prompt: "You are an expert NLP entity extractor. Extract ALL named entities from the following content. Be comprehensive and thorough."
- Result: Table with columns: Entity | Type (Person, Org, Location, Concept) | Frequency | Relevance Score
- Format: JSON parsed into table

TOOL 2: Entities Generator (/src/pages/EntitiesGenerator.tsx)  
- Input: Target keyword
- AI Prompt: "Generate 30 highly relevant entities for SEO content about '{keyword}'."
- Result: Card grid of entities with relevance scores
- Format: JSON array → card grid

TOOL 3: N-Grams Extractor (/src/pages/NgramsExtractor.tsx)
- Input: Content (textarea) OR URL
- AI Prompt: "Extract meaningful 3-4 word phrases (n-grams) from the following content. These should be actual phrases used in the content, not generated."
- Then: "From these n-grams extracted from competitor content, pick the 15 BEST ones for SEO optimization of content about '{keyword}'"
- Result: Ranked list with usage count

TOOL 4: Unique N-Grams Generator (/src/pages/UniqueNgramsGenerator.tsx)
- Input: Target keyword
- AI Prompt: "Generate 20 UNIQUE and UNCOMMON 3-4 word phrases for '{keyword}' that competitors rarely use."
- Result: List with uniqueness score

TOOL 5: Skip-Gram Generator (/src/pages/SkipGramGenerator.tsx)
- Input: Target keyword
- System: "You are an NLP expert. Generate semantically significant skip-gram word pairs that are dominant in content about this topic."
- AI Prompt: "Generate skip-gram dominant words for the topic '{keyword}'."
- Result: Word pairs table

TOOL 6: NLP Keywords (/src/pages/NlpExtractor.tsx)
- Input: Target keyword
- AI Prompt: "Extract NLP keywords and semantic terms for SEO optimization related to '{keyword}'. Focus on latent semantic indexing (LSI) keywords. Return JSON: {'keywords': ['keyword1', 'keyword2', ...]}"
- Result: Keyword list with search intent tags

TOOL 7: Grammar Generator (/src/pages/GrammarGenerator.tsx)
- Input: Target keyword
- AI Prompt: "Generate comprehensive grammatical and semantic relationships for: '{keyword}'"
- Result: Table with grammatical relationships

Each tool has:
- Loading spinner during AI processing
- Error handling with retry button
- "Copy Results" button
- CSV download button
- PDF download button
```

---

## Phase 7: Link Building Tools

### API KEY NEEDED: ✅ DeepSeek (for AI categorization)

### Antigravity Prompt #7:
```
Create 6 link building tools:

TOOL 1: Backlink Directory (/src/pages/BacklinkDirectory.tsx)
This is the LARGEST data component. Create a JSON data file at /src/data/backlinkDirectory.json containing 2900+ backlink opportunity sites.

Structure each entry:
{
  "id": number,
  "name": "Site Name",
  "url": "https://example.com",
  "type": "forum" | "blog" | "directory" | "social" | "wiki" | "edu" | "gov" | "web2" | "comment" | "profile" | "bookmark" | "guest" | "local" | "launch" | "infographic",
  "da": 45,  // Domain Authority (estimated 1-100)
  "pa": 38,  // Page Authority
  "dofollow": true,
  "free": true,
  "category": "Technology" | "Business" | "Health" | etc.
}

Start with 100+ entries of REAL, working sites like:
- medium.com (DA 95, blog, dofollow)
- github.com (DA 95, profile)
- reddit.com (DA 92, forum)  
- quora.com (DA 93, forum)
- wordpress.org (DA 90, profile)
- linkedin.com (DA 99, social)
- pinterest.com (DA 94, social)
... etc. for 100+ real sites

Features:
- Searchable table with filters (type, DA range, dofollow/nofollow, free/paid)
- Sort by DA, name, type
- Pagination (50 per page)
- "Open Link" button for each
- Bulk select + CSV export
- Filter by category

TOOL 2: AI Link Prospector (/src/pages/AIBacklinkGenerator.tsx)
- Input: Niche/keyword
- Uses DeepSeek to suggest link building opportunities
- AI Prompt: "Categorize these backlinks by type. Categories: social, profile, company, tool, review, comment, edu, gov, forum, bookmark, guest, local, directory, file, web2, launch, infographic, other."
- Result: Categorized link opportunities table

TOOL 3: Expired Domain Finder (/src/pages/ExpiredDomainFinder.tsx)
- Input: Niche keyword
- Searches for expired domains via CORS proxy (scrape expired domain lists)
- Display: domain, DA, PA, backlinks, age, price
- Filter by DA, price, TLD

TOOL 4: CSV Generator (/src/pages/CsvGenerator.tsx)
- Input: Select entries from backlink directory
- Action: "csvGeneration"
- Output: Download CSV file with selected sites + outreach data
- Include: Name, URL, Contact Email template, Type

TOOL 5: Backlink Cleaner (/src/pages/BacklinkCleaner.tsx)
- Input: Upload CSV of existing backlinks OR paste URLs
- Checks each URL for:
  - Is it still live?
  - Is link dofollow or nofollow?
  - Is it toxic (spam score)?
- Output: Clean list vs Toxic list
- Action: Generate disavow file (.txt)

TOOL 6: Backlink Indexer (/src/pages/BacklinkIndexer.tsx)
- Input: List of URLs to index
- Pings search engines (Google, Bing) to request indexing
- Status: Submitted / Indexed / Not Indexed
- Bulk processing with progress bar
```

---

## Phase 8: Keyword Research Tools

### API KEY NEEDED: ❌ None (uses Google Suggest scraping) + ✅ DeepSeek for AI filtering

### Antigravity Prompt #8:
```
Create 4 keyword research tools:

TOOL 1: Keyword Suggest (/src/pages/KeywordSuggest.tsx)
- Input: Seed keyword
- Method: Scrape Google Autocomplete via CORS proxy:
  fetch(`/api/proxy?url=https://suggestqueries.google.com/complete/search?client=chrome&q=${keyword}`)
- Then AI filters: "You are an SEO expert. Given this base keyword '{keyword}' and the following Google autocomplete suggestions, select the 20-30 most relevant keywords for creating comprehensive content."
- Result: Table with columns: Keyword | Search Volume (estimated) | Difficulty | CPC
- Export: CSV

TOOL 2: Keyword Research (/src/pages/KeywordResearchTool.tsx)
- Input: Primary keyword + country
- Combines Google Suggest with DeepSeek analysis
- AI Prompt: "You are an SEO keyword research expert. Return only valid JSON arrays."
- Result: Keyword clusters grouped by topic
- Visual: Tree/mind-map view of keyword clusters

TOOL 3: Ubersuggest Visual Tool (/src/pages/Ubersuggest.tsx)
- Input: Keyword
- Similar to Ubersuggest.com visual keyword explorer
- Fetch Google suggestions for keyword + each letter a-z
- Display as expandable tree diagram
- AI Prompt for filtering: same as above
- Visual: Interactive tree with expand/collapse nodes

TOOL 4: Keyword Cannibalization (/src/pages/KeywordCannibalization.tsx)
- Input: Domain URL + target keyword
- Method: Fetch multiple pages from domain, check if same keyword targets multiple pages
- Result: Table showing which pages target same keyword
- Recommendation: Which page to keep, which to merge/redirect
```

---

## Phase 9: Schema SEO Tools

### API KEY NEEDED: ❌ None

### Antigravity Prompt #9:
```
Create 2 Schema SEO tools:

TOOL 1: Schema Generator (/src/pages/SchemaGenerator.tsx)
Generate JSON-LD structured data for 50+ Schema.org types.

Schema types to support (with form fields for each):
1. Article
2. BlogPosting
3. NewsArticle
4. Product
5. LocalBusiness (+ all subtypes: Restaurant, AutoRepair, etc.)
6. Organization
7. Person
8. WebSite
9. WebPage
10. BreadcrumbList
11. FAQPage
12. HowTo
13. Recipe
14. Event
15. Course
16. Review
17. AggregateRating
18. VideoObject
19. ImageObject
20. SoftwareApplication
21. MobileApplication
22. JobPosting
23. Service
24. MedicalOrganization
25. EducationalOrganization
... (generate all 50+ types)

For each type:
- Dynamic form with relevant fields
- JSON-LD preview (syntax highlighted code block)
- "Copy Schema" button
- "Test in Google" button (link to https://validator.schema.org)
- "Save to project" button (Firestore)

UI: Left panel = schema type selector list, Right panel = form + preview

TOOL 2: Competitor Schema Checker (/src/pages/CompetitorSchemaChecker.tsx)
- Input: Competitor URL
- Method: Fetch HTML via CORS proxy → extract <script type="application/ld+json">
- Parse and display found schemas
- Comparison view: Your schema vs Competitor schema
- Missing schema suggestions
```

---

## Phase 10: Speed, Crawl & Technical Tools

### API KEY NEEDED: ✅ Google PageSpeed API Key + Google Search Console OAuth + Bing API Key

### Antigravity Prompt #10A — Speed Test:
```
Create Speed Test page at /src/pages/SpeedTestChecker.tsx:

API: Google PageSpeed Insights API
Endpoint: https://www.googleapis.com/pagespeedonline/v5/runPagespeed

Create Vercel function /api/pagespeed.ts:
- Accepts URL and strategy (mobile/desktop)
- Calls PageSpeed API with server-side API key
- Returns results

Display:
- Performance Score (0-100, circular gauge using Recharts)
- Core Web Vitals:
  - LCP (Largest Contentful Paint) 
  - FID/INP (Interaction to Next Paint)
  - CLS (Cumulative Layout Shift)
  - FCP (First Contentful Paint)
  - TTFB (Time to First Byte)
  - TBT (Total Blocking Time)
- Technology detection (check headers for CDN/server type):
  - Cloudflare, AWS CloudFront, Nginx, Apache, etc.
- SSL check
- Compression check (gzip/brotli)
- Mobile vs Desktop toggle
- Recommendations list from API response
- Recharts line chart for historical scores (if user re-tests)
```

### Antigravity Prompt #10B — GSC Integration:
```
Create Google Search Console integration:

1. /api/gsc-token.ts (Vercel function):
   - OAuth2 token exchange for Google Search Console
   - Uses GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET env vars
   - Returns access_token and refresh_token

2. /src/pages/GSCChecker.tsx:
   - "Connect Google Search Console" button
   - OAuth popup flow
   - Once connected, show:
     - Top queries (keyword, clicks, impressions, CTR, position)
     - Top pages (URL, clicks, impressions)
     - Date range picker
     - Recharts line chart of clicks/impressions over time
     - Export to CSV

3. /api/webmaster-api.ts (Vercel function):
   - Proxies calls to Bing Webmaster Tools API
   - Accepts: service (bing), action (getSites, getStats, getPageStats), apikey, siteUrl
   - User provides their Bing API key from frontend
```

### Antigravity Prompt #10C — Other Technical Tools:
```
Create these additional technical SEO tools:

1. Robots.txt Analyzer (/src/pages/RobotsAnalyzer.tsx):
   - Fetch {domain}/robots.txt via CORS proxy
   - Parse directives (User-agent, Allow, Disallow, Sitemap)
   - Visual display of rules
   - Warnings for common issues

2. Crawl Optimizer (/src/pages/CrawlOptChecker.tsx):
   - Fetch page HTML
   - Check: canonical, hreflang, pagination, noindex/nofollow
   - Crawl budget recommendations

3. Duplicate Content Checker (/src/pages/ContentDuplicateChecker.tsx):
   - Input: Two URLs or two text blocks
   - Compare using Jaccard similarity (client-side algorithm)
   - Highlight matching sentences
   - Similarity percentage

4. Plagiarism Checker (/src/pages/PlagiarismChecker.tsx):
   - Input: Text content
   - Method: Extract key sentences → search via Google (CORS proxy)
   - Compare with search results
   - Percentage original vs plagiarized
   - Action: "plagiarism_serp_search" via /api/deepseek

5. Screaming Frog Analyzer (/src/pages/ScreamingFrogAnalyzer.tsx):
   - Input: URL
   - Crawl-like analysis: fetch page, extract all links, check status codes
   - Table: URL, Status, Title, Meta, H1, Word Count, Internal Links, External Links

6. Backlinks Audit (/src/pages/BacklinksAudit.tsx):
   - Input: Domain
   - Method: Known backlink check via Google search operator (CORS proxy): 
     "link:domain.com" or "inurl:domain.com"
   - Display found links with source, anchor text, dofollow status

7. Bulk Analysis (/src/pages/BulkAnalysisPage.tsx):
   - Input: Multiple URLs (textarea, one per line, max 100)
   - Run E-E-A-T audit on each URL in batch
   - Progress bar
   - Results table with all scores
   - CSV/PDF export for all results

8. Site Audit Tool (/src/pages/SiteAuditTool.tsx):
   - Input: Domain URL
   - Crawl multiple pages (homepage + internal links up to 50 pages)
   - For each page: run on-page checks
   - Aggregate results dashboard:
     - Total pages crawled
     - Issues found (critical, warning, info)
     - Pages with missing titles, meta desc, H1, etc.
   - Recharts pie chart: issue distribution
   - Recharts bar chart: issue severity
```

---

## Phase 11: YouTube, Local, GEO SEO

### API KEY NEEDED: ❌ None

### Antigravity Prompt #11:
```
Create YouTube, Local, and GEO SEO tools:

1. YouTube SEO Checker (/src/pages/YoutubeSEOChecker.tsx):
   - Input: YouTube video URL
   - Fetch video page via CORS proxy
   - Check:
     - Title length and keyword usage
     - Description length and links
     - Tags (if available)
     - Thumbnail quality
     - Closed captions availability
     - Engagement metrics
   - Score: X/100 with recommendations
   - Checklist format for optimization tips

2. Rank Grid Pro (/src/pages/RankGridPro.tsx):
   - Input: Keyword + Location (city/zip)
   - Visual grid showing local rank positions
   - Grid: 3x3 or 5x5 map grid
   - Each cell shows rank position for that location point
   - Color coded: green (top 3), yellow (4-10), red (11+)
   - Uses Google Maps SERP simulation

3. Image Geo Tagger (/src/pages/ImageGeoTagger.tsx):
   - Input: Upload image
   - Set GPS coordinates (latitude, longitude)
   - Write EXIF data with location
   - Download geo-tagged image
   - Map picker for location selection

4. LLMs.txt Generator (/src/pages/LlmsTxtGenerator.tsx):
   - Input: Website URL or manual info
   - AI Prompt: "You are a helpful assistant that generates LLMs.txt files for websites. LLMs.txt is a file that helps AI models understand website content and structure."
   - Generate llms.txt content
   - Copy/download button

5. AI Model Index Checker (/src/pages/AIModelIndexChecker.tsx):
   - Check if website content appears in AI model responses
   - Input: Domain + key topics
   - Test against multiple AI models
   - Report: Indexed / Not Found for each model

6. AI Compatibility Checker (/src/pages/AIModelCompatibility.tsx):
   - System: "You are an AI compatibility analyzer. Return valid JSON only."
   - Analyze website for AI search readiness
   - Checks: structured data, content clarity, entity coverage
   - Score: X/100

7. AI Agents Page (/src/pages/AIAgentsPage.tsx):
   - Hub for AI agent configurations
   - Custom AI prompts management
   - Saved prompts library
```

---

## Phase 12: LMS / Courses System

### API KEY NEEDED: ❌ None

### Antigravity Prompt #12:
```
Create a Learning Management System with courses:

1. /src/pages/CoursesPage.tsx:
Main courses listing page with these courses:

COURSES DATA (store in /src/data/courses.ts):
[
  {
    id: "seo_urdu",
    title: "SEO From Scratch - Urdu & Hindi",
    description: "Complete SEO course in Urdu for beginners",
    thumbnail: "udemy course thumbnail URL",
    source: "udemy",
    externalUrl: "https://www.udemy.com/course/seo-from-scratch-2020/",
    badge: "Free",
    accessTiers: ["free", "professional", "enterprise", "admin"],
    modules: [
      { title: "Introduction to SEO", lessons: [
        { title: "What is SEO?", youtubeId: "VIDEO_ID_HERE", duration: "10:30" },
        { title: "How Search Engines Work", youtubeId: "VIDEO_ID_HERE", duration: "15:20" }
      ]},
      // ... more modules
    ]
  },
  {
    id: "geo_aeo",
    title: "GEO & AEO Mastery: Future-Proof SEO with AI Search Engines",
    accessTiers: ["free", "professional", "enterprise", "admin"],
    badge: null,
    modules: [...]
  },
  {
    id: "semantic_seo",
    title: "Semantic SEO Basic to Advanced",
    accessTiers: ["free", "professional", "enterprise", "admin"],
    badge: null
  },
  {
    id: "technical_seo",
    title: "Technical SEO Course Beginner to Advanced 2026",
    accessTiers: ["free", "professional", "enterprise", "admin"]
  },
  {
    id: "wp_speed",
    title: "WordPress Speed Optimization Masterclass 2026",
    accessTiers: ["free", "professional", "enterprise", "admin"]
  },
  {
    id: "client_seo",
    title: "Client SEO Mastery: Strategies for Ranking Success",
    accessTiers: ["professional", "enterprise", "admin"]  // PAID - Pro only
  },
  {
    id: "affiliate_seo",
    title: "Affiliate SEO Blueprint: Crafting a Winning Strategy",
    accessTiers: ["professional", "enterprise", "admin"]  // PAID
  },
  {
    id: "ecommerce_seo",
    title: "Ecommerce SEO Masterclass: Unlocking Online Visibility",
    accessTiers: ["professional", "enterprise", "admin"]  // PAID
  },
  {
    id: "youtube_seo",
    title: "YouTube SEO Mastery in 2026: Dominate the Platform Like Pro!",
    accessTiers: ["professional", "enterprise", "admin"]  // PAID
  },
  {
    id: "ultimate_seo",
    title: "Ultimate SEO Beginners to Advanced Training 2026",
    accessTiers: ["enterprise", "admin"]  // ENTERPRISE ONLY
  },
  {
    id: "local_seo",
    title: "Local SEO Unleashed: Strategies for Dominating Local Market",
    accessTiers: ["enterprise", "admin"]  // ENTERPRISE ONLY
  }
]

ACCESS CONTROL:
- Check user.level against course.accessTiers
- If user doesn't have access: show "Locked" overlay with "Upgrade to Pro" button
- If free: fully accessible
- Course thumbnails from YouTube video thumbnails: https://img.youtube.com/vi/{youtubeId}/hqdefault.jpg

UI:
- Course cards grid (3 columns)
- Each card: thumbnail, title, badge (Free/Pro/Enterprise), module count
- Click → expand to module/lesson list
- Click lesson → YouTube embed player (iframe)
- Progress tracking: mark lessons as completed (Firestore)
- Completion percentage per course

2. /src/pages/SaasLMS.tsx:
Simple LMS wrapper that shows embedded course content with:
- Left sidebar: lesson list with checkmarks
- Right: YouTube video player
- Below: lesson notes / resources
```

### Antigravity Prompt #12B — Encyclopedia & Resources:
```
Create SEO Encyclopedia and Resources pages:

1. /src/pages/EncyclopediaViewer.tsx:
   - 100+ SEO articles/guides
   - Categories: On-Page, Off-Page, Technical, Content, Local, YouTube, AI SEO
   - Each article: title, content (markdown), category, reading time
   - Search + filter by category
   - Track read articles in user profile (readArticles: {articleId: true})
   - Data: Create /src/data/encyclopedia.ts with article stubs (AI can generate full content)

2. /src/pages/ResourcesPage.tsx:
   - Curated list of SEO resources, tools, blogs
   - Categories: free tools, premium tools, blogs, podcasts, communities
   - Each resource: name, URL, description, category, rating

3. /src/pages/SemanticResourcesPage.tsx:
   - Focused on semantic SEO resources
   - Research papers, guides, case studies
```

---

## Phase 13: Marketplace, Helpdesk, Community

### API KEY NEEDED: ❌ None

### Antigravity Prompt #13:
```
Create marketplace, helpdesk, and community features:

1. Guest Posts Marketplace (/src/pages/GuestPostsMarketplace.tsx):

Firestore collection: "guestPosts"
Document structure:
{
  id: auto,
  userId: string,
  title: "Guest Post on TechBlog.com",
  website: "https://techblog.com",
  da: 65,
  price: 50,
  niche: "Technology",
  type: "guest_post" | "link_insertion" | "sponsored",
  turnaround: "3-5 days",
  description: "...",
  status: "active" | "sold" | "pending",
  createdAt: timestamp
}

Features:
- Listing grid with filter (niche, DA range, price range, type)
- "Post Listing" form for sellers
- "Buy" button → WhatsApp contact or payment flow
- Seller ratings/reviews
- Admin approval before listing goes live

2. Niche Submission (/src/pages/NicheSubmission.tsx + NicheSubmissionForm.tsx):

Firestore collection: "nicheSubmissions"
{
  userId: string,
  website: "https://example.com",
  niche: "Health",
  da: 55,
  traffic: "10K-50K",
  price: 25,
  status: "pending" | "approved" | "rejected",
  createdAt: timestamp
}

3. Helpdesk (/src/pages/HelpdeskPage.tsx):

Firestore collection: "tickets"
{
  id: auto,
  userId: string,
  userEmail: string,
  subject: "Bug in E-E-A-T Audit",
  message: "...",
  status: "open" | "in_progress" | "resolved" | "closed",
  priority: "low" | "medium" | "high",
  replies: [
    { from: "user" | "admin", message: "...", timestamp: "..." }
  ],
  createdAt: timestamp
}

Features:
- Create new ticket form
- My tickets list with status badges
- Ticket detail view with reply thread
- Admin can reply (from admin panel)
- Status change notifications

UI: Ticket list table → click → detail view with chat-like reply thread
```

---

## Phase 14: Admin Panel

### API KEY NEEDED: ❌ None

### Antigravity Prompt #14:
```
Create admin panel (only visible to users with isAdmin: true):

1. AdminPanel layout (/src/pages/AdminPanel.tsx + AdminPanelSidebar.tsx):
   - Separate sidebar for admin (different from main dashboard)
   - Admin routes under /admin/*

2. AdminDashboard (/src/pages/AdminDashboard.tsx):
   - Total users count
   - New registrations this week/month (Recharts line chart)
   - Active users chart
   - Revenue overview
   - Quick stats cards

3. AdminUsersPanel (/src/pages/AdminUsersPanel.tsx):
   - Users table (paginated, searchable)
   - Columns: Name, Email, Plan, Signup Date, Last Login, Status
   - Actions: Change plan, Ban/Unban, Delete, View activity
   - Filter by plan level
   - Export users CSV

4. AdminPaymentReview (/src/pages/AdminPaymentReview.tsx):
   Firestore collection: "payments"
   {
     userId: string,
     userEmail: string,
     plan: "professional" | "enterprise" | "lifetime",
     amount: 20,
     currency: "USD",
     method: "paypal" | "bank_transfer" | "jazzcash" | "easypaisa" | "payoneer",
     transactionId: "user-provided-ref",
     screenshot: "firebase-storage-url", // payment proof
     status: "pending" | "approved" | "rejected",
     createdAt: timestamp,
     reviewedAt: timestamp,
     reviewedBy: "admin-uid"
   }
   
   Features:
   - Pending payments table
   - View payment proof (screenshot)
   - Approve button → updates user's level in "users" collection
   - Reject button with reason
   - Payment history table

5. AdminNicheReview (/src/pages/AdminNicheReview.tsx):
   - Review niche submissions
   - Approve/Reject with comments
   - Bulk actions

6. AdminUserAnalytics (/src/pages/AdminUserAnalytics.tsx):
   - Create Vercel function /api/admin-analytics.ts
   - User activity heatmap
   - Most used tools chart (Recharts bar chart)
   - Geographic distribution
   - Retention metrics

7. AdminAffiliatePanel (/src/pages/AdminAffiliatePanel.tsx):
   - Manage affiliate accounts
   - View referral stats
   - Process payouts
```

---

## Phase 15: Payment System

### API KEY NEEDED: ❌ None (manual payments)

### Antigravity Prompt #15:
```
Create manual payment system:

1. Upgrade Page (/src/pages/UpgradePage.tsx):

Pricing cards (3 + lifetime):

FREE ($0/month):
- Access to all SEO tools
- Basic backlink directory
- Encyclopedia access
- Community support

PROFESSIONAL ($20/month):
- Everything in Free
- Full backlink database
- AI content generation
- Priority email support
- Pro courses access

ENTERPRISE ($50/month):
- Everything in Professional
- Unlimited projects
- API access
- 24/7 priority support
- All courses access

LIFETIME ($100 one-time):
- Everything forever
- All future updates included

Each plan card: "Get Started" / "Upgrade" button

2. Payment Flow:
   a. User clicks "Upgrade" on desired plan
   b. Show payment instructions modal:
      - PayPal: Send to [your PayPal email]
      - Bank Transfer: [bank details]
      - JazzCash: [number]
      - Easypaisa: [number]
      - Payoneer: [email]
   c. User makes payment externally
   d. User comes back, fills "Payment Confirmation" form:
      - Transaction ID / Reference number
      - Payment method used
      - Upload screenshot proof (Firebase Storage)
      - Selected plan
   e. Creates document in "payments" collection (status: "pending")
   f. Shows "Payment under review" message
   g. Admin reviews in AdminPaymentReview
   h. Admin approves → user's level updated

3. Lifetime Deal Page (/src/pages/LifetimeDealPage.tsx):
   - Special landing page for lifetime deal
   - Countdown timer (optional)
   - "Limited spots remaining" urgency
   - Same payment flow as above

4. Settings Page (/src/pages/SettingsPage.tsx):
   - Profile: Edit name, email, photo
   - API Keys: OpenAI, OpenRouter, Claude key management (localStorage)
   - Current plan display
   - Payment history
   - Connected accounts (GSC, Bing)
   - Notification preferences
   - Delete account option
```

---

## Phase 16: Affiliate System

### API KEY NEEDED: ❌ None

### Antigravity Prompt #16:
```
Create affiliate/referral system:

Firestore collection: "affiliates"
{
  userId: string,
  referralCode: "RANK-abc123",
  referralLink: "https://rankforgeai.com?ref=RANK-abc123",
  totalReferrals: 0,
  totalEarnings: 0,
  pendingEarnings: 0,
  paidEarnings: 0,
  referrals: [
    { userId: "...", date: "...", plan: "professional", commission: 5 }
  ],
  payoutMethod: "paypal" | "jazzcash" | "bank",
  payoutDetails: "...",
  status: "active" | "inactive",
  createdAt: timestamp
}

1. BecomeAffiliate (/src/pages/BecomeAffiliate.tsx):
   - Info page about affiliate program (30% commission)
   - "Join Now" button
   - Creates affiliate document in Firestore
   - Generates unique referral code

2. AffiliateDashboard (/src/pages/AffiliateDashboard.tsx):
   - Referral link (copy button)
   - Stats: Total referrals, Total earnings, Pending, Paid
   - Recharts chart: referrals over time
   - Referral table: Date, User (masked email), Plan, Commission, Status
   - Payout request button
   - Payout history

3. Referral tracking:
   - Check URL for ?ref= parameter on signup
   - Store referrer in new user document
   - When referred user upgrades, calculate commission
   - Add to affiliate's pendingEarnings
```

---

## Phase 17: Security, Firestore Rules & Deployment

### API KEY NEEDED: ✅ Vercel Account + Domain

### Antigravity Prompt #17A — Firestore Security Rules:
```
Create Firestore security rules (firestore.rules):

rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Helper: check if user is authenticated
    function isAuth() {
      return request.auth != null;
    }
    
    // Helper: check if user is admin
    function isAdmin() {
      return isAuth() && get(/databases/$(database)/documents/users/$(request.auth.uid)).data.isAdmin == true;
    }
    
    // Helper: check if user owns the document
    function isOwner(userId) {
      return isAuth() && request.auth.uid == userId;
    }
    
    // Users collection
    match /users/{userId} {
      allow read: if isAuth() && (isOwner(userId) || isAdmin());
      allow create: if isAuth() && isOwner(userId);
      allow update: if isAuth() && (isOwner(userId) || isAdmin());
      allow delete: if isAdmin();
    }
    
    // Projects
    match /projects/{projectId} {
      allow read, write: if isAuth() && (resource.data.userId == request.auth.uid || isAdmin());
      allow create: if isAuth();
    }
    
    // Payments
    match /payments/{paymentId} {
      allow read: if isAuth() && (resource.data.userId == request.auth.uid || isAdmin());
      allow create: if isAuth();
      allow update: if isAdmin();
    }
    
    // Tickets (helpdesk)
    match /tickets/{ticketId} {
      allow read: if isAuth() && (resource.data.userId == request.auth.uid || isAdmin());
      allow create: if isAuth();
      allow update: if isAuth() && (resource.data.userId == request.auth.uid || isAdmin());
    }
    
    // Guest posts
    match /guestPosts/{postId} {
      allow read: if isAuth();
      allow create: if isAuth();
      allow update, delete: if isAuth() && (resource.data.userId == request.auth.uid || isAdmin());
    }
    
    // Niche submissions
    match /nicheSubmissions/{subId} {
      allow read: if isAuth();
      allow create: if isAuth();
      allow update: if isAdmin();
    }
    
    // Affiliates
    match /affiliates/{affId} {
      allow read: if isAuth() && (isOwner(affId) || isAdmin());
      allow create: if isAuth();
      allow update: if isAdmin();
    }
    
    // Courses progress
    match /courseProgress/{progressId} {
      allow read, write: if isAuth() && resource.data.userId == request.auth.uid;
      allow create: if isAuth();
    }
    
    // Tools data (cached results)
    match /tools/{toolId} {
      allow read: if isAuth();
      allow write: if isAuth();
    }
    
    // Backlinks
    match /backlinks/{blId} {
      allow read: if isAuth();
      allow write: if isAuth();
    }
  }
}
```

### Antigravity Prompt #17B — Vercel Deployment:
```
Set up Vercel deployment:

1. Create vercel.json in project root:
{
  "framework": "vite",
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "rewrites": [
    { "source": "/((?!api/).*)", "destination": "/index.html" }
  ],
  "headers": [
    {
      "source": "/api/(.*)",
      "headers": [
        { "key": "Access-Control-Allow-Origin", "value": "*" },
        { "key": "Access-Control-Allow-Methods", "value": "GET,POST,OPTIONS" }
      ]
    }
  ]
}

2. Create .env.local with all environment variables:
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
DEEPSEEK_API_KEY=your_deepseek_key
GOOGLE_CLIENT_ID=your_oauth_client_id
GOOGLE_CLIENT_SECRET=your_oauth_secret
GOOGLE_PAGESPEED_API_KEY=your_pagespeed_key

3. Set same environment variables in Vercel Dashboard:
   - Go to Project Settings → Environment Variables
   - Add all variables above
   - IMPORTANT: VITE_ prefixed vars are for frontend (public)
   - Non-VITE_ vars are for serverless functions only (private/secret)

4. Deploy:
   vercel --prod

5. Custom domain setup:
   - Vercel Dashboard → Domains → Add domain
   - Add DNS records as instructed
   - SSL auto-configured
```

### Antigravity Prompt #17C — SEO Micro Tools Suite:
```
Create 50+ micro SEO tools page at /src/pages/SEOTools.tsx:

A single page with tabs or accordion sections containing small, useful SEO utilities.
All work client-side (no API needed):

Text Tools:
- Word Counter (count words, characters, sentences, paragraphs)
- Character Counter
- Case Converter (upper, lower, title, sentence case)
- Text Reverser
- Lorem Ipsum Generator
- Remove Duplicate Lines
- Text to Slug Converter

Meta Tools:
- Meta Tag Generator (title + description)
- Open Graph Generator
- Twitter Card Generator
- Robots.txt Generator
- .htaccess Redirect Generator
- XML Sitemap Generator (manual input)

Keyword Tools:
- Keyword Density Checker (paste content, shows keyword frequency %)
- Word Frequency Counter
- SERP Preview (show how page looks in Google results)
- Google Rich Results Preview

Link Tools:
- URL Encoder/Decoder
- UTM Builder
- Anchor Text Analyzer
- Redirect Checker (via /api/check-redirects)
- HTTP Header Checker
- URL Shortener (via API or simple redirect)

Security Tools:
- SSL Checker (check certificate details)
- WHOIS Lookup (via CORS proxy)
- DNS Lookup
- IP Address Finder
- HTTP/2 Check
- Security Headers Check

Performance Tools:
- Image Compressor (client-side using canvas)
- Base64 Encoder/Decoder
- Minify HTML/CSS/JS (basic client-side)
- Gzip Size Calculator
- Browser Cache Checker

Social Tools:
- Social Share Count (basic check)
- Open Graph Debugger (fetch and parse og tags)

Each tool:
- Simple input/output UI in a card
- Instant results (no loading)
- Copy result button
- All self-contained, no external API
```

---

## Result Formats Reference

### How Audit Results Come Back:
```typescript
interface AuditResult {
  url: string;
  timestamp: string;
  overallScore: number;  // 0-100
  categories: {
    experience: { score: number; checks: Check[] };
    expertise: { score: number; checks: Check[] };
    authority: { score: number; checks: Check[] };
    trust: { score: number; checks: Check[] };
    schema: { score: number; checks: Check[] };
  };
}

interface Check {
  id: string;
  name: string;
  description: string;
  result: "pass" | "fail" | "manual" | "unknown";
  details: string;  // specific finding
  videoTip: string; // YouTube URL
  severity: "critical" | "warning" | "info";
}
```

### How AI Content Results Come Back:
```typescript
// From /api/deepseek or /api/openai
interface AIResponse {
  text: string;  // AI generated content (may be JSON string for structured data)
  usage?: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

// For NLP tools, text is parsed as JSON:
interface NLPResult {
  keywords?: string[];
  entities?: { name: string; type: string; relevance: number }[];
  ngrams?: { phrase: string; count: number }[];
}
```

### How PDF Reports Are Generated:
```typescript
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import html2canvas from 'html2canvas';

function generatePDFReport(auditResult: AuditResult) {
  const doc = new jsPDF();
  
  // Header
  doc.setFontSize(20);
  doc.text('RankForge AI - SEO Audit Report', 20, 20);
  doc.setFontSize(12);
  doc.text(`URL: ${auditResult.url}`, 20, 30);
  doc.text(`Date: ${auditResult.timestamp}`, 20, 38);
  doc.text(`Overall Score: ${auditResult.overallScore}/100`, 20, 46);
  
  // Scores table
  autoTable(doc, {
    head: [['Category', 'Score', 'Status']],
    body: Object.entries(auditResult.categories).map(([cat, data]) => [
      cat.charAt(0).toUpperCase() + cat.slice(1),
      `${data.score}/100`,
      data.score >= 80 ? 'Good' : data.score >= 60 ? 'Needs Work' : 'Poor'
    ]),
    startY: 55
  });
  
  // Checks detail
  let y = doc.lastAutoTable.finalY + 10;
  Object.entries(auditResult.categories).forEach(([cat, data]) => {
    if (y > 250) { doc.addPage(); y = 20; }
    doc.setFontSize(14);
    doc.text(cat.toUpperCase(), 20, y);
    y += 8;
    
    autoTable(doc, {
      head: [['Check', 'Result', 'Details']],
      body: data.checks.map(c => [c.name, c.result, c.details || '-']),
      startY: y
    });
    y = doc.lastAutoTable.finalY + 10;
  });
  
  doc.save(`rankforge-audit-${auditResult.url.replace(/https?:\/\//, '')}.pdf`);
}
```

### How CSV Exports Work:
```typescript
function downloadCSV(data: any[], filename: string) {
  const headers = Object.keys(data[0]).join(',');
  const rows = data.map(row => Object.values(row).map(v => `"${v}"`).join(','));
  const csv = [headers, ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${filename}.csv`;
  a.click();
}
```

---

## Database Schema (Complete)

### Firestore Collections Map:

```
📁 users/
  └─ {userId}
     ├── uid: string
     ├── email: string
     ├── displayName: string
     ├── photoURL: string
     ├── level: "free" | "professional" | "enterprise" | "lifetime" | "admin"
     ├── isAdmin: boolean
     ├── projects: string[]
     ├── readArticles: { [articleId]: true }
     ├── openaiApiKey: string (encrypted or empty)
     ├── referredBy: string (affiliate code)
     ├── createdAt: Timestamp
     └── lastLogin: Timestamp

📁 projects/
  └─ {projectId}
     ├── userId: string
     ├── name: string
     ├── domain: string
     ├── createdAt: Timestamp
     └── lastAudit: Timestamp

📁 payments/
  └─ {paymentId}
     ├── userId: string
     ├── userEmail: string
     ├── plan: string
     ├── amount: number
     ├── currency: string
     ├── method: string
     ├── transactionId: string
     ├── screenshot: string (Storage URL)
     ├── status: "pending" | "approved" | "rejected"
     ├── createdAt: Timestamp
     ├── reviewedAt: Timestamp
     └── reviewedBy: string

📁 tickets/
  └─ {ticketId}
     ├── userId: string
     ├── userEmail: string
     ├── subject: string
     ├── message: string
     ├── status: "open" | "in_progress" | "resolved" | "closed"
     ├── priority: "low" | "medium" | "high"
     ├── replies: Array<{ from, message, timestamp }>
     └── createdAt: Timestamp

📁 guestPosts/
  └─ {postId}
     ├── userId: string
     ├── title: string
     ├── website: string
     ├── da: number
     ├── price: number
     ├── niche: string
     ├── type: string
     ├── turnaround: string
     ├── status: "active" | "sold" | "pending"
     └── createdAt: Timestamp

📁 nicheSubmissions/
  └─ {subId}
     ├── userId: string
     ├── website: string
     ├── niche: string
     ├── da: number
     ├── traffic: string
     ├── price: number
     ├── status: "pending" | "approved" | "rejected"
     └── createdAt: Timestamp

📁 affiliates/
  └─ {userId}
     ├── referralCode: string
     ├── referralLink: string
     ├── totalReferrals: number
     ├── totalEarnings: number
     ├── pendingEarnings: number
     ├── paidEarnings: number
     ├── referrals: Array<{ userId, date, plan, commission }>
     ├── payoutMethod: string
     ├── payoutDetails: string
     ├── status: "active" | "inactive"
     └── createdAt: Timestamp

📁 backlinks/
  └─ {resultId}
     ├── userId: string
     ├── domain: string
     ├── results: Array<backlink data>
     └── createdAt: Timestamp

📁 tools/
  └─ {cacheId}
     ├── userId: string
     ├── toolName: string
     ├── input: any
     ├── output: any
     └── createdAt: Timestamp

📁 courseProgress/
  └─ {progressId}
     ├── userId: string
     ├── courseId: string
     ├── completedLessons: string[]
     ├── lastLesson: string
     └── updatedAt: Timestamp
```

---

## Video/Course Content Structure

### Free Courses (All Users):
1. SEO From Scratch - Urdu & Hindi
2. GEO & AEO Mastery
3. Semantic SEO Basic to Advanced
4. Technical SEO Beginner to Advanced 2026
5. WordPress Speed Optimization Masterclass

### Paid Courses (Professional Plan):
6. Client SEO Mastery
7. Affiliate SEO Blueprint
8. Ecommerce SEO Masterclass
9. YouTube SEO Mastery in 2026

### Enterprise Courses (Enterprise Plan):
10. Ultimate SEO Training
11. Local SEO Unleashed

### Video Embed Pattern:
```html
<!-- YouTube embed in course lesson -->
<iframe 
  src="https://www.youtube.com/embed/{youtubeId}?autoplay=1&rel=0"
  class="w-full h-full absolute inset-0"
  title="{lessonTitle}"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  allowfullscreen
/>

<!-- Thumbnail for listing -->
<img src="https://img.youtube.com/vi/{youtubeId}/hqdefault.jpg" alt="{title}" />
```

### Video Tips in Audit Tools:
Each E-E-A-T check has a YouTube video tip. When user clicks "Watch Video" on any check, it opens the YouTube link. These are educational videos explaining how to fix each specific issue.

---

## Weak & Missing Steps Guide

### COMMON MISTAKES (Check These After Each Phase):

**Phase 1:**
- [ ] Tailwind v4 syntax is different from v3 — make sure import is correct
- [ ] Vite needs `@tailwindcss/vite` plugin, not PostCSS config
- [ ] Material Symbols CSS link must be in index.html, not imported in JS

**Phase 2:**
- [ ] Firebase `onAuthStateChanged` must be in useEffect with cleanup
- [ ] Google Auth popup may be blocked — add fallback `signInWithRedirect`
- [ ] Don't forget to create user document on FIRST login (check if exists first)
- [ ] isAdmin check: match against YOUR email, not hardcode someone else's

**Phase 3:**
- [ ] React.lazy imports must use default export: `() => import('./Page')`
- [ ] Suspense fallback should show loading spinner, not blank
- [ ] Sidebar z-index must be above content on mobile
- [ ] Active route detection: use `useLocation().pathname`

**Phase 4:**
- [ ] CORS proxy rate limiting — implement fallback chain
- [ ] Some sites block fetch — handle 403/timeout gracefully
- [ ] HTML parsing: use DOMParser, not regex
- [ ] Check both `<link rel="icon">` AND `<link rel="shortcut icon">`
- [ ] Schema detection: parse `<script type="application/ld+json">` tags

**Phase 5:**
- [ ] DeepSeek API format is OpenAI-compatible — same `messages` array
- [ ] Handle JSON parse errors from AI (sometimes AI returns markdown instead of JSON)
- [ ] BYOK keys in localStorage — never send to your own server/log
- [ ] Rate limiting: add delay between consecutive AI calls
- [ ] Token limit: deepseek-chat max output is 8K tokens

**Phase 10:**
- [ ] PageSpeed API needs API key enabled in Google Cloud Console
- [ ] GSC OAuth: redirect URI must match exactly (including trailing slash)
- [ ] Bing API key is separate from Bing Webmaster login

**Phase 12:**
- [ ] YouTube embed must have `?rel=0` to prevent showing competitor videos
- [ ] Course access check must happen before showing video
- [ ] Locked courses should show blurred thumbnail, not hidden entirely

**Phase 14:**
- [ ] Admin route protection: double check isAdmin before rendering
- [ ] Admin panel should NOT be accessible via URL even if user guesses path

**Phase 15:**
- [ ] Payment proof upload: limit file size (max 5MB)
- [ ] Payment status should update user level ONLY through admin action
- [ ] Never auto-approve payments

**Phase 17:**
- [ ] Firestore rules must be deployed: `firebase deploy --only firestore:rules`
- [ ] Environment variables in Vercel: VITE_ prefix = public, no prefix = secret
- [ ] Test with both `vercel dev` (local) and `vercel --prod` (production)

### MISSING FEATURES TO ADD LATER:
1. **Email notifications** (Firebase Cloud Functions or third-party like SendGrid)
2. **Password strength meter** on signup
3. **2FA** (two-factor authentication)
4. **Rate limiting** on API endpoints
5. **Caching** (tool results in Firestore to avoid re-fetching)
6. **Error boundary** (React error boundary for crash protection)
7. **Loading skeletons** (better UX during data fetch)
8. **Dark/Light mode toggle** (currently dark only)
9. **Internationalization** (Urdu, Hindi, Arabic language support)
10. **Desktop app** (Electron wrapper — referenced in WindowsAppPage)
11. **Messenger CRM** (referenced in MessengerCRMPrivacyPolicy — future feature)

---

## Cost Summary

### To Build (Using Antigravity):
| Item | Cost |
|---|---|
| Antigravity | Free (Google's AI IDE) |
| Your time | ~2-4 weeks with Antigravity |
| **Total build cost** | **$0** |

### To Run (Monthly):

| Scale | Firebase | Vercel | DeepSeek | Domain | **Total** |
|---|---|---|---|---|---|
| 0-100 users | $0 (free tier) | $0 (free tier) | $2-5 | $1 | **$3-6/month** |
| 100-1K users | $5-15 | $20 (Pro) | $10-30 | $1 | **$36-66/month** |
| 1K-10K users | $30-100 | $20-50 | $50-200 | $1 | **$100-350/month** |

### One-Time Costs:
| Item | Cost |
|---|---|
| Domain | $10-15/year |
| DeepSeek credit (minimum) | $5 |
| **Total** | **~$15-20** |

---

## Final Deployment Checklist

- [ ] All 60+ tools working
- [ ] Firebase Auth (Email + Google) working
- [ ] Firestore rules deployed
- [ ] All 13 API routes deployed on Vercel
- [ ] DeepSeek API key set in Vercel env vars
- [ ] Google OAuth Client ID configured
- [ ] PDF export working on all audit tools
- [ ] CSV export working
- [ ] Admin panel accessible only to admin
- [ ] Payment flow working end-to-end
- [ ] Courses accessible by plan tier
- [ ] Mobile responsive
- [ ] SEO meta tags on landing page
- [ ] Google Analytics configured
- [ ] Custom domain connected
- [ ] SSL working (auto via Vercel)

---

*This guide is designed to be fed directly to Google Antigravity, phase by phase. Each prompt can be given as-is. If Antigravity's context limit runs out, switch accounts and continue from the next phase.*

*Project: RankForge AI*  
*Generated: June 7, 2026*
