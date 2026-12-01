import { useEffect, useState } from "react";
import { CtaButton } from "./CtaButton";

interface StickyMobileCtaProps {
  heroElementId: string;
  finalSectionId: string;
}

export function StickyMobileCta({ heroElementId, finalSectionId }: StickyMobileCtaProps) {
  const [pastHero, setPastHero] = useState(false);
  const [atFinalSection, setAtFinalSection] = useState(false);

  useEffect(() => {
    const heroEl = document.getElementById(heroElementId);
    const finalEl = document.getElementById(finalSectionId);
    if (!heroEl) return;

    const heroObserver = new IntersectionObserver(
      ([entry]) => {
        setPastHero(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { threshold: 0.05 }
    );
    heroObserver.observe(heroEl);

    let finalObserver: IntersectionObserver | null = null;
    if (finalEl) {
      finalObserver = new IntersectionObserver(
        ([entry]) => {
          setAtFinalSection(entry.isIntersecting);
        },
        { threshold: 0.1 }
      );
      finalObserver.observe(finalEl);
    }

    return () => {
      heroObserver.disconnect();
      finalObserver?.disconnect();
    };
  }, [heroElementId, finalSectionId]);

  if (!pastHero || atFinalSection) {
    return null;
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-4 py-3 shadow-[0_-8px_24px_rgba(11,31,58,0.1)] backdrop-blur-md md:hidden">
      <CtaButton
        label="GET ACCESS TO PAID SURVEY ACADEMY"
        sectionId="sticky-mobile"
        size="md"
        fullWidthOnMobile
      />
    </div>
  );
}
