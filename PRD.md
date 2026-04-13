# AIPriceBoard — PRD
## Compare AI Tool Pricing Fast

---

## 1. Overview

**Service Name:** AIPriceBoard
**Tagline:** "Compare AI pricing in seconds — tokens, costs, and features side by side"
**URL Pattern:** `ai-price-board.vercel.app`
**GitHub Repo:** `taeshin11/ai-price-board`

AIPriceBoard is a programmatic SEO dashboard for comparing AI tool and LLM pricing. It covers cost-per-token for language models, per-image for image generators, per-minute for voice APIs, and per-seat for code assistants. All data is sourced from a manually maintained Google Sheets (from public pricing pages) — zero API cost, SSG build.

**Target Users:**
- Developers and engineers choosing LLM APIs
- Startup founders optimizing AI infrastructure costs
- Product managers evaluating AI tool budgets
- Researchers and analysts tracking AI pricing trends
- Enterprises comparing vendor costs at scale

---

## 2. Core Features

| ID  | Feature                                          | Priority |
|-----|--------------------------------------------------|----------|
| F01 | Homepage pricing leaderboard by category         | P0       |
| F02 | Tool detail page `/tools/[slug]`                 | P0       |
| F03 | Category pages (llm/image/code/voice/embedding)  | P0       |
| F04 | Compare page `/compare/[a]-vs-[b]`               | P0       |
| F05 | Cost calculator (token × price = total cost)     | P1       |
| F06 | Filter & sort (price, context window, category)  | P1       |
| F07 | "Best for X" recommendation badges               | P1       |
| F08 | i18n support (8 languages)                       | P1       |
| F09 | Visitor counter (footer)                         | P1       |
| F10 | Google Sheets webhook on interaction             | P1       |
| F11 | Adsterra ad placements                           | P1       |
| F12 | Sitemap + hreflang + schema.org                  | P0       |
| F13 | research_history/ milestone logs                 | P2       |

---

## 3. Tech Stack

| Layer       | Technology                                      |
|-------------|------------------------------------------------|
| Framework   | Next.js 14 (App Router, SSG)                   |
| Styling     | Tailwind CSS v3 (mobile-first, pastel palette) |
| Data        | Google Sheets → CSV → parsed at build time     |
| Charts      | None (pricing displayed as badge tables)       |
| Calculator  | Client-side JavaScript (no backend needed)     |
| Deployment  | Vercel (`npx vercel --prod`)                   |
| Repo        | GitHub via `gh` CLI (`taeshin11/ai-price-board`) |
| i18n        | `next-intl`                                    |
| SEO         | `next-sitemap`, JSON-LD schema                 |
| Analytics   | Vercel Analytics (free tier)                   |
| Ads         | Adsterra (Social Bar + Native Banner + Display) |

---

## 4. Data Sources

### Primary: Google Sheets CSV
**Sheet structure — main tools sheet:**
```
slug, tool_name, provider, category, model_name,
input_price_per_1m_tokens, output_price_per_1m_tokens,
context_window_tokens, max_output_tokens,
free_tier_available, free_tier_limit,
price_per_image, image_resolution, image_model,
price_per_minute_voice, voice_model,
price_per_seat_monthly, code_tool_type,
embedding_price_per_1m_tokens,
api_available, pricing_url, last_verified_date,
logo_url, short_description
```

**Categories:**
- `llm` — Large Language Models (GPT-4o, Claude, Gemini, Llama, Mistral, etc.)
- `image` — Image generation (DALL-E, Midjourney, Stable Diffusion, Flux, etc.)
- `code` — Code assistants (GitHub Copilot, Cursor, Codeium, Tabnine, etc.)
- `voice` — Voice/TTS/STT (ElevenLabs, OpenAI TTS, Deepgram, AssemblyAI, etc.)
- `embedding` — Embedding APIs (OpenAI, Cohere, Voyage, etc.)

**Env variable:** `SHEETS_CSV_URL`
**Fallback:** `data/ai-tools-fallback.json` (50 tools pre-loaded)

### Supplementary Static Data
- `data/providers.json` — provider metadata (logo, website, funding stage)
- `data/categories.json` — category descriptions and use cases

---

## 5. Page Structure & SEO

### `/` — Homepage
- **Title:** "AI Pricing Comparison 2026: LLMs, Image, Voice, Code APIs | AIPriceBoard"
- **H1:** "Compare AI Tool Pricing Fast"
- Category tabs: LLM / Image / Code / Voice / Embedding
- Pricing leaderboard table (sortable by cost)
- "Cheapest per 1M tokens" + "Most capable" highlight cards
- Free tier filter toggle
- Native Banner ad below hero
- FAQ section (How is AI pricing calculated? What is a token?)
- Schema: `WebSite`, `ItemList`, `FAQPage`

