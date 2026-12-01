import { Camera, PlayCircle } from "lucide-react";
import { INSTRUCTOR_MEDIA } from "../config/siteConfig";
import { CtaButton } from "./CtaButton";

export function InstructorSection() {
  const hasProfilePhoto = Boolean(INSTRUCTOR_MEDIA.profileImageUrl.trim());
  const hasIntroVideo = Boolean(INSTRUCTOR_MEDIA.introVideoUrl.trim());
  const isDirectVideoFile = /\.(mp4|webm|ogg)(\?.*)?$/i.test(INSTRUCTOR_MEDIA.introVideoUrl);

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Instructor Photo & Optional Intro Video Column */}
          <div className="space-y-4 lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-[#F6F8FB] shadow-sm">
              {hasProfilePhoto ? (
                <img
                  src={INSTRUCTOR_MEDIA.profileImageUrl}
                  alt={INSTRUCTOR_MEDIA.photoAlt}
                  className="aspect-[4/4.4] w-full object-cover object-top"
                  loading="lazy"
                />
              ) : (
                <div className="flex aspect-[4/4.1] flex-col items-center justify-center bg-gradient-to-br from-[#0B1F3A] to-[#163761] p-8 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#E85D04]/40 bg-[#E85D04]/15 text-[#FB923C]">
                    <Camera className="h-7 w-7" />
                  </div>
                  <p className="mt-4 text-base font-bold text-white">Surplus Obem</p>
                  <p className="mt-1 text-xs font-medium text-[#FDBA74]">
                    Founder &amp; Instructor, Paid Survey Academy
                  </p>
                  <p className="mt-3 max-w-xs text-xs leading-relaxed text-slate-300">
                    Dedicated portrait slot ready. Set{" "}
                    <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[11px]">
                      INSTRUCTOR_MEDIA.profileImageUrl
                    </code>{" "}
                    when uploading his photograph.
                  </p>
                </div>
              )}
            </div>

            {/* Optional Intro Video Container */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#F6F8FB]">
              {hasIntroVideo ? (
                isDirectVideoFile ? (
                  <video
                    src={INSTRUCTOR_MEDIA.introVideoUrl}
                    controls
                    playsInline
                    className="aspect-video w-full bg-black"
                  />
                ) : (
                  <iframe
                    src={INSTRUCTOR_MEDIA.introVideoUrl}
                    title="Introduction from Surplus Obem"
                    className="aspect-video w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                )
              ) : (
                <div className="flex items-center gap-3.5 px-5 py-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0B1F3A] text-[#FB923C]">
                    <PlayCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#0B1F3A]">
                      Optional Instructor Introduction Video Slot
                    </p>
                    <p className="text-xs text-slate-600">
                      Add <code className="font-mono">INSTRUCTOR_MEDIA.introVideoUrl</code> in{" "}
                      <code className="font-mono">siteConfig.ts</code> if you decide to embed a video.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Instructor Copy Column */}
          <div className="lg:col-span-7">
            <span className="inline-block rounded-full bg-[#E85D04]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#C2410C]">
              Meet The Instructor
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl">
              LEARN WITH SURPLUS OBEM.
            </h2>
            <p className="mt-2 text-lg font-semibold text-slate-700">
              Meet the person behind Paid Survey Academy.
            </p>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-700 sm:text-lg">
              <p>
                I&apos;m Surplus Obem, and I created Paid Survey Academy to make understanding
                international paid survey opportunities easier for Nigerians.
              </p>
              <p>I believe useful knowledge should be practical, understandable and accessible.</p>
              <p>
                My goal is to help people understand how the industry works, where to find
                legitimate opportunities and how to approach the process correctly.
              </p>
              <p className="font-semibold text-[#0B1F3A]">
                No unnecessary big grammar. No unrealistic promises. Just practical learning.
              </p>
            </div>

            <div className="mt-8">
              <CtaButton label="LEARN FROM SURPLUS OBEM" sectionId="instructor" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
