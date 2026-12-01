import { MessageSquareQuote, ShieldCheck } from "lucide-react";
import { TESTIMONIALS } from "../config/siteConfig";
import { CtaButton } from "./CtaButton";

export function TestimonialsSection() {
  const realTestimonials = TESTIMONIALS.filter(
    (item) => Boolean(item.quote?.trim()) || Boolean(item.screenshotUrl?.trim())
  );

  return (
    <section className="bg-[#F6F8FB] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-[#0B1F3A]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
            Student Stories
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl">
            REAL EXPERIENCES. REAL LEARNING.
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            Hear from people who have gone through the training.
          </p>
        </div>

        {realTestimonials.length > 0 ? (
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {realTestimonials.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="space-y-4">
                  {item.screenshotUrl && (
                    <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                      <img
                        src={item.screenshotUrl}
                        alt={item.screenshotAlt || `Student screenshot from ${item.studentName}`}
                        className="w-full object-cover"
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
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0B1F3A] text-xs font-bold text-white">
                      {item.studentName.slice(0, 2).toUpperCase()}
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
            ))}
          </div>
        ) : (
          <div className="mx-auto mt-10 max-w-2xl rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center shadow-sm">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0B1F3A]/5 text-[#0B1F3A]">
              <MessageSquareQuote className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-base font-bold text-[#0B1F3A]">
              Verified Student Reviews &amp; Screenshots Coming Soon
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              We never publish fabricated reviews or fake screenshots. Authentic feedback and
              screenshots from Paid Survey Academy students will appear here once added in{" "}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-[#0B1F3A]">
                TESTIMONIALS
              </code>
              .
            </p>
            <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
              <ShieldCheck className="h-4 w-4" /> Zero fabricated testimonials or income claims
            </p>
          </div>
        )}

        <div className="mt-10 flex justify-center">
          <CtaButton label="START YOUR OWN LEARNING JOURNEY" sectionId="testimonials" />
        </div>
      </div>
    </section>
  );
}
