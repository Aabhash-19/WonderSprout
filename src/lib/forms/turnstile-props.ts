import { isDeployedProduction } from "@/lib/security/runtime-mode";

export function getTurnstileClientConfig() {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || undefined;
  const devBypass =
    !isDeployedProduction() && process.env.TURNSTILE_DEV_BYPASS === "true";

  return {
    turnstileSiteKey: siteKey,
    turnstileDevBypass: devBypass,
  };
}
