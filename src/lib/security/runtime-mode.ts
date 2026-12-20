/**
 * Distinguishes a real deployed production site from local/CI verification builds
 * (`next start` sets NODE_ENV="production" even during local Playwright runs).
 */
export function isDeployedProduction(): boolean {
  if (process.env.VERCEL_ENV === "production") return true;
  if (process.env.VERCEL_ENV === "preview") return false;

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "";
  if (
    siteUrl.length > 0 &&
    !siteUrl.startsWith("http://localhost") &&
    !siteUrl.startsWith("http://127.0.0.1")
  ) {
    return true;
  }

  return false;
}
