import type { Metadata } from "next";
import Link from "next/link";
import { isSanityConfigured } from "@/lib/sanity/env";
import { StudioClientShell } from "./StudioClientShell";

export const metadata: Metadata = {
  title: "WonderSprout CMS Studio",
  robots: { index: false, follow: false },
};

export default function StudioPage() {
  if (!isSanityConfigured()) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-20 sm:px-6">
        <div className="rounded-3xl border border-[var(--wonder-ink)]/12 bg-white p-8 shadow-[var(--shadow-soft)]">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--wonder-forest)]">
            Sanity Studio Setup Required
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[var(--wonder-plum)]">
            Connect Your Sanity Project
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[var(--wonder-ink)]/90">
            The public WonderSprout website is currently running seamlessly from
            its source-verified content seed. To unlock live editorial editing in
            Sanity Studio:
          </p>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-[var(--wonder-ink)]/90">
            <li>
              Create a project at <code>sanity.io/manage</code> and add{" "}
              <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> &amp;{" "}
              <code>NEXT_PUBLIC_SANITY_DATASET</code> to <code>.env.local</code>.
            </li>
            <li>
              Add <code>http://localhost:3000</code> and your Vercel URL to Sanity
              CORS origins.
            </li>
            <li>
              Run <code>npm run seed:sanity</code> with a write token to populate
              all 12 document schemas and facility visualisations.
            </li>
          </ol>
          <div className="mt-6">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center rounded-xl bg-[var(--wonder-plum)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--wonder-plum-dark)]"
            >
              Back to Public Website
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return <StudioClientShell />;
}