### `/tools/[slug]` — Tool Detail
- **Title:** "[Tool Name] Pricing ([Month] 2026): Cost per Token, Free Tier | AIPriceBoard"
- **H1:** "[Tool Name] — Full Pricing Breakdown"
- Pricing table (all tiers, all models within tool)
- Context window visualization (bar relative to max)
- Cost calculator: "If I send X tokens/day → $Y/month"
- "Compare with similar" grid (4 tools, same category)
- Display banner mid-page
- Schema: `SoftwareApplication`, `Offer`, `BreadcrumbList`

### `/categories/[type]` — Category Pages
- **Title:** "Best [LLM/Image/Code/Voice] AI APIs by Price (2026) | AIPriceBoard"
- **H1:** "Cheapest [Category] AI APIs Ranked"
- Full ranked list with pricing badges
- Category explainer paragraph (SEO content)
- Filter: provider, free tier, context size
- Schema: `ItemList`, `BreadcrumbList`

### `/compare/[a]-vs-[b]` — Head-to-Head
- **Title:** "[Tool A] vs [Tool B]: Price, Speed & Features Compared | AIPriceBoard"
- **H1:** "[Tool A] vs [Tool B] — Side-by-Side Pricing"
- Side-by-side table: input cost, output cost, context, free tier, speed
- "Better for budget" vs "Better for capability" verdict badges
- Both tools' cost calculators side by side
- Schema: Custom comparison JSON-LD

### SEO Infrastructure
```
/sitemap.xml     — all tools + categories + compare pairs
/robots.txt      — allow all
/[lang]/...      — hreflang 8 locales
```

**Priority compare pairs** (pre-generated at build):
- `gpt-4o-vs-claude-3-5-sonnet`
- `claude-3-5-sonnet-vs-gemini-1-5-pro`
- `dall-e-3-vs-midjourney-v6`
- `github-copilot-vs-cursor`
- All top-20 tools × top-20 tools = 380 compare pages

---

## 6. UI/UX Design

### Color Palette (Soft Pastel)
```css
--bg-primary:    #F0F9FF   /* sky blue white */
--bg-card:       #FFFFFF
--bg-accent:     #E0F2FE   /* light blue */
--text-primary:  #0C4A6E
--text-secondary:#6B7280
--price-cheap:   #D1FAE5   /* green — cheapest */
--price-mid:     #FEF9C3   /* yellow — mid */
--price-expensive:#FEE2E2  /* red — most expensive */
--free-badge:    #DBEAFE   /* blue — free tier */
--cta-button:    #0284C7   /* sky blue */
--border:        #E0F2FE
```

### Layout Principles
- Mobile-first: category tabs scroll horizontally on mobile
- Pricing table: horizontally scrollable on mobile
- Card: tool logo (32px), name, category badge, price per 1M tokens prominently
- "Free" badge: blue pill on top-right of card
- Comparison page: sticky side-by-side on desktop, stacked on mobile
- Calculator: inline, real-time update (no submit button)

### Key Components
- `CategoryTabs` — LLM / Image / Code / Voice / Embedding
- `PricingTable` — sortable columns, color-coded rows
- `ToolCard` — logo, name, cheapest price, free badge
- `CostCalculator` — slider (token volume) → monthly cost output
- `CompareTable` — two-column comparison with winner badges
- `ContextWindowBar` — visual % bar (e.g. "128K / 200K max")
- `FreeTierBadge` — "Free tier: 10K tokens/day"

---

## 7. i18n Configuration

**Supported Locales:** `en`, `ko`, `ja`, `zh`, `es`, `fr`, `de`, `pt`
**Default Locale:** `en`
**Library:** `next-intl`

**Key Translation Strings:**
```json
{
  "hero.title": "Compare AI Tool Pricing Fast",
  "hero.subtitle": "Real pricing for {count} AI tools — updated monthly",
  "category.llm": "Language Models",
  "category.image": "Image Generation",
  "category.code": "Code Assistants",
  "category.voice": "Voice & Speech",
  "category.embedding": "Embeddings",
  "filter.freeOnly": "Free tier only",
  "filter.sortBy": "Sort by",
  "filter.cheapest": "Cheapest first",
  "tool.inputCost": "Input cost per 1M tokens",
  "tool.outputCost": "Output cost per 1M tokens",
  "tool.contextWindow": "Context window",
  "tool.freeTier": "Free tier",
  "calculator.title": "Cost Calculator",
  "calculator.tokensPerDay": "Tokens per day",
  "calculator.monthlyEstimate": "Monthly estimate",
  "compare.betterForBudget": "Better for budget",
  "compare.betterForCapability": "Better for capability",
  "footer.visitorsToday": "Visitors today",
  "footer.visitorsTotal": "Total visitors",
  "footer.lastVerified": "Prices last verified"
}
```

