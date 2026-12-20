"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MapPinIcon, ClockIcon, ArrowRightIcon } from "@/components/icons/WonderIcons";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { LinkButton } from "@/components/ui/Button";
import { trackEvent } from "@/lib/analytics/track";
import type { SiteSettings } from "@/types/content";

export function SiteFooter({ settings }: { settings: SiteSettings }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/studio")) return null;

  return (
    <footer className="bg-[var(--wonder-forest)] text-white">
      <div className="mx-auto max-w-[var(--container-max)] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Brand & Positioning */}
          <div className="lg:col-span-5">
            <BrandLogo
              variant="light"
              showRegisteredSymbol={settings.showRegisteredSymbol}
            />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/90">
              {settings.tagline} A Finnish &amp; Nordic inspired, Montessori-based
              learning studio welcoming children aged {settings.ageRangeLabel}.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <LinkButton
                href="/#enquire"
                variant="sunshine"
                size="md"
                onClick={() =>
                  trackEvent("arrange_visit_click", { ctaLocation: "footer" })
                }
              >
                <span>{settings.primaryCtaLabel}</span>
                <ArrowRightIcon className="h-4 w-4" />
              </LinkButton>
            </div>
          </div>

          {/* Studio Links */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-2 lg:col-span-4">
            <div>
              <h2 className="font-[family-name:var(--font-jakarta)] text-xs font-bold uppercase tracking-wider text-[#B6F0A3]">
                Explore Studio
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/about" className="text-white/90 hover:text-white hover:underline">
                    About WonderSprout
                  </Link>
                </li>
                <li>
                  <Link
                    href="/learning-approach"
                    className="text-white/90 hover:text-white hover:underline"
                  >
                    Learning Approach
                  </Link>
                </li>
                <li>
                  <Link
                    href="/programmes"
                    className="text-white/90 hover:text-white hover:underline"
                  >
                    Programmes (18m–6y)
                  </Link>
                </li>
                <li>
                  <Link href="/spaces" className="text-white/90 hover:text-white hover:underline">
                    Our Spaces
                  </Link>
                </li>
                <li>
                  <Link
                    href="/for-parents"
                    className="text-white/90 hover:text-white hover:underline"
                  >
                    For Parents &amp; FAQs
                  </Link>
                </li>
                <li>
                  <Link href="/updates" className="text-white/90 hover:text-white hover:underline">
                    Updates
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-jakarta)] text-xs font-bold uppercase tracking-wider text-[#B6F0A3]">
                Age Programmes
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link
                    href="/programmes/toddlers"
                    className="text-white/90 hover:text-white hover:underline"
                  >
                    Toddlers (18m–2y)
                  </Link>
                </li>
                <li>
                  <Link
                    href="/programmes/play-group"
                    className="text-white/90 hover:text-white hover:underline"
                  >
                    Play Group (2–3y)
                  </Link>
                </li>
                <li>
                  <Link
                    href="/programmes/pre-nursery"
                    className="text-white/90 hover:text-white hover:underline"
                  >
                    Pre-Nursery (3–4y)
                  </Link>
                </li>
                <li>
                  <Link
                    href="/programmes/nursery"
                    className="text-white/90 hover:text-white hover:underline"
                  >
                    Nursery (4–5y)
                  </Link>
                </li>
                <li>
                  <Link
                    href="/programmes/kindergarten"
                    className="text-white/90 hover:text-white hover:underline"
                  >
                    Kindergarten (5–6y)
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Location & Visit */}
          <div className="lg:col-span-3">
            <h2 className="font-[family-name:var(--font-jakarta)] text-xs font-bold uppercase tracking-wider text-[#B6F0A3]">
              Visit WonderSprout
            </h2>
            <div className="mt-4 space-y-3 text-sm text-white/90">
              <div className="flex items-start gap-2.5">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--wonder-sunshine)]" />
                <div>
                  {settings.mapsUrl ? (
                    <a
                      href={settings.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent("directions_click", { ctaLocation: "footer" })
                      }
                      className="group block text-white/95 underline decoration-white/40 underline-offset-4 hover:text-white hover:decoration-white"
                    >
                      <span>{settings.addressDraft}</span>
                      <span className="sr-only"> (opens in Google Maps)</span>
                    </a>
                  ) : (
                    <p>{settings.addressDraft}</p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--wonder-sunshine)]" />
                <p className="text-xs leading-relaxed text-white/90">
                  {settings.businessHoursNote}
                </p>
              </div>

              {/* Verified contact channels */}
              <div className="space-y-1.5 pt-1">
                {settings.phone && (
                  <p>
                    <a
                      href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                      onClick={() => trackEvent("click_call", { ctaLocation: "footer" })}
                      className="font-semibold text-white underline-offset-4 hover:underline"
                    >
                      Call: {settings.phone}
                    </a>
                  </p>
                )}
                {settings.whatsappNumber && (
                  <p>
                    <a
                      href={`https://wa.me/${settings.whatsappNumber.replace(/[^\d]/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent("click_whatsapp", { ctaLocation: "footer" })}
                      className="font-semibold text-white underline-offset-4 hover:underline"
                    >
                      WhatsApp Studio
                    </a>
                  </p>
                )}
                {settings.email && (
                  <p>
                    <a
                      href={`mailto:${settings.email}`}
                      className="font-semibold text-white underline-offset-4 hover:underline"
                    >
                      {settings.email}
                    </a>
                  </p>
                )}
                {!settings.phone && !settings.whatsappNumber && !settings.email && (
                  <p className="rounded-xl border border-white/20 bg-[var(--wonder-forest-dark)]/60 px-3 py-2.5 text-xs text-white/95">
                    Want to plan a visit or ask a question?{" "}
                    <Link href="/#enquire" className="font-semibold text-[#FFF1B8] underline hover:text-white">
                      Enquire Now
                    </Link>
                  </p>
                )}
              </div>

              {settings.socialLinks.length > 0 && (
                <div className="flex flex-wrap gap-3 pt-1">
                  {settings.socialLinks.map((social) => (
                    <a
                      key={social.url}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-white/90 underline underline-offset-4 hover:text-white"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-6 text-xs text-white/80 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {settings.copyrightOwner}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy" className="hover:text-white hover:underline">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white hover:underline">
              Terms of Use
            </Link>
            <Link href="/accessibility" className="hover:text-white hover:underline">
              Accessibility
            </Link>
            <Link href="/#enquire" className="hover:text-white hover:underline">
              Enquire Now
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
