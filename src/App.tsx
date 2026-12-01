import { useEffect } from "react";
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Clock,
  Globe2,
  GraduationCap,
  Laptop,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
} from "lucide-react";
import { CtaButton } from "./components/CtaButton";
import { FaqAccordion, type FaqEntry } from "./components/FaqAccordion";
import { HeroComposition } from "./components/HeroComposition";
import { InstructorSection } from "./components/InstructorSection";
import { StickyMobileCta } from "./components/StickyMobileCta";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { COURSE_PREVIEW_IMAGES, META_PIXEL_ID } from "./config/siteConfig";
import { trackPageView, trackViewContent } from "./lib/metaPixel";
import { captureSessionAttribution } from "./lib/utm";

const CURRICULUM_MODULES = [
  {
    num: "1",
    title: "How Paid Surveys Actually Work",
    desc: "Why foreign brands pay research companies for everyday consumer opinions—and how you fit in.",
  },
  {
    num: "2",
    title: "Finding Legitimate Platforms",
    desc: "How to spot real survey websites that accept Nigerians and skip the ones wasting your time.",
  },
  {
    num: "3",
    title: "Proper Account Setup",
    desc: "How to register correctly from Nigeria and fill out your profile the right way from day one.",
  },
  {
    num: "4",
    title: "Qualifying for More Surveys",
    desc: "Understanding screening questions and why some surveys open up while others screen you out.",
  },
  {
    num: "5",
    title: "Answering Surveys Properly",
    desc: "Simple habits that keep your account in good standing and prevent unnecessary bans.",
  },
  {
    num: "6",
    title: "Getting Paid & Withdrawing",
    desc: "How cash payouts, redeemable rewards, and withdrawal methods work so you withdraw by yourself.",
  },
  {
    num: "7",
    title: "Avoiding Online Scams",
    desc: "How to spot fake sites, protect your personal details, and avoid empty get-rich-quick traps.",
  },
];

const FAQ_ITEMS: FaqEntry[] = [
  {
    question: "Do I need previous experience?",
    answer:
      "No. The class is made for complete beginners. You don't need any experience with online surveys to understand and follow every step.",
  },
  {
    question: "Can I really do this from Nigeria?",
    answer:
      "Yes. Several international survey platforms accept Nigerians as long as you register properly and meet their requirements. However, not every website accepts every country, and we show you how to focus on the ones that work.",
  },
  {
    question: "Do I need a laptop?",
    answer:
      "No. Your smartphone, mobile data, and the right guidance are enough to learn and participate in surveys.",
  },
  {
    question: "Do I have to sell products or recruit people?",
    answer:
      "Not at all. There is no selling, no looking for customers, no showing your face on camera, and no bringing five people before you earn.",
  },
  {
    question: "Is this an investment scheme or get-rich-quick programme?",
    answer:
      "No. You are not investing money to double returns. Paid Survey Academy is a practical training class teaching you how legitimate market research works, step by step. We never promise overnight millions.",
  },
  {
    question: "How much can I earn?",
    answer:
      "Earnings depend on the platform, available surveys, your profile eligibility, and the free time you put in. Think of it as learning a steady, honest side hustle to earn little by little—not overnight magic.",
  },
  {
    question: "Will I qualify for every single survey?",
    answer:
      "No. Survey companies look for specific people depending on the product or service being tested. You will qualify for some and be screened out of others, and the class shows you how to handle that properly.",
  },
  {
    question: "How do I withdraw my earnings?",
    answer:
      "Inside Paid Survey Academy, you'll learn how cash payouts and redeemable rewards work on legitimate platforms so you can withdraw your rewards yourself right from your phone.",
  },
  {
    question: "How do I get into the class after paying?",
    answer:
      "Once you complete registration through the official checkout button on this page, you'll receive immediate access details through Nestuge.",
  },
];

