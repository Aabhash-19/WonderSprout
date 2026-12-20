import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRightIcon } from "@/components/icons/WonderIcons";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { LinkButton } from "@/components/ui/Button";
import { VisualisationImage } from "@/components/ui/VisualisationImage";
import {
  getSiteSettings,
  getUpdateBySlug,
  getUpdates,
} from "@/lib/content/repository";

export async function generateStaticParams() {
  const updates = await getUpdates();
  return updates.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getUpdateBySlug(slug);
  if (!post) return { title: "Update Not Found" };

  return {
    title: post.seo.title,
    description: post.seo.description,
    alternates: { canonical: `/updates/${post.slug}` },
  };
}

export default async function UpdateDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [post, settings] = await Promise.all([
    getUpdateBySlug(slug),
    getSiteSettings(),
  ]);

  if (!post) {
    notFound();
  }

  return (
    <article className="bg-[var(--wonder-cream)] py-10 sm:py-14">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Updates", href: "/updates" },
            { label: post.title },
          ]}
        />

        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="rounded-full bg-[var(--wonder-plum-soft)] px-3 py-1 font-bold text-[var(--wonder-plum)]">
            {post.category}
          </span>
          <time dateTime={post.publishedAt} className="font-medium text-[var(--wonder-muted)]">
            {new Date(post.publishedAt).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </time>
        </div>

        <h1 className="mt-4 text-3xl font-bold text-[var(--wonder-plum)] sm:text-4xl">
          {post.title}
        </h1>

        <div className="mt-6 rounded-3xl border border-[var(--wonder-ink)]/10 bg-white p-3 shadow-[var(--shadow-card)]">
          <VisualisationImage
            src={post.coverImage}
            alt={post.coverAlt}
            showBadge={false}
            aspectClassName="aspect-[16/10] rounded-2xl"
            priority
          />
        </div>

        <div className="mt-8 space-y-5 text-base leading-relaxed text-[var(--wonder-ink)]/90 sm:text-lg">
          {post.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-10 rounded-3xl border border-[var(--wonder-ink)]/10 bg-white p-6 sm:flex sm:items-center sm:justify-between sm:p-7">
          <div>
            <h2 className="text-xl font-bold text-[var(--wonder-plum)]">
              Explore WonderSprout with Your Family
            </h2>
            <p className="mt-1 text-sm text-[var(--wonder-muted)]">
              Ask about our five age-band programmes or arrange a visit.
            </p>
          </div>
          <div className="mt-4 sm:mt-0">
            <LinkButton href="/#enquire" variant="primary" size="md">
              <span>{settings.primaryCtaLabel}</span>
              <ArrowRightIcon className="h-4 w-4" />
            </LinkButton>
          </div>
        </div>
      </div>
    </article>
  );
}
