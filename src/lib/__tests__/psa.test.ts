import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  initMetaPixel,
  isValidMetaPixelId,
  resetMetaPixelStateForTesting,
  trackPageView,
  trackVerifiedPurchase,
  trackViewContent,
} from "../metaPixel";
import { buildCheckoutUrl, extractAttributionParams } from "../utm";

describe("Nestuge Checkout URL & UTM Preservation", () => {
  it("returns null when NESTUGE_CHECKOUT_URL is empty or invalid", () => {
    expect(buildCheckoutUrl("")).toBeNull();
    expect(buildCheckoutUrl("   ")).toBeNull();
    expect(buildCheckoutUrl("not-a-valid-url")).toBeNull();
    expect(buildCheckoutUrl("javascript:alert(1)")).toBeNull();
  });

  it("preserves Meta UTM and fbclid parameters onto Nestuge checkout URL", () => {
    const utms = extractAttributionParams(
      "?utm_source=facebook&utm_medium=paid_social&utm_campaign=nigeria_psa&fbclid=IwAR12345"
    );
    const url = buildCheckoutUrl("https://nestuge.com/product/paid-survey-academy", utms);
    expect(url).toBe(
      "https://nestuge.com/product/paid-survey-academy?utm_source=facebook&utm_medium=paid_social&utm_campaign=nigeria_psa&fbclid=IwAR12345"
    );
  });
});

describe("Meta Pixel Guardrails & Deduplication", () => {
  beforeEach(() => {
    resetMetaPixelStateForTesting();
    const fbqMock = vi.fn();
    (globalThis as unknown as { window: Record<string, unknown> }).window = {
      fbq: fbqMock,
    };
  });

  it("validates Meta Pixel IDs strictly", () => {
    expect(isValidMetaPixelId("")).toBe(false);
    expect(isValidMetaPixelId("12345")).toBe(false);
    expect(isValidMetaPixelId("123456789012345")).toBe(true);
  });

  it("deduplicates PageView and ViewContent against React StrictMode re-renders", () => {
    const pixelId = "123456789012345";
    initMetaPixel(pixelId);
    expect(trackPageView(pixelId)).toBe(true);
    expect(trackPageView(pixelId)).toBe(false);

    expect(trackViewContent(pixelId)).toBe(true);
    expect(trackViewContent(pixelId)).toBe(false);
  });

  it("refuses to fire Purchase unless verifiedByServer and transactionRef are present", () => {
    const pixelId = "123456789012345";
    expect(
      trackVerifiedPurchase(pixelId, {
        verifiedByServer: false,
        transactionRef: "TX-123",
        value: 10000,
        currency: "NGN",
      })
    ).toBe(false);

    expect(
      trackVerifiedPurchase(pixelId, {
        verifiedByServer: true,
        transactionRef: "",
        value: 10000,
        currency: "NGN",
      })
    ).toBe(false);

    expect(
      trackVerifiedPurchase(pixelId, {
        verifiedByServer: true,
        transactionRef: "NESTUGE-ORD-999",
        value: 10000,
        currency: "NGN",
      })
    ).toBe(true);
  });
});
