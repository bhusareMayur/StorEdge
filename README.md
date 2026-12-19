# StorEdge Solutions — Website

A responsive, multi-page marketing website for **StorEdge Solutions**, a warehousing & logistics company in Maharashtra, India.

## Project Overview & Stack

- **Framework:** React 18 + Vite + TypeScript
- **Routing:** react-router-dom (SPA with client-side routes)
- **Styling:** Tailwind CSS (custom navy/orange brand theme)
- **Icons:** lucide-react only
- **Backend:** None — fully static, no API keys required

## Routes

| Path           | Page          | Contents                                                        |
| -------------- | ------------- | --------------------------------------------------------------- |
| `/`            | HomePage      | Hero + quick quote, pillars, KPI stats, preview cards, testimonials |
| `/services`    | ServicesPage  | 6 services grid + safety & infrastructure                        |
| `/models`      | ModelsPage    | 3 storage tiers + comparison matrix + how it works               |
| `/estimator`   | EstimatorPage | Interactive space & cost calculator                              |
| `/locations`   | LocationsPage | 5 warehouse location cards (editable in `siteData.ts`)           |
| `/team`        | TeamPage      | Leadership & operations team member cards                        |
| `/faq`         | FaqPage       | Categorized FAQ accordion + contact CTA                          |
| `/contact`     | ContactPage   | Contact panel + quote form (Web3Forms + WhatsApp/email fallback) |
| `*`            | NotFoundPage  | Branded 404 page                                                 |

## Prerequisites

- **Node.js 18+** (check with `node -v`)
- npm (bundled with Node.js)

## Local Startup

```bash
npm install     # install dependencies
npm run dev     # start dev server (http://localhost:5173)
npm run build   # production build into dist/
npm run preview # preview the production build locally
```

## Folder Structure

```
├── index.html                  # SEO meta tags, Google Fonts
├── vercel.json                 # SPA rewrite for Vercel
├── public/
│   ├── _redirects              # SPA redirect rule for Netlify
│   └── favicon.svg             # Browser tab icon
└── src/
    ├── main.tsx                # Entry point (BrowserRouter)
    ├── App.tsx                 # Route definitions
    ├── index.css               # Tailwind layers + base styles
    ├── types.ts                # Shared form pre-fill types
    ├── data/
    │   └── siteData.ts         # Real contact details + ALL dummy/editable data
    ├── hooks/
    │   └── usePageTitle.ts     # Per-route document.title
    ├── components/
    │   ├── EnquiryFallbackActions.tsx # Shared WhatsApp & mailto fallback buttons
    │   ├── Logo.tsx            # Inline SVG logo (light/dark variants)
    │   ├── Navbar.tsx          # Sticky nav + mobile drawer (NavLink)
    │   ├── Layout.tsx          # Shared layout (navbar, outlet, footer)
    │   ├── ScrollToTop.tsx     # Scroll to top on route change
    │   ├── PageHeader.tsx      # Page title + breadcrumb banner
    │   ├── Hero.tsx            # Home hero + quick quote form
    │   ├── Pillars.tsx         # Core pillars strip + impact stats
    │   ├── HowItWorks.tsx      # 4-step onboarding flow
    │   ├── SectionHeading.tsx  # Reusable section heading
    │   └── Footer.tsx          # Footer + floating call/WhatsApp buttons
    ├── utils/
    │   └── web3forms.ts        # Web3Forms submission + fallback link builder
    └── pages/
        ├── HomePage.tsx
        ├── ServicesPage.tsx
        ├── ModelsPage.tsx
        ├── EstimatorPage.tsx
        ├── LocationsPage.tsx
        ├── TeamPage.tsx
        ├── FaqPage.tsx
        ├── ContactPage.tsx
        └── NotFoundPage.tsx
```

## Form Pre-fill Flow

The Home quick-quote box, Services "Enquire" buttons, Models "Request Custom Quote" buttons and the Estimator's "Request Exact Quote" button all navigate to `/contact` with pre-filled values passed through router state. The contact page reads this state safely and populates the form — the visitor still reviews and submits it themselves.

