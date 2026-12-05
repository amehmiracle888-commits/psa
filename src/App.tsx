import { useEffect } from "react";
import {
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
    num: "01",
    title: "Understanding Paid Surveys",
    desc: "Learn what paid surveys are, why companies conduct them and how participants receive rewards.",
  },
  {
    num: "02",
    title: "Finding Legitimate Survey Websites",
    desc: "Discover how to identify genuine survey platforms and check whether they accept participants from your country.",
  },
  {
    num: "03",
    title: "Creating Your Accounts",
    desc: "Learn how to register, complete your profiles and set up your accounts properly.",
  },
  {
    num: "04",
    title: "Qualifying for More Surveys",
    desc: "Understand how survey screening works, why you sometimes get disqualified and how to avoid common mistakes.",
  },
  {
    num: "05",
    title: "Completing Surveys Correctly",
    desc: "Learn how to participate honestly, follow survey instructions and maintain good account standing.",
  },
  {
    num: "06",
    title: "Understanding Payments and Withdrawals",
    desc: "Learn about points, cash rewards, redemption requirements and the available withdrawal options on different platforms.",
  },
  {
    num: "07",
    title: "Avoiding Scams and Account Problems",
    desc: "Understand warning signs, protect your information and avoid practices that can get your accounts suspended.",
  },
];