---

## 8. Ad Integration (Adsterra)

### Social Bar — `<head>`
```html
<!-- TODO: Replace with Adsterra Social Bar script -->
<!-- ADSTERRA_SOCIAL_BAR_PLACEHOLDER -->
```

### Native Banner — Below Hero / Category Tabs
```html
<!-- TODO: Adsterra Native Banner -->
<div id="adsterra-native-banner" class="my-6 w-full">
  {/* ADSTERRA_NATIVE_BANNER_PLACEHOLDER */}
</div>
```

### Display Banner — Mid-Page (Tool Detail, between pricing and calculator)
```html
<!-- TODO: Adsterra Display Banner 728x90 / 320x50 -->
<div id="adsterra-display-banner" class="my-8 flex justify-center">
  {/* ADSTERRA_DISPLAY_BANNER_PLACEHOLDER */}
</div>
```

---

## 9. Google Sheets Webhook

**Trigger:** tool_view, compare_click, calculator_use, filter_apply, category_select

### Payload Schema
```json
{
  "event": "tool_view | compare_click | calculator_use | filter_apply | category_select",
  "tool_slug": "gpt-4o",
  "category": "llm",
  "locale": "en",
  "timestamp": "2026-04-13T12:00:00Z",
  "compare_pair": "gpt-4o-vs-claude-3-5-sonnet"
}
```

### Apps Script (Google Sheets)
```javascript
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet()
    .getSheetByName("interactions");
  const data = JSON.parse(e.postData.contents);
  sheet.appendRow([
    new Date(), data.event, data.tool_slug,
    data.category, data.locale, data.compare_pair || ""
  ]);
  return ContentService.createTextOutput("OK");
}
```

---

## 10. Visitor Counter

**Placement:** Footer, small right-aligned text
**Storage:** Upstash Redis free tier

```tsx
// Footer text: "Today: 834 | Total: 29,102"
// Session-deduplicated via sessionStorage
// API route: /api/visitor-count
```

---

## 11. Milestones & Git Strategy

### Milestone 1 — Scaffold
- Next.js 14 + Tailwind + next-intl
- `gh repo create taeshin11/ai-price-board --public`
- Harness files (`feature_list.json`, `claude-progress.txt`, `init.sh`)
- `research_history/` folder
- **Commit:** `feat: scaffold Next.js project with Tailwind and i18n`
- `git push origin main`

### Milestone 2 — Data Layer
- Google Sheets CSV fetcher (`lib/sheets.ts`)
- Fallback JSON (`data/ai-tools-fallback.json`) with 50 tools
- Provider metadata (`data/providers.json`)
- Type definitions (`types/tool.ts`)
- **Commit:** `feat: data layer — sheets CSV fetcher and 50-tool fallback`
- `git push origin main`

### Milestone 3 — Homepage
- CategoryTabs component
- PricingTable (sortable)
- ToolCard grid
- FreeTierBadge
- Filter bar (free tier toggle, sort)
- Adsterra placeholder divs
- **Commit:** `feat: homepage with pricing table, category tabs, filters`
- `git push origin main`

### Milestone 4 — Dynamic Pages
- `/tools/[slug]` — detail with calculator
- `/categories/[type]` — ranked category listings
- `/compare/[a]-vs-[b]` — side-by-side comparison
- CostCalculator component
- CompareTable component
- **Commit:** `feat: tool detail, category, and compare pages`
- `git push origin main`

### Milestone 5 — SEO Layer
- next-sitemap config
- JSON-LD: SoftwareApplication, Offer, ItemList, FAQPage
- hreflang tags
- Pre-generate top compare pairs
- **Commit:** `feat: SEO — sitemap, hreflang, schema.org`
- `git push origin main`

### Milestone 6 — i18n
- 8 locale translation files
- Locale switcher
- **Commit:** `feat: i18n — 8 locales`
- `git push origin main`

### Milestone 7 — Integrations
- Google Sheets webhook
- Visitor counter
- Vercel Analytics
- **Commit:** `feat: webhook, visitor counter, analytics`
- `git push origin main`

### Milestone 8 — Deploy
- `npx vercel --prod`
- Verify Sheets CSV URL in Vercel
- Smoke test all routes and calculator
- **Commit:** `chore: production deploy verified`
- `git push origin main`

---

## 12. File Structure

