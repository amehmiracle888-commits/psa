import { Camera, CheckCircle2, ClipboardList, Globe2, Smartphone } from "lucide-react";
import { INSTRUCTOR_MEDIA } from "../config/siteConfig";

export function HeroComposition() {
  const hasHeroPhoto = Boolean(INSTRUCTOR_MEDIA.heroImageUrl.trim());

  return (
    <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-[#E85D04]/15 via-blue-500/10 to-transparent blur-2xl"
      />

      <div className="relative rounded-3xl border border-white/15 bg-[#102A4C]/90 p-5 shadow-2xl sm:p-6">
        {/* Top floating survey widget */}
        <div className="animate-float-slow mb-4 flex items-center justify-between rounded-2xl border border-white/10 bg-[#0B1F3A] px-4 py-3 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E85D04]/20 text-[#FB923C]">
              <ClipboardList className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-white">International Consumer Research</p>
              <p className="text-[11px] text-slate-300">Digital Questionnaire Flow</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
            <CheckCircle2 className="h-3 w-3" /> Mobile Ready
          </span>
        </div>

        {/* Instructor Photograph Placeholder Frame */}
        <div className="overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#0B1F3A] to-[#163761]">
          {hasHeroPhoto ? (
            <img
              src={INSTRUCTOR_MEDIA.heroImageUrl}
              alt={INSTRUCTOR_MEDIA.photoAlt}
              width={869}
              height={1024}
              className="aspect-[869/1024] w-full object-cover object-top"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
          ) : (
            <div className="flex aspect-[4/3.8] flex-col items-center justify-center p-7 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#E85D04]/40 bg-[#E85D04]/15 text-[#FB923C]">
                <Camera className="h-7 w-7" />
              </div>
              <p className="mt-4 text-sm font-bold tracking-wide text-white">
                Surplus Obem — Instructor Portrait Slot
              </p>
              <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-slate-300">
                Upload Surplus Obem&apos;s photograph and set{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[11px] text-[#FDBA74]">
                  INSTRUCTOR_MEDIA.heroImageUrl
                </code>{" "}
                in <code className="font-mono text-[11px] text-slate-200">src/config/siteConfig.ts</code>.
              </p>
            </div>
          )}
        </div>

        {/* Bottom floating highlights */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#0B1F3A]/95 px-3.5 py-3">
            <Smartphone className="h-4 w-4 shrink-0 text-[#FB923C]" />
            <span className="text-xs font-medium text-slate-100">Smartphone Accessible</span>
          </div>
          <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#0B1F3A]/95 px-3.5 py-3">
            <Globe2 className="h-4 w-4 shrink-0 text-sky-300" />
            <span className="text-xs font-medium text-slate-100">Global &amp; European Focus</span>
          </div>
        </div>
      </div>
    </div>
  );
}
