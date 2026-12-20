import { ArrowRightIcon } from "@/components/icons/WonderIcons";
import { LinkButton } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="bg-[var(--wonder-cream)] py-20 sm:py-28">
      <div className="mx-auto max-w-xl px-4 text-center sm:px-6">
        <p className="text-xs font-bold uppercase tracking-widest text-[var(--wonder-forest)]">
          404 • Page Not Found
        </p>
        <h1 className="mt-3 text-4xl font-bold text-[var(--wonder-plum)]">
          We Couldn&apos;t Find That Page
        </h1>
        <p className="mt-4 text-base text-[var(--wonder-muted)]">
          The page you looked for may have moved. Explore our age programmes,
          planned spaces, or connect with our team below.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <LinkButton href="/" variant="primary" size="md">
            <span>Return Home</span>
            <ArrowRightIcon className="h-4 w-4" />
          </LinkButton>
          <LinkButton href="/programmes" variant="outline" size="md">
            <span>Explore Programmes</span>
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
