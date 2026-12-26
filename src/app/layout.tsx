import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { getSiteSettings } from "@/lib/content/repository";
import "./globals.css";

const fraunces = localFont({
  src: [
    {
      path: "../fonts/fraunces-latin-soft-normal.woff2",
      style: "normal",
    },
    {
      path: "../fonts/fraunces-latin-soft-italic.woff2",
      style: "italic",
    },
  ],
  variable: "--font-fraunces",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

const plusJakarta = localFont({
  src: [
    {
      path: "../fonts/plus-jakarta-sans-latin-wght-normal.woff2",
      style: "normal",
    },
    {
      path: "../fonts/plus-jakarta-sans-latin-wght-italic.woff2",
      style: "italic",
    },
  ],
  variable: "--font-jakarta",
  display: "swap",
  fallback: ["system-ui", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "WonderSprout — Learning Studio for Toddlers | Jamnagar",
    template: "%s | WonderSprout",
  },
  description:
    "A Finnish & Nordic inspired, Montessori-based learning studio for children aged 18 months to 6 years in Jamnagar, Gujarat.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "WonderSprout — Learning Studio for Toddlers",
    title: "WonderSprout — Learning Studio for Toddlers | Jamnagar",
    description:
      "Finnish & Nordic inspired, Montessori-based early learning for ages 18 months to 6 years in Jamnagar.",
    images: [
      {
        url: "/images/spaces/covered-porch-play.webp",
        width: 1600,
        height: 959,
        alt: "WonderSprout active-play porch learning environment",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WonderSprout — Learning Studio for Toddlers",
    description:
      "Finnish & Nordic inspired, Montessori-based early learning for ages 18 months to 6 years in Jamnagar.",
    images: ["/images/spaces/covered-porch-play.webp"],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSiteSettings();
  const analyticsDomain = process.env.ANALYTICS_DOMAIN;
  const gaMeasurementId =
    process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-FY27SPDTGW";

  return (
    <html
      lang="en-IN"
      className={`${fraunces.variable} ${plusJakarta.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-[var(--wonder-cream)] text-[var(--wonder-ink)]">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <SiteHeader settings={settings} />

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <SiteFooter settings={settings} />

        <GoogleAnalytics measurementId={gaMeasurementId} />

        {analyticsDomain && (
          <Script
            defer
            data-domain={analyticsDomain}
            src="https://plausible.io/js/script.js"
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}