## Checklist: Replace Dummy Data

Open **`src/data/siteData.ts`** and update everything below the `// DUMMY DATA` marker:

- [ ] `TEAM_MEMBERS` — replace dummy avatar photos and placeholder `post` titles
- [ ] `WAREHOUSE_LOCATIONS` — fill in the `midcOrVillage` placeholders and confirm working days
- [ ] `HERO_STATS` — real capacity, accuracy, dispatch and client figures
- [ ] `SERVICES` — adjust titles/descriptions to your exact offerings
- [ ] `STORAGE_MODELS` — feature lists per model (prices intentionally show "Custom Quote")
- [ ] `ESTIMATOR.rates` — replace dummy INR per-sq.-ft. rates with real ranges
- [ ] `TESTIMONIALS` — swap the placeholder testimonials for real ones
- [ ] `FAQS` — review answers under General / Storage & Safety / Pricing
- [ ] `BUSINESS_HOURS` — confirm opening hours
- [ ] `INDUSTRIES` — adjust the industry chip list

**Logo:** The logo is an inline SVG in `src/components/Logo.tsx`. To swap it, either edit the SVG paths there or replace the component's internals with an `<img src="..." />` tag (keep the `variant` prop for light/dark backgrounds).

**Contact details** (`CONTACT` at the top of `siteData.ts`) are real — do not treat them as dummy data.

## Form Handling (Web3Forms Email Delivery)

Both the **Home Quick Quote** form (`src/components/Hero.tsx`) and the **`/contact` Quote** form (`src/pages/ContactPage.tsx`) submit directly via [Web3Forms](https://web3forms.com) (`https://api.web3forms.com/submit`) with WhatsApp and `mailto:` fallback buttons if the access key is missing or a network error occurs.

### Setup Steps

1. Visit [Web3Forms](https://web3forms.com) and create an access key linked to **`abhijit.chintamani@storedge.org.in`**.
2. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
3. Set your access key in `.env`:
   ```env
   VITE_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key_here
   ```
4. For production deployments (Netlify / Vercel), add `VITE_WEB3FORMS_ACCESS_KEY` to your hosting provider's Environment Variables and rebuild.

## Deployment

This is a single-page application: all routes render client-side, so the host must serve `index.html` for unknown paths or refreshing a nested route (e.g. `/services`) would return a 404. Config files for Netlify and Vercel are already included (`public/_redirects` and `vercel.json`).

### Netlify

1. Push the repo to GitHub/GitLab.
2. In Netlify: **Add new site → Import an existing project**, pick the repo.
3. Build command: `npm run build` · Publish directory: `dist`.
4. Deploy — SPA fallback is read from `public/_redirects` automatically.

### Vercel

1. Push the repo to GitHub/GitLab.
2. In Vercel: **Add New → Project**, import the repo.
3. Framework preset: **Vite** (build `npm run build`, output `dist` — auto-detected). SPA rewrites come from `vercel.json`.
4. Deploy.

> **Custom Domain / SEO Note:** Once `storedge.org.in` is connected, replace `https://storedge.vercel.app` with `https://storedge.org.in` in `src/data/seoData.ts` (`SITE_URL`), `index.html`, `public/robots.txt`, and `public/sitemap.xml`.

### GitHub Pages

GitHub Pages cannot rewrite arbitrary paths to `index.html`, so direct navigation to `/services` would 404. Use a **HashRouter** instead of `BrowserRouter` for this host:

1. In `src/main.tsx`, swap the import: `import { HashRouter } from 'react-router-dom'` and use `<HashRouter>` instead of `<BrowserRouter>`.
2. Install the deploy helper:
   ```bash
   npm install -D gh-pages
   ```
3. Add to `package.json` (replace `YOUR_USER`/`REPO`):
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   },
   "homepage": "https://YOUR_USER.github.io/REPO"
   ```
4. Also set `base: '/REPO/'` in `vite.config.ts`.
5. Run `npm run deploy` — routes become `/#/services`, `/#/contact`, etc.
