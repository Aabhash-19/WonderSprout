import { isDeployedProduction } from "@/lib/security/runtime-mode";

export interface TurnstileVerificationResult {
  ok: boolean;
  reason?: string;
  misconfigured?: boolean;
}

export async function verifyTurnstileToken(
  token: string,
  remoteIp?: string
): Promise<TurnstileVerificationResult> {
  const secretKey = process.env.TURNSTILE_SECRET_KEY;
  const devBypassEnabled =
    !isDeployedProduction() && process.env.TURNSTILE_DEV_BYPASS === "true";

  if (!secretKey) {
    if (devBypassEnabled) {
      return { ok: true };
    }
    return {
      ok: false,
      misconfigured: true,
      reason: "Verification service is not configured yet.",
    };
  }

  if (devBypassEnabled && token === "dev-bypass-token") {
    return { ok: true };
  }

  try {
    const formData = new URLSearchParams();
    formData.append("secret", secretKey);
    formData.append("response", token);
    if (remoteIp && remoteIp !== "unknown") {
      formData.append("remoteip", remoteIp);
    }

    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formData.toString(),
        cache: "no-store",
      }
    );

    if (!response.ok) {
      return {
        ok: false,
        reason: "Unable to verify security check. Please try again.",
      };
    }

    const payload = (await response.json()) as {
      success?: boolean;
      "error-codes"?: string[];
    };

    if (!payload.success) {
      return {
        ok: false,
        reason: "Security verification expired or invalid. Please try again.",
      };
    }

    return { ok: true };
  } catch {
    return {
      ok: false,
      reason: "Verification service unavailable. Please try again shortly.",
    };
  }
}
