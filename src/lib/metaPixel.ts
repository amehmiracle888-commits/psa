/**
 * Meta Pixel & Conversions Attribution Integration for Paid Survey Academy (PSA).
 *
 * TRACKING INTEGRITY RULES:
 * - Never invents a Pixel ID (reads VITE_META_PIXEL_ID via siteConfig).
 * - Deduplicates PageView and ViewContent against React StrictMode / re-renders.
 * - InitiateCheckout fires ONLY when the visitor clicks a live configured Nestuge CTA.
 * - Purchase NEVER fires on CTA clicks; only via trackVerifiedPurchase() when
 *   a future Nestuge confirmation callback / webhook / verified attribution passes confirmation.
 */

type FbqFn = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue?: unknown[][];
  push?: (...args: unknown[]) => number;
  loaded?: boolean;
  version?: string;
};

declare global {
  interface Window {
    fbq?: FbqFn;
    _fbq?: FbqFn;
  }
}

let initializedPixelId: string | null = null;
let pageViewFired = false;
let viewContentFired = false;

export function isValidMetaPixelId(pixelId: string): boolean {
  return /^\d{10,20}$/.test(pixelId.trim());
}

export function resetMetaPixelStateForTesting() {
  initializedPixelId = null;
  pageViewFired = false;
  viewContentFired = false;
}

function injectFbqStub(): FbqFn | null {
  if (typeof window === "undefined") return null;
  if (window.fbq) return window.fbq;
  if (typeof document === "undefined") return null;

  const n: FbqFn = function (...args: unknown[]) {
    if (n.callMethod) {
      n.callMethod(...args);
    } else {
      n.queue = n.queue || [];
      n.queue.push(args);
    }
  };
  n.push = n as unknown as (...args: unknown[]) => number;
  n.loaded = true;
  n.version = "2.0";
  n.queue = [];
  window.fbq = n;
  if (!window._fbq) window._fbq = n;

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  const firstScript = document.getElementsByTagName("script")[0];
  if (firstScript?.parentNode) {
    firstScript.parentNode.insertBefore(script, firstScript);
  } else {
    document.head.appendChild(script);
  }

  return window.fbq;
}

export function initMetaPixel(pixelId: string): boolean {
  const cleanId = pixelId.trim();
  if (!isValidMetaPixelId(cleanId)) return false;

  const fbq = injectFbqStub();
  if (!fbq) return false;

  if (initializedPixelId !== cleanId) {
    fbq("init", cleanId);
    initializedPixelId = cleanId;
  }
  return true;
}

export function trackPageView(pixelId: string): boolean {
  if (pageViewFired) return false;
  if (!initMetaPixel(pixelId) || !window.fbq) return false;

  window.fbq("track", "PageView");
  pageViewFired = true;
  return true;
}

export function trackViewContent(pixelId: string): boolean {
  if (viewContentFired) return false;
  if (!initMetaPixel(pixelId) || !window.fbq) return false;

  window.fbq("track", "ViewContent", {
    content_name: "Paid Survey Academy",
    content_category: "Digital Training",
    content_type: "product",
    content_ids: ["paid-survey-academy"],
  });
  viewContentFired = true;
  return true;
}

export function trackInitiateCheckout(
  pixelId: string,
  params: { sectionId: string; ctaLabel: string }
): boolean {
  if (!initMetaPixel(pixelId) || !window.fbq) return false;

  window.fbq("track", "InitiateCheckout", {
    content_name: "Paid Survey Academy",
    content_category: "Digital Training",
    content_ids: ["paid-survey-academy"],
    cta_section: params.sectionId,
    cta_label: params.ctaLabel,
  });
  return true;
}

export function trackLead(pixelId: string, params?: { formName?: string }): boolean {
  if (!initMetaPixel(pixelId) || !window.fbq) return false;

  window.fbq("track", "Lead", {
    content_name: "Paid Survey Academy",
    form_name: params?.formName || "lead_capture",
  });
  return true;
}

/**
 * Only call this when a verified Nestuge purchase confirmation callback / CAPI event
 * has genuinely confirmed payment. NEVER call on CTA clicks.
 */
export function trackVerifiedPurchase(
  pixelId: string,
  params: {
    verifiedByServer: boolean;
    transactionRef: string;
    value: number;
    currency: string;
  }
): boolean {
  if (!params.verifiedByServer || !params.transactionRef.trim()) {
    return false;
  }
  if (!initMetaPixel(pixelId) || !window.fbq) return false;

  window.fbq(
    "track",
    "Purchase",
    {
      content_name: "Paid Survey Academy",
      content_ids: ["paid-survey-academy"],
      content_type: "product",
      value: params.value,
      currency: params.currency,
    },
    { eventID: params.transactionRef }
  );
  return true;
}
