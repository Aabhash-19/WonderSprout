"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { CloseIcon, MenuIcon, ArrowRightIcon } from "@/components/icons/WonderIcons";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { LinkButton } from "@/components/ui/Button";
import { trackEvent } from "@/lib/analytics/track";
import type { SiteSettings } from "@/types/content";

const NAV_ITEMS = [
  { href: "/about", label: "About" },
  { href: "/learning-approach", label: "Learning Approach" },
  { href: "/programmes", label: "Programmes" },
  { href: "/spaces", label: "Our Spaces" },
  { href: "/for-parents", label: "For Parents" },
  { href: "/updates", label: "Updates" },
];

export function SiteHeader({ settings }: { settings: SiteSettings }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isStudio = pathname?.startsWith("/studio");
  if (isStudio) return null;

  const enquiryHref = pathname === "/" ? "#enquire" : "/#enquire";

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--wonder-ink)]/10 bg-[var(--wonder-cream)]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[var(--container-max)] items-center justify-between gap-2 px-3 py-2.5 sm:gap-3 sm:px-5 lg:px-6 xl:gap-4 xl:px-8">
        <BrandLogo showRegisteredSymbol={settings.showRegisteredSymbol} />

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-0.5 lg:flex xl:gap-1">
          {NAV_ITEMS.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname?.startsWith(`${item.href}/`));
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap rounded-lg px-2 py-2 text-[0.84rem] font-semibold transition-colors xl:px-3 xl:text-[0.92rem] ${
                  active
                    ? "bg-[var(--wonder-plum-soft)] text-[var(--wonder-plum)]"
                    : "text-[var(--wonder-ink)]/85 hover:bg-[var(--wonder-oat)] hover:text-[var(--wonder-plum)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <div className="sm:hidden">
            <LinkButton
              href={enquiryHref}
              variant="primary"
              size="sm"
              className="min-h-[40px] px-3 py-1.5 text-xs"
              onClick={() =>
                trackEvent("arrange_visit_click", { ctaLocation: "mobile-header" })
              }
            >
              <span>Enquire</span>
            </LinkButton>
          </div>
          <div className="hidden sm:block">
            <LinkButton
              href={enquiryHref}
              variant="primary"
              size="sm"
              onClick={() =>
                trackEvent("arrange_visit_click", { ctaLocation: "header" })
              }
            >
              <span>{settings.primaryCtaLabel}</span>
              <ArrowRightIcon className="h-4 w-4" />
            </LinkButton>
          </div>

          {/* Mobile Menu Trigger + Accessible Drawer */}
          <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--wonder-ink)]/15 bg-white text-[var(--wonder-ink)] transition-colors hover:bg-[var(--wonder-oat)] lg:hidden cursor-pointer sm:h-11 sm:w-11"
                aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav-drawer"
              >
                <MenuIcon className="h-5 w-5" />
              </button>
            </Dialog.Trigger>

            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-50 bg-[var(--wonder-ink)]/45 backdrop-blur-xs lg:hidden" />
              <Dialog.Content
                id="mobile-nav-drawer"
                className="fixed inset-y-0 right-0 z-50 flex w-full max-w-xs flex-col justify-between bg-[var(--wonder-cream)] p-6 shadow-2xl focus:outline-none lg:hidden"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[var(--wonder-ink)]/10 pb-4">
                    <Dialog.Title className="font-[family-name:var(--font-fraunces)] text-lg font-bold text-[var(--wonder-plum)]">
                      Explore WonderSprout
                    </Dialog.Title>
                    <Dialog.Close asChild>
                      <button
                        type="button"
                        aria-label="Close navigation menu"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--wonder-ink)]/15 bg-white text-[var(--wonder-ink)] hover:bg-[var(--wonder-oat)] cursor-pointer"
                      >
                        <CloseIcon className="h-5 w-5" />
                      </button>
                    </Dialog.Close>
                  </div>

                  <Dialog.Description className="sr-only">
                    Primary site navigation links and admissions enquiry action.
                  </Dialog.Description>

                  <nav aria-label="Mobile navigation" className="mt-5 flex flex-col gap-1.5">
                    <Link
                      href="/"
                      onClick={() => setMobileOpen(false)}
                      aria-current={pathname === "/" ? "page" : undefined}
                      className={`flex min-h-[44px] items-center rounded-xl px-4 py-2.5 text-base font-semibold transition-colors ${
                        pathname === "/"
                          ? "bg-[var(--wonder-plum-soft)] text-[var(--wonder-plum)]"
                          : "text-[var(--wonder-ink)] hover:bg-[var(--wonder-oat)]"
                      }`}
                    >
                      Home
                    </Link>
                    {NAV_ITEMS.map((item) => {
                      const active =
                        pathname === item.href ||
                        pathname?.startsWith(`${item.href}/`);
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className={`flex min-h-[44px] items-center rounded-xl px-4 py-2.5 text-base font-semibold transition-colors ${
                            active
                              ? "bg-[var(--wonder-plum-soft)] text-[var(--wonder-plum)]"
                              : "text-[var(--wonder-ink)] hover:bg-[var(--wonder-oat)]"
                          }`}
                        >
                          {item.label}
                        </Link>
                      );
                    })}
                  </nav>
                </div>

                <div className="border-t border-[var(--wonder-ink)]/10 pt-5">
                  <LinkButton
                    href={enquiryHref}
                    variant="primary"
                    size="lg"
                    className="w-full"
                    onClick={() => {
                      trackEvent("arrange_visit_click", {
                        ctaLocation: "mobile-drawer",
                      });
                      setMobileOpen(false);
                    }}
                  >
                    <span>{settings.primaryCtaLabel}</span>
                    <ArrowRightIcon className="h-4 w-4" />
                  </LinkButton>
                  <p className="mt-3 text-center text-xs text-[var(--wonder-muted)]">
                    Ages {settings.ageRangeLabel} • {settings.locationCity},{" "}
                    {settings.locationState}
                  </p>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
