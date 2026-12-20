import type { Metadata } from "next";
import { ArrowRightIcon, CheckIcon } from "@/components/icons/WonderIcons";
import { LinkButton } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Enquiry Received — Thank You",
  description: "Confirmation page for your WonderSprout admissions or visit enquiry.",
  robots: { index: false, follow: false },
};

export default async function ThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string; programme?: string }>;
}) {
  const params = await searchParams;
  const reference = params.ref ? params.ref.slice(0, 32) : null;
  const programme = params.programme ? params.programme.slice(0, 60) : null;

  return (
    <section className="bg-[var(--wonder-cream)] py-16 sm:py-24">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[var(--wonder-leaf)]/35 bg-white p-8 shadow-[var(--shadow-soft)] sm:p-10">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--wonder-leaf-soft)] text-[var(--wonder-forest)]">
            <CheckIcon className="h-7 w-7" />
          </div>

          <h1 className="mt-5 text-3xl font-bold text-[var(--wonder-plum)] sm:text-4xl">
            Thank You for Reaching Out to WonderSprout
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[var(--wonder-ink)]/90">
            Your enquiry has been recorded safely. A team member will review your
            details{programme ? ` regarding ${programme}` : ""} and get in touch using
            the contact details you shared.
          </p>

          {reference && (
            <p className="mt-4 inline-block rounded-xl bg-[var(--wonder-sunshine-soft)] px-4 py-2 text-sm font-semibold text-[var(--wonder-plum)]">
              Reference Number: {reference}
            </p>
          )}

          <p className="mt-4 text-xs leading-relaxed text-[var(--wonder-muted)]">
            Please note: this confirmation records receipt of your admissions
            enquiry only and is not a confirmed session booking.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <LinkButton href="/programmes" variant="primary" size="md">
              <span>Explore Programmes</span>
              <ArrowRightIcon className="h-4 w-4" />
            </LinkButton>
            <LinkButton href="/spaces" variant="outline" size="md">
              <span>View Planned Spaces</span>
            </LinkButton>
          </div>
        </div>
      </div>
    </section>
  );
}
