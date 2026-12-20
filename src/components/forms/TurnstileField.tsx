"use client";

import Script from "next/script";
import { useEffect, useId, useRef, useState } from "react";

declare global {
  interface Window {
    turnstile?: {
      render: (
        el: HTMLElement,
        options: {
          sitekey: string;
          theme?: "light" | "dark" | "auto";
          callback: (token: string) => void;
          "expired-callback"?: () => void;
          "error-callback"?: () => void;
        }
      ) => string;
      reset: (widgetId: string) => void;
    };
  }
}

interface TurnstileFieldProps {
  siteKey?: string;
  devBypass?: boolean;
  onTokenChange: (token: string) => void;
  resetSignal: number;
  error?: string;
}

export function TurnstileField({
  siteKey,
  devBypass = false,
  onTokenChange,
  resetSignal,
  error,
}: TurnstileFieldProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const widgetIdRef = useRef<string | null>(null);
  const [scriptLoaded, setScriptLoaded] = useState(false);
  const errorId = useId();

  useEffect(() => {
    if (!siteKey && devBypass) {
      onTokenChange("dev-bypass-token");
    }
  }, [siteKey, devBypass, onTokenChange]);

  useEffect(() => {
    if (!siteKey || !scriptLoaded || !containerRef.current || !window.turnstile) {
      return;
    }

    if (!widgetIdRef.current) {
      widgetIdRef.current = window.turnstile.render(containerRef.current, {
        sitekey: siteKey,
        theme: "light",
        callback: (token: string) => onTokenChange(token),
        "expired-callback": () => onTokenChange(""),
        "error-callback": () => onTokenChange(""),
      });
    }
  }, [siteKey, scriptLoaded, onTokenChange]);

  useEffect(() => {
    if (resetSignal > 0 && widgetIdRef.current && window.turnstile) {
      window.turnstile.reset(widgetIdRef.current);
      onTokenChange("");
    }
  }, [resetSignal, onTokenChange]);

  if (!siteKey) {
    return null;
  }

  return (
    <div>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        onLoad={() => setScriptLoaded(true)}
      />
      <div
        ref={containerRef}
        aria-describedby={error ? errorId : undefined}
        className="min-h-[68px]"
      />
      {error && (
        <p id={errorId} role="alert" className="mt-1.5 text-sm font-medium text-[#9B1C31]">
          {error}
        </p>
      )}
    </div>
  );
}
