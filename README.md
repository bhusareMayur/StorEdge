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
| `/technology`  | TechnologyPage| Tabbed WMS dashboard preview                                     |
| `/locations`   | LocationsPage | Ahilyanagar & Wagholi facility cards                             |
| `/faq`         | FaqPage       | Categorized FAQ accordion + contact CTA                          |
| `/contact`     | ContactPage   | Contact panel + quote form (WhatsApp/email hand-off)             |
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
    └── pages/
        ├── HomePage.tsx
        ├── ServicesPage.tsx
        ├── ModelsPage.tsx
        ├── EstimatorPage.tsx
        ├── TechnologyPage.tsx
        ├── LocationsPage.tsx
        ├── FaqPage.tsx
        ├── ContactPage.tsx
        └── NotFoundPage.tsx
```

## Form Pre-fill Flow

The Home quick-quote box, Services "Enquire" buttons, Models "Request Custom Quote" buttons and the Estimator's "Request Exact Quote" button all navigate to `/contact` with pre-filled values passed through router state. The contact page reads this state safely and populates the form — the visitor still reviews and submits it themselves.

## Checklist: Replace Dummy Data

Open **`src/data/siteData.ts`** and update everything below the `// DUMMY DATA` marker:

- [ ] `HERO_STATS` — real capacity, accuracy, dispatch and client figures
- [ ] `SERVICES` — adjust titles/descriptions to your exact offerings
- [ ] `STORAGE_MODELS` — feature lists per model (prices intentionally show "Custom Quote")
- [ ] `ESTIMATOR.rates` — replace dummy INR per-sq.-ft. rates with real ranges
- [ ] `DUMMY_SKU_ROWS`, `DUMMY_MOVEMENTS`, `DUMMY_ALERTS` — sample WMS rows
- [ ] `TESTIMONIALS` — swap the placeholder testimonials for real ones
- [ ] `FAQS` — review answers under General / Storage & Safety / Pricing
- [ ] `BUSINESS_HOURS` — confirm opening hours
- [ ] `INDUSTRIES` — adjust the industry chip list

**Logo:** The logo is an inline SVG in `src/components/Logo.tsx`. To swap it, either edit the SVG paths there or replace the component's internals with an `<img src="..." />` tag (keep the `variant` prop for light/dark backgrounds).

**Contact details** (`CONTACT` at the top of `siteData.ts`) are real — do not treat them as dummy data.

## Optional: Form Handling (Formspree / Web3Forms)

Currently the contact form does not send data anywhere — it shows a confirmation and hands the enquiry to WhatsApp/email. To receive submissions by email:

1. Sign up at [Formspree](https://formspree.io) or [Web3Forms](https://web3forms.com) and copy your form ID / access key.
2. In `src/pages/ContactPage.tsx`, inside the `onSubmit` handler, POST the form data to your endpoint, e.g.:
   ```ts
   await fetch('https://formspree.io/f/YOUR_FORM_ID', {
     method: 'POST',
     headers: { 'Content-Type': 'application/json' },
     body: JSON.stringify(submitted),
   });
   ```
3. Keep the WhatsApp/email buttons as a fallback for instant enquiries.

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