export default function App() {
  useEffect(() => {
    captureSessionAttribution();
    trackPageView(META_PIXEL_ID);
    trackViewContent(META_PIXEL_ID);
  }, []);

  return (
    <div className="min-h-screen bg-white pb-20 text-[#0B1F3A] md:pb-0">
      {/* Compact Distraction-Free Mobile & Desktop Header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0B1F3A]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E85D04] text-sm font-extrabold text-white shadow-sm">
              PSA
            </div>
            <div>
              <p className="text-sm font-bold leading-tight text-white sm:text-base">
                Paid Survey Academy
              </p>
              <p className="text-[11px] text-slate-300">By Surplus Obem</p>
            </div>
          </div>

          <a
            href="#solution"
            className="hidden rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:text-white sm:inline-block"
          >
            What You&apos;ll Learn
          </a>

          <div className="hidden sm:block">
            <CtaButton
              label="JOIN THE CLASS"
              sectionId="header"
              size="md"
              fullWidthOnMobile={false}
            />
          </div>
        </div>
      </header>

      <main>
        {/* ================================================================
            SECTION 1: HERO – SOFT, CONVERSATIONAL HOOK
           ================================================================ */}
        <section
          id="hero-section"
          className="relative overflow-hidden bg-[#0B1F3A] pb-16 pt-12 text-white sm:pb-24 sm:pt-16"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#E85D04]/15 blur-3xl"
          />

          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <p className="inline-flex items-center gap-2 rounded-full border border-[#E85D04]/40 bg-[#E85D04]/15 px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-[#FDBA74]">
                  <Sparkles className="h-3.5 w-3.5 text-[#FB923C]" />
                  PAID SURVEY ACADEMY PRESENTS
                </p>

                <h1 className="mt-5 text-3xl font-extrabold leading-[1.14] tracking-tight text-white sm:text-5xl">
                  THERE IS SOMETHING MANY NIGERIANS DON&apos;T KNOW...{" "}
                  <span className="text-[#FB923C]">
                    FOREIGN COMPANIES PAY FOR YOUR OPINION.
                  </span>
                </h1>

                <p className="mt-5 text-lg font-medium leading-relaxed text-slate-100 sm:text-xl">
                  Yes! With just your phone, data, and access to these companies&apos; websites,
                  everyday people can get paid for sharing what they think.
                </p>

                <p className="mt-4 text-base leading-relaxed text-slate-300">
                  Imagine being asked what you think about a new product, your favourite brands, or
                  the services you use—and you don&apos;t need to travel abroad or have an uncle in
                  London to get started!
                </p>

                <ul className="mt-6 grid gap-3 sm:grid-cols-3">
                  {[
                    "Just your phone & data.",
                    "No selling or recruiting.",
                    "Learn step by step.",
                  ].map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-3 text-sm font-medium text-slate-100"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FB923C]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <CtaButton label="REGISTER TO ACCESS THE CLASS" sectionId="hero" />
                  <p className="mt-3 text-xs leading-relaxed text-slate-300 sm:text-sm">
                    Simple, honest training. Learn at your own pace with zero overnight-millionaire
                    hype.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5">
                <HeroComposition />
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 2: HOW INTERNATIONAL SURVEYS WORK (SCRIPT PART 1)
           ================================================================ */}
        <section className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#0B1F3A]/8 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
              <Globe2 className="h-3.5 w-3.5 text-[#E85D04]" />
              What Paid Surveys Are Really About
            </div>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#0B1F3A] sm:text-4xl">
              YOU DON&apos;T NEED TO TRAVEL ABROAD OR HAVE AN UNCLE IN LONDON TO GET STARTED!
            </h2>

            <div className="mt-7 space-y-5 text-base leading-relaxed text-slate-700 sm:text-lg">
              <p>
                Imagine being asked what you think about a new product, your favourite brands, or
                the services you already use.
              </p>
              <p className="font-semibold text-[#0B1F3A]">
                That&apos;s what paid online surveys are about!
              </p>
              <p>
                Businesses need real people&apos;s opinions before making important decisions, and
                they pay market research companies to collect those opinions.
              </p>
              <p className="rounded-2xl border-l-4 border-[#E85D04] bg-[#F6F8FB] p-5 font-semibold text-[#0B1F3A]">
                Now, here&apos;s where it gets interesting: I&apos;m going to teach you how to
                access these international survey platforms where they are eligible.
              </p>
              <p>
                You simply need to understand how these platforms work, register correctly, and find
                surveys you&apos;re eligible for—without leaving Nigeria.
              </p>
              <p>
                So, if you&apos;ve been looking for a side hustle you can depend on, learning paid
                surveys might just be for you. And that&apos;s exactly what we teach at{" "}
                <strong className="text-[#0B1F3A]">Paid Survey Academy</strong>!
              </p>
            </div>

            <div className="mt-9">
              <CtaButton label="REGISTER FOR THE CLASS UPDATE" sectionId="uncle-in-london" />
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 3: NO SELLING, NO RECRUITING (SCRIPT PART 2)
           ================================================================ */}
        <section className="bg-[#F6F8FB] py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <span className="inline-block rounded-full bg-[#E85D04]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#C2410C]">
              Zero Stress Model
            </span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#0B1F3A] sm:text-4xl">
              YOU DON&apos;T HAVE TO SELL ANYTHING!
            </h2>

            <div className="mt-7 space-y-5 text-base leading-relaxed text-slate-700 sm:text-lg">
              <p>
                Have you ever thought about making extra money online without selling products,
                looking for customers, recruiting people, or putting your face out there?
              </p>
              <p className="font-semibold text-[#0B1F3A]">
                Well, there&apos;s something you should know about: paid online surveys!
              </p>
              <p>
                Some international companies pay people to share their opinions about products,
                services, adverts, and everyday things. Some platforms pay cash, while others give
                rewards you can redeem.
              </p>

              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  "No selling products to friends or strangers.",
                  "No begging people to join a referral link.",
                  "No putting your face on camera if you don't want to.",
                ].map((point) => (
                  <div
                    key={point}
                    className="rounded-2xl border border-slate-200 bg-white p-5 text-sm font-semibold leading-relaxed text-[#0B1F3A] shadow-xs"
                  >
                    {point}
                  </div>
                ))}
              </div>

              <p>
                The interesting part is that Nigerians can also participate on some of these
                platforms, as long as they meet the requirements. You don&apos;t need much to get
                started—just your phone, internet connection, and the right information.
              </p>
              <p className="font-semibold text-[#0B1F3A]">
                And no, I&apos;m not saying you&apos;ll become a millionaire overnight.
              </p>
              <p>
                But if you want to learn another real way to explore making money online, this is
                worth knowing. At <strong className="text-[#0B1F3A]">Paid Survey Academy</strong>,
                I&apos;ll show you step by step how it works so you can build extra income little by
                little.
              </p>
            </div>

            <div className="mt-9">
              <CtaButton
                label="REGISTER BEFORE CLASS FILLS UP"
                sectionId="no-selling"
              />
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 4: HONESTY & AVOIDING FAKE PLATFORMS (SCRIPT PART 3)
           ================================================================ */}
        <section className="bg-[#0B1F3A] py-16 text-white sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E85D04]/40 bg-[#E85D04]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FDBA74]">
              <ShieldAlert className="h-3.5 w-3.5 text-[#FB923C]" />
              Real Talk — No Hype
            </div>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
              I KNOW WHAT YOU&apos;RE THINKING... &ldquo;HOPE THIS ONE IS NOT ANOTHER FAKE
              ONE?&rdquo;
            </h2>

            <div className="mt-7 space-y-5 text-base leading-relaxed text-slate-200 sm:text-lg">
              <p className="font-semibold text-white">
                And honestly, I understand. We&apos;ve seen enough fake platforms and unrealistic
                promises online.
              </p>
              <p>
                But here&apos;s the thing: <strong className="text-[#FDBA74]">paid surveys are real.</strong>{" "}
                Companies need honest feedback about their products and services, and they pay
                research platforms to collect those opinions.
              </p>

              <div className="grid gap-3 rounded-2xl border border-white/15 bg-white/5 p-6">
                {[
                  "You are NOT investing money to earn fake returns.",
                  "You do NOT need to recruit five people before you can participate.",
                  "You learn how to spot genuine platforms and avoid time-wasting sites.",
                ].map((truth) => (
                  <p key={truth} className="flex items-start gap-2.5 text-sm font-medium text-white sm:text-base">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#FB923C]" />
                    <span>{truth}</span>
                  </p>
                ))}
              </div>

              <p>
                There are so many survey websites out there, and not all of them are genuine. Some
                are unreliable, and not all of them accept every country. That&apos;s why you need
                to know which platforms are legitimate, how to register properly, and how to avoid
                wasting your time.
              </p>
              <p className="font-semibold text-white">
                Start with the right information inside Paid Survey Academy. I&apos;ll show you how
                to get set up properly from Nigeria, take eligible surveys, and withdraw your
                rewards by yourself using just your phone and data.
              </p>
            </div>

            <div className="mt-9">
              <CtaButton label="SEE YOU IN CLASS — JOIN NOW" sectionId="real-talk" />
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 5: MAKE YOUR FREE TIME COUNT (SCRIPT PART 4)
           ================================================================ */}
        <section className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#0B1F3A]/8 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
              <Clock className="h-3.5 w-3.5 text-[#E85D04]" />
              Use Your Phone Time Smarter
            </div>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#0B1F3A] sm:text-4xl">
              MAKE YOUR FREE TIME COUNT!
            </h2>

            <div className="mt-7 space-y-5 text-base leading-relaxed text-slate-700 sm:text-lg">
              <p>Think about how many hours you&apos;ve spent on your phone just today.</p>
              <p className="font-semibold text-[#0B1F3A]">
                TikTok, Instagram, WhatsApp, videos... Before you know it, two hours have gone, just
                like that!
              </p>
              <p>
                What if I told you that you could put a little bit of that time into learning how to
                answer surveys and share feedback for companies abroad?
              </p>
              <p>
                There are international survey companies that pay participants to share opinions on
                everyday things like food, fashion, technology, entertainment, and products you
                already use.
              </p>

              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  "Do it right from your smartphone.",
                  "No laptop or coding skill required.",
                  "No years of prior experience needed.",
                ].map((line) => (
                  <div
                    key={line}
                    className="rounded-2xl border border-slate-200 bg-[#F6F8FB] p-5 text-sm font-semibold text-[#0B1F3A]"
                  >
                    {line}
                  </div>
                ))}
              </div>

              <p>
                You just need to know where to register, how to qualify, and how to receive your
                earnings. Instead of spending all your free time scrolling, why not put some of it to
                good use?
              </p>
              <p className="text-xl font-bold text-[#0B1F3A]">
                Join us at Paid Survey Academy—I can&apos;t wait to see you in class!
              </p>
            </div>

            <div className="mt-9">
              <CtaButton
                label="JOIN PAID SURVEY ACADEMY NOW"
                sectionId="free-time"
              />
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 6: INTRODUCING THE SOLUTION (CURRICULUM)
           ================================================================ */}
        <section id="solution" className="bg-[#F6F8FB] py-16 sm:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#E85D04]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#C2410C]">
                <BookOpen className="h-3.5 w-3.5" />
                Inside The Training
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-5xl">
                MEET PAID SURVEY ACADEMY.
              </h2>
              <p className="mt-4 text-lg font-medium leading-relaxed text-slate-700 sm:text-xl">
                Everything explained in plain, everyday English—broken down step by step so anyone
                can follow along on their phone.
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {CURRICULUM_MODULES.map((mod) => (
                <div
                  key={mod.num}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-[#E85D04]/40 hover:shadow-md"
                >
                  <div>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#0B1F3A] text-sm font-extrabold text-white">
                      {mod.num}
                    </span>
                    <h3 className="mt-4 text-lg font-bold text-[#0B1F3A]">{mod.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{mod.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {COURSE_PREVIEW_IMAGES.length > 0 && (
              <div className="mt-12 grid gap-6 md:grid-cols-2">
                {COURSE_PREVIEW_IMAGES.map((preview) => (
                  <figure
                    key={preview.id}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                  >
                    <img
                      src={preview.imageUrl}
                      alt={preview.title}
                      className="w-full object-cover"
                      loading="lazy"
                    />
                    <figcaption className="p-4">
                      <p className="text-sm font-bold text-[#0B1F3A]">{preview.title}</p>
                      <p className="mt-1 text-xs text-slate-600">{preview.caption}</p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}

            <div className="mx-auto mt-10 flex max-w-2xl items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/90 p-5 text-sm leading-relaxed text-slate-800">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#C2410C]" />
              <p>
                <strong>Honest Expectation:</strong> Not every international platform accepts
                Nigeria, and survey availability varies by your profile. Paid Survey Academy teaches
                you the honest, accurate way to explore eligible platforms without faking your
                identity.
              </p>
            </div>

            <div className="mt-9 flex justify-center">
              <CtaButton label="GET ACCESS TO PAID SURVEY ACADEMY" sectionId="solution" />
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 7: WHO IS THIS FOR?
           ================================================================ */}
        <section className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#0B1F3A]/8 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
                  <Users className="h-3.5 w-3.5 text-[#E85D04]" />
                  Who This Class Is For
                </div>
                <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl">
                  YOU DON&apos;T NEED TO BE A TECH GURU TO START.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-700 sm:text-lg">
                  Whether you&apos;re trying online surveys for the very first time or you&apos;ve
                  tried randomly before and kept getting screened out, this training was built for
                  you:
                </p>
                <ul className="mt-5 space-y-3">
                  {[
                    "Students looking for a flexible way to use their spare time.",
                    "Graduates and job seekers exploring legitimate online opportunities.",
                    "9–5 workers who want something quiet and stress-free after work.",
                    "Stay-at-home parents with pockets of free time during the day.",
                    "Anyone who wants to learn without selling products or recruiting people.",
                  ].map((who) => (
                    <li key={who} className="flex items-start gap-3 text-base text-slate-700">
                      <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#E85D04]" />
                      <span>{who}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-[#F6F8FB] p-7 shadow-sm lg:col-span-5">
                <h3 className="text-xl font-extrabold text-[#0B1F3A]">All you need is:</h3>
                <div className="mt-5 space-y-3">
                  <div className="flex items-center gap-3 rounded-xl bg-white p-3.5 ring-1 ring-slate-200">
                    <Smartphone className="h-5 w-5 text-[#E85D04]" />
                    <span className="text-sm font-medium text-[#0B1F3A]">
                      Your smartphone (or a laptop)
                    </span>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl bg-white p-3.5 ring-1 ring-slate-200">
                    <Laptop className="h-5 w-5 text-[#0B1F3A]" />
                    <span className="text-sm font-medium text-[#0B1F3A]">
                      Your mobile data / internet connection
                    </span>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl bg-white p-3.5 ring-1 ring-slate-200">
                    <GraduationCap className="h-5 w-5 text-[#E85D04]" />
                    <span className="text-sm font-medium text-[#0B1F3A]">
                      Willingness to follow simple steps
                    </span>
                  </div>
                </div>
                <div className="mt-6">
                  <CtaButton label="I'M READY TO LEARN" sectionId="who-is-this-for" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 8: INSTRUCTOR INTRODUCTION
           ================================================================ */}
        <InstructorSection />

        {/* ================================================================
            SECTION 9: STUDENT TESTIMONIALS & PROOF SCREENSHOTS SLOT
           ================================================================ */}
        <TestimonialsSection />

        {/* ================================================================
            SECTION 10: OBJECTION HANDLING / FAQ
           ================================================================ */}
        <section className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <span className="inline-block rounded-full bg-[#0B1F3A]/8 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
                Questions &amp; Answers
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl">
                STILL HAVE A FEW QUESTIONS?
              </h2>
            </div>

            <div className="mt-10">
              <FaqAccordion items={FAQ_ITEMS} />
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 11: FINAL CONVERSION SECTION
           ================================================================ */}
        <section
          id="final-conversion"
          className="relative overflow-hidden bg-[#0B1F3A] py-20 text-white sm:py-28"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#E85D04]/20 blur-3xl"
          />

          <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
            <span className="inline-block rounded-full border border-[#E85D04]/40 bg-[#E85D04]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#FDBA74]">
              Join The Class Today
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
              STOP SCROLLING FOR HOURS WITHOUT RESULTS. LET&apos;S SHOW YOU HOW IT WORKS.
            </h2>

            <div className="mt-7 space-y-4 text-base leading-relaxed text-slate-200 sm:text-lg">
              <p>
                Instead of guessing which websites work or wasting your data on random links, learn
                the complete step-by-step process inside Paid Survey Academy.
              </p>
            </div>

            <div className="mt-8 grid gap-3 text-left sm:grid-cols-2">
              {[
                "Know where legitimate platforms are.",
                "Register properly from Nigeria.",
                "Qualify and answer surveys right.",
                "Withdraw your rewards yourself.",
              ].map((step) => (
                <div
                  key={step}
                  className="flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-white sm:text-base"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#FB923C]" />
                  <span>{step}</span>
                </div>
              ))}
            </div>

            <p className="mt-7 text-base font-semibold text-[#FDBA74] sm:text-lg">
              Click the button below—I can&apos;t wait to see you in class!
            </p>

            <div className="mt-7 flex justify-center">
              <CtaButton
                label="GET STARTED WITH PAID SURVEY ACADEMY"
                sectionId="final-conversion"
              />
            </div>

            <p className="mt-4 text-xs text-slate-300 sm:text-sm">
              Beginner-friendly training. Phone &amp; data only. No guaranteed income claims.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#08172B] px-4 py-8 text-center text-xs text-slate-400">
        <div className="mx-auto max-w-5xl space-y-2">
          <p className="font-semibold text-slate-200">
            &copy; {new Date().getFullYear()} Paid Survey Academy (PSA) • By Surplus Obem. All rights
            reserved.
          </p>
          <p className="mx-auto max-w-2xl leading-relaxed text-slate-400">
            Educational Disclaimer: Paid Survey Academy is an educational training programme.
            Survey availability, platform acceptance, and rewards depend on individual eligibility,
            location, and third-party research company requirements. No specific earnings are
            guaranteed.
          </p>
        </div>
      </footer>

      <StickyMobileCta heroElementId="hero-section" finalSectionId="final-conversion" />
    </div>
  );
}