```
ai-price-board/
├── PRD.md
├── feature_list.json
├── claude-progress.txt
├── init.sh
├── research_history/
├── public/
│   ├── robots.txt
│   └── favicon.ico
├── data/
│   ├── ai-tools-fallback.json
│   ├── providers.json
│   └── categories.json
├── messages/
│   ├── en.json  ├── ko.json  ├── ja.json  ├── zh.json
│   ├── es.json  ├── fr.json  ├── de.json  └── pt.json
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── [locale]/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── tools/[slug]/page.tsx
│   │   ├── categories/[type]/page.tsx
│   │   └── compare/[a]-vs-[b]/page.tsx
│   └── api/
│       └── visitor-count/route.ts
├── components/
│   ├── layout/Header.tsx
│   ├── layout/Footer.tsx
│   ├── layout/LocaleSwitcher.tsx
│   ├── pricing/CategoryTabs.tsx
│   ├── pricing/PricingTable.tsx
│   ├── pricing/ToolCard.tsx
│   ├── pricing/CompareTable.tsx
│   ├── pricing/CostCalculator.tsx
│   ├── pricing/ContextWindowBar.tsx
│   ├── pricing/FreeTierBadge.tsx
│   ├── filters/FilterBar.tsx
│   ├── ads/SocialBar.tsx
│   ├── ads/NativeBanner.tsx
│   ├── ads/DisplayBanner.tsx
│   └── VisitorCounter.tsx
├── lib/
│   ├── sheets.ts
│   ├── webhook.ts
│   └── utils.ts
├── types/
│   └── tool.ts
├── next.config.js
├── next-sitemap.config.js
├── tailwind.config.js
└── package.json
```

---

## 13. Harness Spec

### `feature_list.json`
```json
{
  "project": "ai-price-board",
  "version": "1.0.0",
  "features": [
    { "id": "F01", "name": "Homepage pricing leaderboard", "status": "pending" },
    { "id": "F02", "name": "Tool detail page", "status": "pending" },
    { "id": "F03", "name": "Category pages", "status": "pending" },
    { "id": "F04", "name": "Compare page", "status": "pending" },
    { "id": "F05", "name": "Cost calculator", "status": "pending" },
    { "id": "F06", "name": "Filter and sort", "status": "pending" },
    { "id": "F07", "name": "Best for X badges", "status": "pending" },
    { "id": "F08", "name": "i18n 8 locales", "status": "pending" },
    { "id": "F09", "name": "Visitor counter", "status": "pending" },
    { "id": "F10", "name": "Google Sheets webhook", "status": "pending" },
    { "id": "F11", "name": "Adsterra ads", "status": "pending" },
    { "id": "F12", "name": "SEO sitemap hreflang schema", "status": "pending" },
    { "id": "F13", "name": "Research history logs", "status": "pending" }
  ]
}
```

### `claude-progress.txt`
```
# AIPriceBoard — Claude Build Progress

MILESTONE_1=pending
MILESTONE_2=pending
MILESTONE_3=pending
MILESTONE_4=pending
MILESTONE_5=pending
MILESTONE_6=pending
MILESTONE_7=pending
MILESTONE_8=pending
LAST_UPDATED=
DEPLOY_URL=
```

### `init.sh`
```bash
#!/usr/bin/env bash
set -euo pipefail

echo "=== AIPriceBoard Init ==="

npx create-next-app@latest . \
  --typescript --tailwind --eslint \
  --app --src-dir=false --import-alias="@/*" --no-git

npm install next-intl next-sitemap @vercel/analytics @upstash/redis

gh repo create taeshin11/ai-price-board \
  --public --source=. --remote=origin --push

mkdir -p research_history data messages \
  components/layout components/pricing \
  components/filters components/ads \
  lib types app/api/visitor-count

git add .
git commit -m "chore: initial scaffold"
git push origin main

echo "=== Init complete ==="
```

---

## 14. Environment Variables

```env
SHEETS_CSV_URL=https://docs.google.com/spreadsheets/d/[ID]/export?format=csv
NEXT_PUBLIC_SHEETS_WEBHOOK_URL=https://script.google.com/macros/s/[ID]/exec
NEXT_PUBLIC_SITE_URL=https://ai-price-board.vercel.app
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
```

---

## 15. Cost Calculator Spec

```typescript
// components/pricing/CostCalculator.tsx
// Inputs:
//   - Daily input tokens (slider: 0 → 10M)
//   - Daily output tokens (slider: 0 → 2M)
//   - Working days/month (default: 22)
// Output:
//   - Monthly cost in USD
//   - Formatted as "$X.XX/month" or "$X,XXX/month"
// Formula:
//   cost = ((inputTokens * inputPricePerM / 1_000_000) +
//           (outputTokens * outputPricePerM / 1_000_000)) * workingDays
// Real-time update: useEffect on slider change
// No API call — pure client-side math
```

**Programmatic SEO target:** 1,000+ indexable pages (tools × categories × compare pairs).
