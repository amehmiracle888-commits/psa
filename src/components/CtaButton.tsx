import { useState } from "react";
import { ArrowRight, Lock } from "lucide-react";
import { META_PIXEL_ID, NESTUGE_CHECKOUT_URL } from "../config/siteConfig";
import { trackInitiateCheckout } from "../lib/metaPixel";
import { buildCheckoutUrl, getStoredAttribution } from "../lib/utm";

interface CtaButtonProps {
  label: string;
  sectionId: string;
  subLabel?: string;
  fullWidthOnMobile?: boolean;
  size?: "md" | "lg";
  className?: string;
}

export function CtaButton({
  label,
  sectionId,
  subLabel,
  fullWidthOnMobile = true,
  size = "lg",
  className = "",
}: CtaButtonProps) {
  const [notice, setNotice] = useState<string | null>(null);
  const attribution = typeof window !== "undefined" ? getStoredAttribution() : {};
  const resolvedUrl = buildCheckoutUrl(NESTUGE_CHECKOUT_URL, attribution);
  const isConfigured = Boolean(resolvedUrl);

  function handleClick() {
    if (!resolvedUrl) {
      setNotice(
        import.meta.env.DEV
          ? "Dev Notice: Set NESTUGE_CHECKOUT_URL in src/config/siteConfig.ts (or VITE_NESTUGE_CHECKOUT_URL) to activate checkout."
          : "Checkout link is being finalised. Enrollment will open shortly."
      );
      return;
    }

    trackInitiateCheckout(META_PIXEL_ID, {
      sectionId,
      ctaLabel: label,
    });

    window.location.assign(resolvedUrl);
  }

  return (
    <div className={`inline-flex flex-col ${fullWidthOnMobile ? "w-full sm:w-auto" : "w-auto"}`}>
      <button
        type="button"
        onClick={handleClick}
        aria-disabled={!isConfigured}
        data-section-cta={sectionId}
        className={`group inline-flex items-center justify-center gap-2.5 rounded-xl font-bold tracking-wide text-white shadow-lg transition-all duration-200 active:scale-[0.98] ${
          isConfigured
            ? "bg-[#E85D04] shadow-[#E85D04]/25 hover:-translate-y-0.5 hover:bg-[#C94D00] hover:shadow-xl hover:shadow-[#E85D04]/30 cursor-pointer"
            : "bg-[#D95A0A]/85 shadow-[#E85D04]/15 hover:bg-[#C94D00]/90 cursor-pointer"
        } ${
          size === "lg" ? "min-h-[56px] px-7 py-4 text-sm sm:text-base" : "min-h-[44px] px-5 py-2.5 text-xs sm:text-sm"
        } ${fullWidthOnMobile ? "w-full sm:w-auto" : ""} ${className}`}
      >
        <span>{label}</span>
        <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
      </button>

      {subLabel && (
        <p className="mt-2.5 text-center text-xs text-slate-600 sm:text-left">{subLabel}</p>
      )}

      {notice && (
        <div
          role="status"
          className="mt-3 flex items-start gap-2 rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-left text-xs text-amber-950"
        >
          <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E85D04]" />
          <span>{notice}</span>
        </div>
      )}
    </div>
  );
}
