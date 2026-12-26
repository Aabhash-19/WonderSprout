"use client";

import Script from "next/script";
import { useCallback, useEffect, useId, useRef, useState } from "react";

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
          "error-callback"?: (errorCode?: string) => void;
        }
      ) => string;
      reset: (widgetId: string) => void;
      remove?: (widgetId: string) => void;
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
  const [widgetError, setWidgetError] = useState<string | null>(null);
  const errorId = useId();

  useEffect(() => {
    if (!siteKey && devBypass) {
      onTokenChange("dev-bypass-token");
    }
  }, [siteKey, devBypass, onTokenChange]);

  const renderWidget = useCallback(() => {
    if (
      !siteKey ||
      !containerRef.current ||
      !window.turnstile ||
      widgetIdRef.current
    ) {
      return false;
    }

    widgetIdRef.current = window.turnstile.render(containerRef.current, {
      sitekey: siteKey,
      theme: "light",
      callback: (token: string) => {
        setWidgetError(null);
        onTokenChange(token);
      },
      "expired-callback": () => {
        onTokenChange("");
        setWidgetError("Verification expired. Please retry verification.");
      },
      "error-callback": (errorCode?: string) => {
        onTokenChange("");
        setWidgetError(
          errorCode
            ? `Verification check did not complete (code ${errorCode}). Please retry or disable ad-blockers if active.`
            : "Verification check did not complete. Please retry or disable ad-blockers if active."
        );
      },
    });
    return true;
  }, [siteKey, onTokenChange]);

  useEffect(() => {
    if (!siteKey) return;

    let timer: ReturnType<typeof setInterval> | null = null;
    if (!renderWidget()) {
      timer = setInterval(() => {
        if (renderWidget() && timer) {
          clearInterval(timer);
          timer = null;
        }
      }, 150);
    }

    return () => {
      if (timer) clearInterval(timer);
      if (widgetIdRef.current && window.turnstile) {
        try {
          if (typeof window.turnstile.remove === "function") {
            window.turnstile.remove(widgetIdRef.current);
          }
        } catch {
          // Ignore cleanup errors if container already detached
        }
        widgetIdRef.current = null;
      }
    };
  }, [siteKey, renderWidget]);

  useEffect(() => {
    if (resetSignal > 0 && window.turnstile) {
      if (widgetIdRef.current) {
        try {
          window.turnstile.reset(widgetIdRef.current);
        } catch {
          widgetIdRef.current = null;
          renderWidget();
        }
      } else {
        renderWidget();
      }
      onTokenChange("");
    }
  }, [resetSignal, onTokenChange, renderWidget]);

  if (!siteKey) {
    return null;
  }

  const handleRetry = () => {
    setWidgetError(null);
    onTokenChange("");
    if (widgetIdRef.current && window.turnstile) {
      try {
        window.turnstile.reset(widgetIdRef.current);
        return;
      } catch {
        widgetIdRef.current = null;
      }
    }
    renderWidget();
  };

  const displayError = error || widgetError;

  return (
    <div>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        onReady={() => {
          renderWidget();
        }}
        onLoad={() => {
          renderWidget();
        }}
      />
      <div
        ref={containerRef}
        aria-describedby={displayError ? errorId : undefined}
        className="min-h-[68px]"
      />
      {displayError && (
        <div
          id={errorId}
          role="alert"
          className="mt-1.5 flex flex-wrap items-center gap-2 text-sm font-medium text-[#9B1C31]"
        >
          <span>{displayError}</span>
          {widgetError && (
            <button
              type="button"
              onClick={handleRetry}
              className="underline hover:text-[#64105D] cursor-pointer"
            >
              Retry verification
            </button>
          )}
        </div>
      )}
    </div>
  );
}
