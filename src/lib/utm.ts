const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "fbclid",
] as const;

const UTM_STORAGE_KEY = "psa_attribution_params";

export type UtmParams = Partial<Record<(typeof UTM_KEYS)[number], string>>;

/**
 * Extracts Meta/UTM tracking parameters from a query string cleanly.
 */
export function extractAttributionParams(search: string): UtmParams {
  const params = new URLSearchParams(search);
  const result: UtmParams = {};

  for (const key of UTM_KEYS) {
    const val = params.get(key)?.trim();
    if (val) {
      result[key] = val;
    }
  }

  return result;
}

/**
 * Persists attribution parameters in sessionStorage so Facebook/Instagram
 * in-app browser redirects preserve campaign attribution throughout the session.
 */
export function captureSessionAttribution(): UtmParams {
  if (typeof window === "undefined") return {};
  const fromUrl = extractAttributionParams(window.location.search);

  try {
    const rawStored = window.sessionStorage.getItem(UTM_STORAGE_KEY);
    const stored: UtmParams = rawStored ? (JSON.parse(rawStored) as UtmParams) : {};
    const merged: UtmParams = { ...stored, ...fromUrl };
    if (Object.keys(merged).length > 0) {
      window.sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(merged));
    }
    return merged;
  } catch {
    return fromUrl;
  }
}

export function getStoredAttribution(): UtmParams {
  if (typeof window === "undefined") return {};
  try {
    const rawStored = window.sessionStorage.getItem(UTM_STORAGE_KEY);
    return rawStored ? (JSON.parse(rawStored) as UtmParams) : extractAttributionParams(window.location.search);
  } catch {
    return {};
  }
}

/**
 * Validates and builds the Nestuge checkout URL while preserving campaign UTM parameters.
 * Returns null if the checkout URL is blank or invalid so visitors never hit a broken link.
 */
export function buildCheckoutUrl(
  baseCheckoutUrl: string,
  attribution?: UtmParams
): string | null {
  const trimmed = baseCheckoutUrl.trim();
  if (!trimmed) return null;

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    return null;
  }

  if (attribution) {
    for (const [key, value] of Object.entries(attribution)) {
      if (value && !parsed.searchParams.has(key)) {
        parsed.searchParams.set(key, value);
      }
    }
  }

  return parsed.toString();
}
