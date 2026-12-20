import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon, SproutAccentIcon } from "@/components/icons/WonderIcons";
import { LinkButton } from "@/components/ui/Button";
import { VisualisationImage } from "@/components/ui/VisualisationImage";
import { getSiteSettings, getUpdates } from "@/lib/content/repository";

export const metadata: Metadata = {
  title: "Studio Updates & Parent Resources",
  description:
    "Read the latest studio notes, learning philosophy guides and parent workshop announcements from WonderSprout in Jamnagar.",
  alternates: { canonical: "/updates" },
};

export default async function UpdatesPage() {
  const [settings, updates] = await Promise.all([
    getSiteSettings(),
    getUpdates(),
  ]);

  return (
    <div className="bg-[var(--wonder-cream)]">
      <section className="mx-auto max-w-[var(--container-max)] px-4 pt-10 pb-16 sm:px-6 lg:px-8 lg:pt-14">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-[var(--wonder-sage)] px-3.5 py-1 text-xs font-semibold text-[var(--wonder-forest)]">
            <SproutAccentIcon className="h-4 w-4" />
            <span>Latest at WonderSprout</span>
          </div>
          <h1 className="mt-4 text-4xl font-bold text-[var(--wonder-plum)] sm:text-5xl">
            Studio Notes, Philosophy &amp; Notices
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--wonder-ink)]/90 sm:text-lg">
            Updates on our learning approach, planned studio environment and family
            partnership sessions.
          </p>
        </div>

        <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {updates.map((post) => (
            <article
              key={post.id}
              className="flex flex-col overflow-hidden rounded-3xl border border-[var(--wonder-ink)]/10 bg-white shadow-[var(--shadow-card)] transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)]"
            >
              <div className="p-3 pb-0">
                <VisualisationImage
                  src={post.coverImage}
                  alt={post.coverAlt}
                  showBadge={false}
                  aspectClassName="aspect-[16/10] rounded-2xl"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="rounded-full bg-[var(--wonder-plum-soft)] px-3 py-1 font-bold text-[var(--wonder-plum)]">
                      {post.category}
                    </span>
                    <time dateTime={post.publishedAt} className="text-[var(--wonder-muted)]">
                      {new Date(post.publishedAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </time>
                  </div>

                  <h2 className="mt-3 text-xl font-bold text-[var(--wonder-plum)]">
                    <Link href={`/updates/${post.slug}`} className="hover:underline">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--wonder-muted)]">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-5 border-t border-[var(--wonder-ink)]/8 pt-4">
                  <Link
                    href={`/updates/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--wonder-forest)] hover:underline"
                  >
                    <span>Read full note</span>
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-3xl border border-[var(--wonder-ink)]/10 bg-white p-6 sm:flex sm:items-center sm:justify-between sm:p-8">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold text-[var(--wonder-plum)]">
              Want updates on studio launch dates and visits?
            </h2>
            <p className="mt-1 text-sm text-[var(--wonder-muted)]">
              Share your contact details through our admissions enquiry form so we can
              reach out directly.
            </p>
          </div>
          <div className="mt-4 sm:mt-0">
            <LinkButton href="/#enquire" variant="primary" size="md">
              <span>{settings.primaryCtaLabel}</span>
              <ArrowRightIcon className="h-4 w-4" />
            </LinkButton>
          </div>
        </div>
      </section>
    </div>
  );
}
