# RankForge AI — Complete File Tree

```
rankforge-ai/
├── .env.example              # Environment variables template
├── .gitignore                # Git ignore rules
├── FILE_TREE.md              # This file
├── HANDOFF.md                # Next session instructions
├── firestore.rules           # Firestore security rules
├── index.html                # Entry HTML (Vite SPA)
├── package.json              # Dependencies + scripts
├── tsconfig.json             # TypeScript config (React JSX)
├── tsconfig.node.json        # TypeScript config (Vite/Node)
├── vite.config.ts            # Vite config (React + Tailwind + aliases)
│
├── api/                      # Vercel Serverless Functions (backend)
│   ├── apify.ts              # Apify actor runner (credit-safe defaults)
│   ├── deepseek.ts           # DeepSeek AI chat completions
│   └── proxy.ts              # CORS proxy (SSRF protected + rate limited)
│
├── public/
│   └── favicon.svg           # App favicon
│
└── src/                      # Frontend source
    ├── main.tsx              # React entry point
    ├── App.tsx               # Routes + lazy loading + ProtectedRoute
    │
    ├── brain/                # Beyond SEO intelligence layer
    │   ├── beyond-seo/       # [PENDING] Beyond SEO skill files (reference)
    │   ├── dataLayer.ts      # Apify-first data fetcher + CORS fallback
    │   └── prompts.ts        # System prompt + per-tool instructions
    │
    ├── components/           # Shared UI components
    │   ├── DashboardLayout.tsx  # Sidebar + header + routing outlet
    │   ├── ErrorBoundary.tsx    # React error boundary (crash protection)
    │   ├── LoadingSpinner.tsx   # Loading state component
    │   └── QuotaBar.tsx         # Usage quota progress bars
    │
    ├── context/              # React contexts (global state)
    │   ├── AuthContext.tsx    # Firebase auth + user profile
    │   └── QuotaContext.tsx   # Daily/weekly quota tracking (95% auto-stop)
    │
    ├── lib/                  # Utilities + configs
    │   └── firebase.ts       # Firebase app initialization
    │
    ├── pages/                # Route pages (lazy loaded)
    │   ├── DashboardHome.tsx    # Dashboard overview
    │   ├── ForgotPasswordPage.tsx
    │   ├── LandingPage.tsx      # Public landing page
    │   ├── LoginPage.tsx        # Email/Password + Google login
    │   ├── SettingsPage.tsx     # API keys + profile settings
    │   ├── SignupPage.tsx       # Registration
    │   └── tools/               # SEO tool pages
    │       ├── EEATAuditTool.tsx    # E-E-A-T audit (19 checks)
    │       └── OnPageSEOChecker.tsx # On-page SEO (13+ checks)
    │
    ├── styles/
    │   └── global.css        # Tailwind CSS + custom theme variables
    │
    ├── api/                  # [PENDING] Client-side API helpers
    ├── data/                 # [PENDING] Static data (backlink directory)
    └── hooks/                # [PENDING] Custom React hooks
```

## Pending Directories (to be filled in next phases)
- `src/brain/beyond-seo/` — Copy Beyond SEO skill files here as reference
- `src/data/` — Backlink directory CSV, encyclopedia data
- `src/hooks/` — Custom hooks for common patterns
- `src/api/` — Client-side fetch wrappers
- `src/pages/tools/` — 50+ more tool pages (Phase 4-11)
