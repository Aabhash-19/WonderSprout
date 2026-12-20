"use client";

import { Button, LinkButton } from "@/components/ui/Button";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="bg-[var(--wonder-cream)] py-20 sm:py-28">
      <div className="mx-auto max-w-xl px-4 text-center sm:px-6">
        <p className="text-xs font-bold uppercase tracking-widest text-[var(--wonder-forest)]">
          Something Went Wrong
        </p>
        <h1 className="mt-3 text-3xl font-bold text-[var(--wonder-plum)]">
          We Hit a Small Hiccup
        </h1>
        <p className="mt-4 text-base text-[var(--wonder-muted)]">
          Please try refreshing this view or return to the WonderSprout home page.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button type="button" onClick={reset} variant="primary" size="md">
            Try Again
          </Button>
          <LinkButton href="/" variant="outline" size="md">
            Return Home
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
