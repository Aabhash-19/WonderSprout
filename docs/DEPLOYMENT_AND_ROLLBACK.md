# WonderSprout Deployment, Monitoring & Rollback Guide

## 1. Environments

| Environment | Branch / Target | Purpose | Required Controls |
| --- | --- | --- | --- |
| **Local** | Local workstation | Development & verification | `.env.local` ignored by Git; synthetic test data only |
| **Preview / Staging** | Pull Requests on Vercel | Owner content & UX sign-off | Staging Supabase DB, test Turnstile keys, non-production `ENQUIRY_NOTIFY_EMAIL` |
| **Production** | `main` branch on Vercel | Live parent site | Verified domain (`NEXT_PUBLIC_SITE_URL`), live Sanity dataset, production Supabase DB, verified Resend sender domain |

## 2. Database Setup (Supabase PostgreSQL)

1. Create a Supabase project in the target region.
2. Run `supabase/migrations/001_create_enquiries.sql` in the Supabase SQL Editor (or via Supabase CLI `supabase db push`).
3. Confirm Row Level Security is active (`alter table public.enquiries enable row level security`) and no `anon` / `authenticated` policies or table grants exist.
4. Copy `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` into Vercel Project Environment Variables (Server-only — never prefix with `NEXT_PUBLIC_`).
5. Enable automated daily backups in Supabase and test restoring a staging snapshot prior to launch.

## 3. Transactional Email Setup (Resend)

1. Add your sending domain in Resend and verify DNS records (**SPF**, **DKIM**, and **DMARC**).
2. Configure `RESEND_API_KEY`, `ENQUIRY_FROM_EMAIL`, and `ENQUIRY_NOTIFY_EMAIL` in Vercel.
3. Submit a test enquiry in staging and verify both staff notification delivery and optional parent acknowledgement.

## 4. Bot Protection & Rate Limiting

1. Create a Cloudflare Turnstile widget for your staging and production domains.
2. Configure `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY`. Ensure `TURNSTILE_DEV_BYPASS` is unset in production.
3. (Recommended for multi-instance production) Provision Upstash Redis and set `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` for distributed rate limiting across Vercel serverless instances.

## 5. Sanity CMS Provisioning & Webhook

1. Create a Sanity project and `production` dataset.
2. Set `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `NEXT_PUBLIC_SANITY_API_VERSION`, and optional `SANITY_API_READ_TOKEN`.
3. Add your Vercel preview/production URLs and `http://localhost:3000` under Sanity API **CORS Origins**.
4. Run `npm run seed:sanity` once with `SANITY_API_WRITE_TOKEN` to populate the verified initial content and facility visualisations.
5. Configure a Sanity Webhook pointing to `https://<your-domain>/api/revalidate` (`POST`) with header `x-sanity-secret: <SANITY_REVALIDATE_SECRET>` so published edits refresh immediately.

## 6. Monitoring & Error Scrubbing

- Set `SENTRY_DSN` and `NEXT_PUBLIC_SENTRY_DSN` to enable error reporting. All personal fields (`parentName`, `phone`, `email`, `message`, cookies, IP headers) are scrubbed before dispatch via `src/lib/monitoring/sentry.ts`.
- Optionally set `ANALYTICS_DOMAIN` for cookieless Plausible aggregate event tracking.

## 7. Deployment & Rollback Procedure

### Deploying to Vercel
1. Connect the GitHub repository to Vercel.
2. Add all required environment variables from `.env.example` for Preview and Production environments.
3. Verify GitHub Actions CI (`.github/workflows/ci.yml`) passes (`lint`, `typecheck`, `test:unit`, `build`, `test:e2e`).
4. Promote the verified commit to `main` and run smoke tests on `/`, `/programmes/toddlers`, `/spaces`, `/for-parents`, `/contact`, `/sitemap.xml`, and `POST /api/enquiries`.

### Instant Rollback
1. **Code rollback:** In the Vercel Dashboard → **Deployments**, locate the previous healthy Production deployment, open the `...` menu, and choose **Instant Rollback**.
2. **Content rollback:** In Sanity Studio (`/studio`), open the affected document's **History** inspector and restore the prior revision, then publish.
3. **Database recovery:** Use Supabase Point-in-Time / daily backup restore into a staging instance before promoting if schema rollback is ever required.
