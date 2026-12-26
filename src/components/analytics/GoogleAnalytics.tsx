import Script from "next/script";

const VALID_GA_ID_PATTERN = /^G-[A-Z0-9]+$/i;

export function GoogleAnalytics({
  measurementId,
}: {
  measurementId?: string;
}) {
  const safeId =
    measurementId && VALID_GA_ID_PATTERN.test(measurementId.trim())
      ? measurementId.trim()
      : null;

  if (!safeId) {
    return null;
  }

  const initScript = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){window.dataLayer.push(arguments);}
    if (!window.gtag) {
      window.gtag = gtag;
    }
    window.gtag('consent', 'default', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'granted'
    });
    window.gtag('js', new Date());
    window.gtag('config', '${safeId}', {
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
  `.trim();

  return (
    <>
      <Script
        id="ga4-gtag-script"
        src={`https://www.googletagmanager.com/gtag/js?id=${safeId}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-gtag-init" strategy="afterInteractive">
        {initScript}
      </Script>
    </>
  );
}
