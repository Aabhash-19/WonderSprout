# WonderSprout — Learning Studio for Toddlers

A production-ready, accessible, content-managed admissions and parent information website for **WonderSprout — Learning Studio for Toddlers** (Jamnagar, Gujarat, India; ages 18 months to 6 years), built from `WonderSprout_Antigravity_Master_Build_Specification.pdf`, supplied WonderSprout flyers, and the studio architectural 3D interior design package.

---

## 1. Architecture & Technology Stack

- **Web Framework:** Next.js `16.5.3` (App Router, React `19.3.1`, TypeScript `6.0.3`, Server Components by default)
- **Styling & Design System:** Tailwind CSS `4.3.5` + CSS design tokens (`src/styles/tokens.css`, `src/app/globals.css`) implementing WonderSprout's palette (`Wonder Plum #64105D`, `Forest Green #176A38`, `Sprout Green #43A82B`, `Sunshine Yellow #F4B92E`, `Warm Cream #FFF9EC`, `Wonder Ink #29232B`, `Wonder Muted #5D555E`) and self-hosted variable fonts (`Fraunces` soft editorial + `Plus Jakarta Sans`).
- **UI Accessibility Primitives:** Radix UI (`@radix-ui/react-dialog`, `@radix-ui/react-accordion`) customized to WonderSprout's visual system.
- **CMS:** Sanity (`sanity` + `next-sanity` + `@sanity/vision`) with embedded Studio at `/studio`, 12 document schemas (`sanity/schemas/`), singleton Desk Structure (`sanity/deskStructure.ts`), webhook revalidation (`/api/revalidate`), and verified source-backed fallback data (`src/lib/content/seed.ts`) when Sanity environment variables are not yet configured.
- **Database & Lead Capture:** Supabase PostgreSQL (`supabase/migrations/001_create_enquiries.sql`) with Row Level Security enabled and browser roles (`anon`, `authenticated`) revoked so only the server-side Route Handler (`POST /api/enquiries`) writes leads via `SUPABASE_SERVICE_ROLE_KEY`.
- **Validation & Security:** Shared Zod schema (`src/lib/validation/enquiry.ts`), E.164 phone normalisation (`src/lib/validation/phone.ts`), Cloudflare Turnstile server verification, sliding-window rate limiting + duplicate-submission protection (`src/lib/security/rate-limit.ts` supporting Upstash Redis or in-memory fallback), honeypot field, payload size limit (16 KB), and strict HTTP security headers/CSP (`next.config.ts`).
- **Transactional Email:** Resend (`src/lib/email/send-enquiry-emails.ts`) sending HTML-escaped staff notifications and optional parent acknowledgements while preserving database records if email delivery fails.
- **Monitoring & Privacy-Aware Analytics:** Sentry (`scrubSentryEvent` stripping parent PII/cookies/IP headers) + cookieless aggregate Plausible analytics hooks (`src/lib/analytics/track.ts`).
- **Testing & CI:** Vitest (`vitest`) + React Testing Library + Playwright (`@playwright/test`) + `@axe-core/playwright` + GitHub Actions CI (`.github/workflows/ci.yml`).

---

## 2. Implemented Routes & Features

### Public Routes
- `/` — Editorial Homepage (Hero, Trust Strip with clickable Jamnagar Google Maps address, The WonderSprout Way, Six Learning Pillars, Five Age Programmes, A Look Inside Our Spaces, Why Parents Choose WonderSprout, Parent Partnership, Latest Studio Notes / Verified Testimonials slot, and Admissions Enquiry section `#enquire`) + `Preschool` JSON-LD structured data.
- `/about` — Leadership Team (**Ruma Mazumdar** — Founder & Academic Director, **Prashant Nerkar** — Founder & Business Head, and *Our Shared Vision*), studio vision, four mission themes, Traditional vs. Montessori-based comparison table, studio values, and clickable Google Maps location card.
- `/learning-approach` — Finnish & Nordic inspired, Montessori-based positioning, anchored details for all six pillars (`#explore`, `#move`, `#create`, `#think`, `#connect`, `#include`), Language & Numeracy curriculum strands, and plain-language explanation of the 360-degree observation practice.
- `/programmes` — Overview of all five age-band programmes + interactive CMS-driven **Play Time Sessions** selector (`7:30 AM – 8:00 PM IST`).
- `/programmes/toddlers` (18m–2y), `/programmes/play-group` (2–3y), `/programmes/pre-nursery` (3–4y), `/programmes/nursery` (4–5y), `/programmes/kindergarten` (5–6y) — Dedicated pages with breadcrumbs, age fit, typical experiences, capacities supported, space link, FAQs, and pre-filled enquiry CTAs routing to `/#enquire`.
- `/spaces` — Filterable showcase of all 8 studio zones (Front Elevation, Arrival & Cubby Zone, Covered Porch, Activity Room Views 1 & 2, Sensory Exploration Room, Pretend Play, and Back Yard) with an accessible Radix Dialog lightbox (Escape-to-close, focus return, keyboard prev/next).
- `/for-parents` — Home-school synergy overview, weekend parent workshops (every 2nd & 4th Saturday), active event cards, settling-in contact CTA, and 10-question accessible FAQ accordion.
- `/updates` & `/updates/[slug]` — Studio notes and learning philosophy articles.
- `/privacy`, `/terms`, `/accessibility`, `/thank-you`, `/sitemap.xml`, `/robots.txt`, custom `not-found.tsx` and `error.tsx`.

### Visual Assets Directory
- `source-assets/` — Preserved original specification PDF, marketing flyers, and raw architectural render sheets with `source-assets/ASSET_MAP.md`.
- `public/images/spaces/` — Cropped, web-optimised `.webp` and `.avif` derivatives (plus `-sm.webp` and `-mobile.webp`/`-mobile.avif` focal crops) for all 8 architectural visualisations.
- `public/images/team/` — Extracted portraits for founders Ruma Mazumdar and Prashant Nerkar.

