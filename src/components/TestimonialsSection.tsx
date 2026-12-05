import { Camera, MessageSquareQuote, PlayCircle, ShieldCheck } from "lucide-react";
import { TESTIMONIALS } from "../config/siteConfig";
import { CtaButton } from "./CtaButton";

export function TestimonialsSection() {
  const realTestimonials = TESTIMONIALS.filter(
    (item) =>
      Boolean(item.quote?.trim()) ||
      Boolean(item.screenshotUrl?.trim()) ||
      Boolean(item.videoUrl?.trim())
  );

  return (
    <section className="bg-[#F6F8FB] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-[#0B1F3A]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
            Student Experiences
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl">
            DON&apos;T JUST TAKE OUR WORD FOR IT.
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            See what students have to say about their learning experience with Paid Survey Academy.
          </p>
        </div>

        {realTestimonials.length > 0 ? (
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {realTestimonials.map((item) => {
              const isDirectVideo =
                item.videoUrl && /\.(mp4|webm|ogg)(\?.*)?$/i.test(item.videoUrl);
              return (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="space-y-4">
                    {item.videoUrl && (
                      <div className="overflow-hidden rounded-xl border border-slate-200 bg-black">
                        {isDirectVideo ? (
                          <video src={item.videoUrl} controls playsInline className="aspect-video w-full" />
                        ) : (
                          <iframe
                            src={item.videoUrl}
                            title={`Student testimonial from ${item.studentName}`}
                            className="aspect-video w-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                        )}
                      </div>
                    )}

                    {item.screenshotUrl && (
                      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white p-2">
                        <img
                          src={item.screenshotUrl}
                          alt={item.screenshotAlt || `Verified screenshot — ${item.studentName}`}
                          className="h-[460px] w-full rounded-lg bg-slate-50 object-contain"
                          loading="lazy"
                        />
                      </div>
                    )}

                    {item.quote && (
                      <blockquote className="text-sm leading-relaxed text-slate-700 sm:text-base">
                        &ldquo;{item.quote}&rdquo;
                      </blockquote>
                    )}
                  </div>

                  <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
                    {item.studentPhotoUrl ? (
                      <img
                        src={item.studentPhotoUrl}
                        alt={item.studentName}
                        className="h-10 w-10 rounded-full object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0B1F3A] text-[#FB923C]">
                        <ShieldCheck className="h-5 w-5" />
                      </div>
                    )}
                    <div>
                      <p className="text-sm font-bold text-[#0B1F3A]">{item.studentName}</p>
                      {item.location && (
                        <p className="text-xs text-slate-500">{item.location}</p>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center shadow-xs">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1F3A]/5 text-[#0B1F3A]">
                <MessageSquareQuote className="h-5 w-5" />
              </div>
              <p className="mt-3 text-sm font-bold text-[#0B1F3A]">Real Student Testimonials</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Reserved slot for verified written feedback via{" "}
                <code className="font-mono">TESTIMONIALS</code>.
              </p>
            </div>

            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center shadow-xs">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1F3A]/5 text-[#0B1F3A]">
                <Camera className="h-5 w-5" />
              </div>
              <p className="mt-3 text-sm font-bold text-[#0B1F3A]">Student Screenshots</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Reserved slot for verified student screenshots added in{" "}
                <code className="font-mono">siteConfig.ts</code>.
              </p>
            </div>

            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center shadow-xs">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1F3A]/5 text-[#0B1F3A]">
                <PlayCircle className="h-5 w-5" />
              </div>
              <p className="mt-3 text-sm font-bold text-[#0B1F3A]">Video Testimonials</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Reserved slot for authentic student video clips when uploaded.
              </p>
            </div>

            <p className="sm:col-span-3 mt-1 inline-flex items-center justify-center gap-1.5 text-center text-xs font-medium text-emerald-700">
              <ShieldCheck className="h-4 w-4 shrink-0" /> Unused slots remain hidden from fake
              content—only real student stories are ever published.
            </p>
          </div>
        )}

        <div className="mt-10 flex justify-center">
          <CtaButton label="START YOUR OWN JOURNEY" sectionId="testimonials" />
        </div>
      </div>
    </section>
  );
}