const FAQ_ITEMS: FaqEntry[] = [
  {
    question: "Do I need previous experience?",
    answer: "No. The training is designed for beginners.",
  },
  {
    question: "Can I participate from my country?",
    answer:
      "Some international survey platforms accept participants from many countries. However, eligibility differs. The training helps you understand how to identify platforms that accept your location.",
  },
  {
    question: "Do I need a laptop?",
    answer: "No. Many survey platforms can be accessed using a smartphone.",
  },
  {
    question: "Will I qualify for every survey?",
    answer:
      "No. Survey companies have different screening requirements. You may qualify for some surveys and not others.",
  },
  {
    question: "How much can I earn?",
    answer:
      "There is no guaranteed amount. Rewards depend on available surveys, your eligibility, country, platform and time spent participating.",
  },
  {
    question: "Are all survey websites legitimate?",
    answer:
      "No. That's why learning to distinguish genuine research platforms from suspicious websites is important.",
  },
  {
    question: "Do I have to recruit people?",
    answer:
      "No. Paid Survey Academy teaches you about participating in market research surveys, not recruiting people to earn commissions.",
  },
  {
    question: "How do I access the training?",
    answer:
      "Purchase through our official Nestuge checkout page. Your course access will be provided through Nestuge according to its delivery arrangements.",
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
      {/* Compact Distraction-Free Mobile & Desktop Top Bar */}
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
              <p className="text-[11px] text-slate-300">With Surplus Obem</p>
            </div>
          </div>

          <a
            href="#solution"
            className="hidden rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:text-white sm:inline-block"
          >
            What You Will Learn
          </a>

          <div className="hidden sm:block">
            <CtaButton
              label="LEARN HOW TO GET STARTED"
              sectionId="header"
              size="md"
              fullWidthOnMobile={false}
            />
          </div>
        </div>
      </header>

      <main>
        {/* ================================================================
            SECTION 1: HERO – THE BIG PROMISE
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
                  PAID SURVEY ACADEMY • WITH SURPLUS OBEM
                </p>

                <h1 className="mt-5 text-3xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
                  You&apos;ve Tried Making Money Online.{" "}
                  <span className="text-[#FB923C]">
                    But Have You Found Anything That Actually Works for You?
                  </span>
                </h1>

                <p className="mt-5 text-base font-medium leading-relaxed text-slate-200 sm:text-lg">
                  You&apos;ve searched, registered, watched tutorials and maybe even tried a few
                  survey websites. But between unsupported countries, disqualified surveys and
                  confusing withdrawal requirements, you&apos;re still trying to figure it all out.
                </p>

                <p className="mt-4 text-lg font-semibold leading-relaxed text-white sm:text-xl">
                  Learn how legitimate international paid surveys work with Paid Survey Academy.
                </p>

                <ul className="mt-6 grid gap-3 sm:grid-cols-3">
                  {[
                    "No complicated business.",
                    "No products to sell.",
                    "No audience to build.",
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
                  <CtaButton label="LEARN HOW TO GET STARTED" sectionId="hero" />
                </div>
              </div>

              <div className="lg:col-span-5">
                <HeroComposition />
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 2: THE PROBLEM – YOU'VE BEEN LOOKING, BUT NOTHING SEEMS TO WORK
           ================================================================ */}
        <section className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <span className="inline-block rounded-full bg-[#0B1F3A]/8 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
              Sound Familiar?
            </span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#0B1F3A] sm:text-4xl">
              YOU&apos;VE PROBABLY TRIED MAKING MONEY ONLINE. SO, HOW&apos;S THAT GOING?
            </h2>

            <div className="mt-7 space-y-4 text-base leading-relaxed text-slate-700 sm:text-lg">
              <p className="font-semibold text-[#0B1F3A]">Let&apos;s be honest for a minute.</p>
              <p>You&apos;ve probably searched Google for ways to make money online.</p>
              <p>You&apos;ve watched YouTube videos promising different opportunities.</p>
              <p>
                You&apos;ve registered on websites because someone said they pay people for
                completing surveys.
              </p>

              <div className="grid gap-3 py-2 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-[#F6F8FB] p-5 text-sm leading-relaxed text-slate-700 sm:text-base">
                  Maybe you&apos;ve even spent time answering questions, only to get a message
                  saying you don&apos;t qualify.
                </div>
                <div className="rounded-2xl border border-slate-200 bg-[#F6F8FB] p-5 text-sm leading-relaxed text-slate-700 sm:text-base">
                  Or worse, you finish setting up an account and discover that the website
                  doesn&apos;t accept participants from your country.
                </div>
              </div>

              <p className="font-semibold text-[#0B1F3A]">And then there&apos;s the other problem.</p>
              <p>
                You find a website that looks promising, but you have no idea whether it&apos;s
                legitimate, how much it pays, or whether you&apos;ll ever be able to withdraw your
                rewards.
              </p>
              <p>Sound familiar?</p>
              <p>
                You&apos;re not necessarily doing anything wrong. You may simply be approaching the
                wrong platforms or misunderstanding how the survey industry works.
              </p>

              <div className="rounded-2xl border-l-4 border-[#E85D04] bg-[#F6F8FB] p-5">
                <p className="font-bold text-[#0B1F3A]">
                  The truth is that not every survey website accepts every country, not every
                  participant qualifies for every survey, and not every website deserves your time.
                </p>
              </div>

              <p className="font-semibold text-[#0B1F3A]">
                That&apos;s why knowing what you&apos;re doing matters.
              </p>
            </div>

            <div className="mt-9">
              <CtaButton label="SHOW ME A BETTER WAY" sectionId="the-problem" />
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 3: THE HIDDEN OPPORTUNITY
           ================================================================ */}
        <section className="bg-[#F6F8FB] py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <span className="inline-block rounded-full bg-[#E85D04]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#C2410C]">
              How It Works
            </span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#0B1F3A] sm:text-4xl">
              DID YOU KNOW THAT COMPANIES PAY PEOPLE TO SHARE THEIR OPINIONS?
            </h2>

            <div className="mt-7 space-y-5 text-base leading-relaxed text-slate-700 sm:text-lg">
              <p className="font-semibold text-[#0B1F3A]">Here&apos;s something interesting.</p>

              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  "Before companies introduce new products, they want to know what potential customers think.",
                  "Before changing a product, they want feedback.",
                  "Before launching an advertisement, they want to understand how people respond to it.",
                ].map((point) => (
                  <div
                    key={point}
                    className="rounded-2xl border border-slate-200 bg-white p-5 text-sm font-medium leading-relaxed text-[#0B1F3A] shadow-xs"
                  >
                    {point}
                  </div>
                ))}
              </div>

              <p>So, how do they collect these opinions?</p>
              <p className="text-xl font-bold text-[#0B1F3A]">Market research.</p>
              <p>
                Companies work with research agencies and survey platforms to ask people questions
                about products, services, shopping habits, entertainment, technology and everyday
                life.
              </p>
              <p>People who meet the research requirements can participate and receive rewards.</p>
              <p className="font-semibold text-[#0B1F3A]">That&apos;s what paid online surveys are about.</p>

              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  "You're not selling anything.",
                  "You're not recruiting anybody.",
                  "You're simply participating in market research and sharing your opinions when you qualify.",
                ].map((fact) => (
                  <div
                    key={fact}
                    className="flex items-start gap-2.5 rounded-2xl border border-slate-200 bg-white p-4 text-sm font-semibold text-[#0B1F3A]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E85D04]" />
                    <span>{fact}</span>
                  </div>
                ))}
              </div>

              <p className="font-semibold text-[#0B1F3A]">
                And yes, there are legitimate international survey platforms that accept
                participants from different countries.
              </p>

              {COURSE_PREVIEW_IMAGES.length > 0 && (
                <div className="pt-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#C2410C]">
                    Real Platform Snapshots (Links Blurred For Member Privacy)
                  </p>
                  <div className="mt-3 grid gap-5 sm:grid-cols-3">
                    {COURSE_PREVIEW_IMAGES.map((preview) => (
                      <figure
                        key={preview.id}
                        className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                      >
                        <div className="bg-slate-50 p-2">
                          <img
                            src={preview.imageUrl}
                            alt={preview.title}
                            className="h-[340px] w-full rounded-xl bg-white object-contain"
                            loading="lazy"
                          />
                        </div>
                        <figcaption className="border-t border-slate-100 p-4">
                          <p className="text-sm font-bold text-[#0B1F3A]">{preview.title}</p>
                          <p className="mt-1 text-xs leading-relaxed text-slate-600">
                            {preview.caption}
                          </p>
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-9">
              <CtaButton
                label="I WANT TO LEARN ABOUT THESE PLATFORMS"
                sectionId="hidden-opportunity"
              />
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 4: THE INTERNATIONAL OPPORTUNITY
           ================================================================ */}
        <section className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#0B1F3A]/8 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
              <Globe2 className="h-3.5 w-3.5 text-[#E85D04]" />
              Location &amp; Eligibility
            </div>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#0B1F3A] sm:text-4xl">
              YOU DON&apos;T NECESSARILY HAVE TO LIVE IN EUROPE TO PARTICIPATE IN INTERNATIONAL
              SURVEYS.
            </h2>

            <div className="mt-7 space-y-5 text-base leading-relaxed text-slate-700 sm:text-lg">
              <p>
                Perhaps you&apos;ve heard of companies in the UK, Germany, France and other European
                countries conducting paid market research.
              </p>
              <p>You might assume these opportunities are only available to people who live there.</p>
              <p className="font-semibold text-[#0B1F3A]">That&apos;s not always the case.</p>
              <p>Some international survey platforms accept participants from other countries.</p>
              <p className="font-semibold text-[#0B1F3A]">
                The important thing is knowing which ones accept your location.
              </p>

              <div className="rounded-2xl border border-slate-200 bg-[#F6F8FB] p-6 space-y-3">
                <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                  For example, a platform available to someone in the UK might not accept someone in
                  Nigeria. Another platform might accept both.
                </p>
                <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                  Even within the same platform, available surveys can differ depending on your
                  country, age, interests and other demographic requirements.
                </p>
              </div>

              <p>This is why randomly registering on every survey website isn&apos;t a good strategy.</p>

              <ul className="space-y-2.5">
                {[
                  "You need to know where to look.",
                  "You need to understand eligibility.",
                  "And you need to know how the different platforms work before investing your time.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 font-medium text-[#0B1F3A]">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#E85D04]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="font-semibold text-[#0B1F3A]">
                That&apos;s what we teach at Paid Survey Academy.
              </p>
            </div>

            <div className="mt-9">
              <CtaButton
                label="HELP ME FIND THE RIGHT PLATFORMS"
                sectionId="international-opportunity"
              />
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 5: THE TRUST ISSUE
           ================================================================ */}
        <section className="bg-[#0B1F3A] py-16 text-white sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E85D04]/40 bg-[#E85D04]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FDBA74]">
              <ShieldAlert className="h-3.5 w-3.5 text-[#FB923C]" />
              Honest Reality
            </div>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
              AND BEFORE YOU ASK... NO, THIS ISN&apos;T ANOTHER GET-RICH-QUICK SCHEME.
            </h2>

            <div className="mt-7 space-y-4 text-base leading-relaxed text-slate-200 sm:text-lg">
              <p className="font-semibold text-white">We understand.</p>
              <p>
                You&apos;ve probably seen enough online money-making promises to become suspicious
                of almost everything.
              </p>

              <div className="grid gap-3 py-2 sm:grid-cols-3">
                {[
                  "Someone promises you $100 daily.",
                  "Another person shows you a screenshot of a huge withdrawal.",
                  "Someone else tells you to pay money before you can start earning.",
                ].map((hype) => (
                  <div
                    key={hype}
                    className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200"
                  >
                    {hype}
                  </div>
                ))}
              </div>

              <p>And somehow, everybody seems to have discovered a secret nobody else knows.</p>
              <p className="font-semibold text-[#FDBA74]">Let&apos;s make something clear.</p>
              <p>
                Paid online surveys are a genuine market research activity. But that doesn&apos;t
                mean every website advertising paid surveys is legitimate.
              </p>

              <div className="space-y-2 rounded-2xl border border-white/15 bg-white/5 p-5 text-sm sm:text-base">
                <p>Some platforms are genuine. Some are not.</p>
                <p>Some offer cash payments. Others offer points or gift cards.</p>
                <p>Some accept your country. Others don&apos;t.</p>
                <p>And even on legitimate platforms, you won&apos;t qualify for every survey.</p>
              </div>

              <p>
                At Paid Survey Academy, we don&apos;t teach you to believe every promise you see
                online.
              </p>
              <p>
                We teach you how the system works, how to identify legitimate opportunities and how
                to avoid common mistakes.
              </p>

              <div className="flex items-start gap-3 rounded-2xl border border-[#E85D04]/40 bg-[#E85D04]/10 p-5 text-sm font-semibold text-white sm:text-base">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#FB923C]" />
                <span>
                  No fake earnings screenshots. No guaranteed income claims. No pretending that
                  every survey is available to everybody. Just practical knowledge.
                </span>
              </div>
            </div>

            <div className="mt-9">
              <CtaButton label="I'D RATHER LEARN THE RIGHT WAY" sectionId="trust-issue" />
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 6: THE TIME AND CONVENIENCE ANGLE
           ================================================================ */}
        <section className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#0B1F3A]/8 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
              <Clock className="h-3.5 w-3.5 text-[#E85D04]" />
              Flexible Learning
            </div>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#0B1F3A] sm:text-4xl">
              YOU ALREADY HAVE A SMARTPHONE. YOU ALREADY USE THE INTERNET. WHY NOT LEARN SOMETHING
              NEW?
            </h2>

            <div className="mt-7 space-y-5 text-base leading-relaxed text-slate-700 sm:text-lg">
              <p className="font-semibold text-[#0B1F3A]">
                Think about how much time you spend on your phone.
              </p>

              <div className="flex flex-wrap gap-2.5">
                {[
                  "Scrolling through social media.",
                  "Watching videos.",
                  "Reading posts.",
                  "Chatting with friends.",
                ].map((habit) => (
                  <span
                    key={habit}
                    className="rounded-xl border border-slate-200 bg-[#F6F8FB] px-4 py-2 text-sm font-medium text-[#0B1F3A]"
                  >
                    {habit}
                  </span>
                ))}
              </div>

              <p>There&apos;s nothing wrong with enjoying your free time.</p>
              <p className="font-semibold text-[#0B1F3A]">
                But what if you could use some of that time to explore legitimate online survey
                opportunities?
              </p>
              <p>Many surveys can be completed using a smartphone.</p>
              <p>
                You can check for available opportunities, participate when you&apos;re eligible and
                complete surveys at your convenience.
              </p>

              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  "You don't need to be a programmer.",
                  "You don't need to be an influencer.",
                  "You don't need to own an expensive computer.",
                ].map((line) => (
                  <div
                    key={line}
                    className="rounded-2xl border border-slate-200 bg-[#F6F8FB] p-5 text-sm font-semibold text-[#0B1F3A]"
                  >
                    {line}
                  </div>
                ))}
              </div>

              <p>You simply need to understand how to get started.</p>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                Of course, available surveys and rewards vary, and this isn&apos;t a replacement for
                guaranteed employment. But it&apos;s another online opportunity worth understanding.
              </p>
            </div>

            <div className="mt-9">
              <CtaButton label="I'M READY TO GET STARTED" sectionId="time-convenience" />
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 7: INTRODUCING PAID SURVEY ACADEMY
           ================================================================ */}
        <section id="solution" className="bg-[#F6F8FB] py-16 sm:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#E85D04]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#C2410C]">
                <BookOpen className="h-3.5 w-3.5" />
                Meet Paid Survey Academy (PSA)
              </span>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#0B1F3A] sm:text-4xl">
                SO, INSTEAD OF FIGURING EVERYTHING OUT THE HARD WAY, WE&apos;VE PUT TOGETHER A
                TRAINING THAT SHOWS YOU HOW IT WORKS.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-700 sm:text-lg">
                Meet Paid Survey Academy (PSA). A beginner-friendly training programme created to
                help you understand international paid surveys from registration to rewards.
              </p>
              <p className="mt-3 text-base leading-relaxed text-slate-700 sm:text-lg">
                Rather than jumping between random videos, outdated tutorials and websites that may
                not even accept your country, you get structured guidance in one place.
              </p>
              <p className="mt-3 text-base font-semibold text-[#0B1F3A] sm:text-lg">
                Inside the academy, we take you through the process step by step.
              </p>
            </div>

            <h3 className="mt-12 text-center text-sm font-extrabold uppercase tracking-widest text-[#C2410C]">
              WHAT YOU WILL LEARN
            </h3>

            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {CURRICULUM_MODULES.map((mod) => (
                <div
                  key={mod.num}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-[#E85D04]/40 hover:shadow-md"
                >
                  <div>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#0B1F3A] text-sm font-extrabold text-white">
                      {mod.num}
                    </span>
                    <h4 className="mt-4 text-lg font-bold text-[#0B1F3A]">{mod.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{mod.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-11 flex justify-center">
              <CtaButton label="YES, I WANT ACCESS TO PSA" sectionId="solution" />
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 8: WHO IS THIS FOR?
           ================================================================ */}
        <section className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#0B1F3A]/8 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
                  <Users className="h-3.5 w-3.5 text-[#E85D04]" />
                  Who Is This For?
                </div>
                <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl">
                  YOU DON&apos;T NEED TO BE A TECH EXPERT TO LEARN THIS.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-700 sm:text-lg">
                  Paid Survey Academy is designed for ordinary people who want to understand how
                  international paid surveys work.
                </p>
                <p className="mt-4 text-base leading-relaxed text-slate-700 sm:text-lg">
                  Whether you&apos;re a student, graduate, employee, freelancer, stay-at-home
                  parent or simply someone curious about online opportunities, you can start
                  learning.
                </p>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-[#F6F8FB] p-7 shadow-sm lg:col-span-5">
                <h3 className="text-xl font-extrabold text-[#0B1F3A]">All you need is:</h3>
                <div className="mt-5 space-y-3">
                  <div className="flex items-center gap-3 rounded-xl bg-white p-3.5 ring-1 ring-slate-200">
                    <Smartphone className="h-5 w-5 text-[#E85D04]" />
                    <span className="text-sm font-medium text-[#0B1F3A]">
                      A smartphone or computer.
                    </span>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl bg-white p-3.5 ring-1 ring-slate-200">
                    <Laptop className="h-5 w-5 text-[#0B1F3A]" />
                    <span className="text-sm font-medium text-[#0B1F3A]">
                      An internet connection.
                    </span>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl bg-white p-3.5 ring-1 ring-slate-200">
                    <Clock className="h-5 w-5 text-[#E85D04]" />
                    <span className="text-sm font-medium text-[#0B1F3A]">Some free time.</span>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl bg-white p-3.5 ring-1 ring-slate-200">
                    <GraduationCap className="h-5 w-5 text-[#0B1F3A]" />
                    <span className="text-sm font-medium text-[#0B1F3A]">
                      A willingness to learn.
                    </span>
                  </div>
                </div>
                <p className="mt-5 text-sm font-semibold text-[#0B1F3A]">
                  No previous survey experience is required.
                </p>
                <div className="mt-6">
                  <CtaButton label="LET ME GET STARTED" sectionId="who-is-this-for" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 9: MEET YOUR INSTRUCTOR
           ================================================================ */}
        <InstructorSection />

        {/* ================================================================
            SECTION 10: STUDENT EXPERIENCES
           ================================================================ */}
        <TestimonialsSection />

        {/* ================================================================
            SECTION 11: FREQUENTLY ASKED QUESTIONS
           ================================================================ */}
        <section className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <span className="inline-block rounded-full bg-[#0B1F3A]/8 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
                Questions &amp; Answers
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl">
                FREQUENTLY ASKED QUESTIONS
              </h2>
            </div>

            <div className="mt-10">
              <FaqAccordion items={FAQ_ITEMS} />
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 12: FINAL SALES CLOSE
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
              PAID SURVEY ACADEMY
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
              YOU&apos;VE PROBABLY SPENT ENOUGH TIME SEARCHING FOR WAYS TO EARN ONLINE. MAYBE
              IT&apos;S TIME TO ACTUALLY LEARN ONE.
            </h2>

            <div className="mt-8 grid gap-3 text-left sm:grid-cols-2">
              {[
                "You now understand what paid surveys are.",
                "You know why international companies conduct them.",
                "You know that legitimate opportunities exist, but also that not every platform accepts every country.",
                "And you understand why knowing where to look and how to participate matters.",
              ].map((summary) => (
                <div
                  key={summary}
                  className="flex items-start gap-2.5 rounded-xl border border-white/15 bg-white/5 px-4 py-3.5 text-sm font-medium text-white"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FB923C]" />
                  <span>{summary}</span>
                </div>
              ))}
            </div>

            <div className="mt-7 space-y-3 text-base leading-relaxed text-slate-200 sm:text-lg">
              <p className="font-semibold text-white">
                The next step is learning how to navigate the process properly.
              </p>
              <p>That&apos;s what Paid Survey Academy is here for.</p>
              <p>
                Stop jumping from one random tutorial to another. Get structured training and
                understand the process from beginning to end.
              </p>
            </div>

            <div className="mt-8 flex justify-center">
              <CtaButton
                label="GET STARTED WITH PAID SURVEY ACADEMY"
                sectionId="final-conversion"
              />
            </div>

            <p className="mt-5 text-sm text-slate-300">
              Learn at your own pace. Start with the basics. Explore opportunities that are
              available to your location.
            </p>
            <p className="mt-3 text-xs font-bold tracking-widest text-[#FDBA74] uppercase">
              PAID SURVEY ACADEMY — With Surplus Obem.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#08172B] px-4 py-8 text-center text-xs text-slate-400">
        <div className="mx-auto max-w-5xl space-y-2">
          <p className="font-semibold text-slate-200">
            &copy; {new Date().getFullYear()} Paid Survey Academy (PSA) • With Surplus Obem. All
            rights reserved.
          </p>
          <p className="mx-auto max-w-2xl leading-relaxed text-slate-400">
            Educational Disclaimer: Paid Survey Academy is an educational training programme.
            Survey availability, platform eligibility, and rewards depend on individual profile,
            country/location, and third-party research company requirements. No specific earnings
            are guaranteed.
          </p>
        </div>
      </footer>

      <StickyMobileCta heroElementId="hero-section" finalSectionId="final-conversion" />
    </div>
  );
}