---

## 3. Local Development Setup

### Prerequisites
- Node.js `>= 22` (verified on Node `26.5.0`) and `npm`

### Installation & Running Locally
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and configure required values (see Section 4 below). For local UI and form verification without external Turnstile or Supabase accounts, set:
   ```env
   TURNSTILE_DEV_BYPASS=true
   ENQUIRY_STORAGE_MODE=local
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000).

*(Note: In restricted sandboxes that disallow Turbopack loopback worker sockets, run `npx next build --webpack` instead of `npm run build`.)*

---

## 4. Environment Variables

All environment variables are documented in [`.env.example`](.env.example):

| Variable | Exposure | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public | Canonical base URL for metadata, sitemap, and robots |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Public | Sanity project ID (falls back to verified seed when blank) |
| `NEXT_PUBLIC_SANITY_DATASET` | Public | Sanity dataset name (e.g., `production`) |
| `NEXT_PUBLIC_SANITY_API_VERSION` | Public | Pinned Sanity API version (`2025-12-01`) |
| `SANITY_API_READ_TOKEN` | Server-only | Optional read token for draft preview |
| `SANITY_REVALIDATE_SECRET` | Server-only | Validates `POST /api/revalidate` (`x-sanity-secret` header) |
| `SANITY_API_WRITE_TOKEN` | CLI-only | Used once by `npm run seed:sanity` to populate Sanity |
| `SUPABASE_URL` | Server-only | Supabase project API URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only | Server-side lead insert key (never expose to browser) |
| `ENQUIRY_STORAGE_MODE` | Dev-only | Optional `local` setting for local JSON persistence when Supabase is unconfigured (ignored on deployed production) |
| `RESEND_API_KEY` | Server-only | Resend API credential |
| `ENQUIRY_FROM_EMAIL` | Server-only | Verified sender address (`Name <email@domain>`) |
| `ENQUIRY_NOTIFY_EMAIL` | Server-only | Staff inbox receiving enquiry notifications |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Public | Cloudflare Turnstile site key |
| `TURNSTILE_SECRET_KEY` | Server-only | Server-side Turnstile verification secret |
| `TURNSTILE_DEV_BYPASS` | Dev-only | Optional `true` for local/CI testing without Turnstile keys (disabled on deployed production) |
| `UPSTASH_REDIS_REST_URL` | Server-only | Optional distributed rate-limiter REST URL |
| `UPSTASH_REDIS_REST_TOKEN` | Server-only | Optional distributed rate-limiter REST token |
| `SENTRY_DSN` / `NEXT_PUBLIC_SENTRY_DSN` | Server / Public | Optional Sentry error monitoring DSN (PII scrubbed) |
| `ANALYTICS_DOMAIN` | Public | Optional cookieless Plausible domain |

---

## 5. CMS, Database & Deployment Guides

- **Sanity CMS Operator Guide:** See [`docs/CMS_OPERATOR_GUIDE.md`](docs/CMS_OPERATOR_GUIDE.md) for non-developer instructions on editing sessions, replacing visualisations with real photos, managing parent events, publishing/unpublishing testimonials, and updating contact details.
- **Database Migration:** Apply [`supabase/migrations/001_create_enquiries.sql`](supabase/migrations/001_create_enquiries.sql) in Supabase before routing live enquiries.
- **Deployment & Rollback:** See [`docs/DEPLOYMENT_AND_ROLLBACK.md`](docs/DEPLOYMENT_AND_ROLLBACK.md) for full staging/production setup, Resend domain verification, monitoring, and instant rollback procedures.

---

## 6. Testing & Quality Checks

```bash
npm run lint         # ESLint check
npm run typecheck    # TypeScript strict typecheck
npm run test:unit    # Vitest unit & API integration tests
npm run build        # Production Next.js build (or `npx next build --webpack`)
npm run test:e2e     # Playwright multi-route, responsive (320-1440px), form & WCAG 2.2 AA axe-core tests
```

---

## 7. Remaining Owner Confirmation Gates (Before Production Launch)

Per Section 23 of the Master Build Specification, no unverified facts have been invented. Confirm and enter the following in Sanity Studio (`siteSettings` and content collections) or environment config prior to live launch:

1. **Final public address & Google Maps pin** in Jamnagar (currently marked as draft brochure wording).
2. **Verified phone number, WhatsApp Business number, and studio email** (currently omitted from public UI until confirmed; enquiries go via the form).
3. **Website domain & verified social media handles** (`NEXT_PUBLIC_SITE_URL`, `siteSettings.socialLinks`).
4. **Current admissions status & which age-band programmes are open** at launch.
5. **Confirmed operating days, programme eligibility, and seat availability** for each of the five brochure session windows.
6. **Confirmed 2nd & 4th Saturday parent workshop dates, times, format, and registration status**.
7. **Fee schedule, admission criteria, settling-in, pickup, safety, and illness policies** for the FAQ and programme pages.
8. **Educator / founder names, qualifications, photos, and approved biographies** (if publishing a team section).
9. **Signed parent permissions** before publishing any parent testimonials or real child/studio photography.
10. **Final master vector logo file, font licensing review, and legal clearance for `®` trademark usage**.
11. **India-qualified privacy legal review** of [`/privacy`](src/app/privacy/page.tsx) and enquiry retention practices against the DPDP Act, 2023 and DPDP Rules, 2025.
12. **Provision production credentials** for Sanity, Supabase, Resend (verified SPF/DKIM/DMARC domain), Cloudflare Turnstile, Upstash Redis (optional), Sentry, and Plausible.
