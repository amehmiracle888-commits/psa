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
    title: "Understanding Paid Surveys",
    desc: "What the industry is, how market research works and how survey companies reward participants.",
  },
  {
    num: "2",
    title: "Finding Legitimate Platforms",
    desc: "How to research survey websites, understand their eligibility requirements and identify platforms that accept Nigerians.",
  },
  {
    num: "3",
    title: "Account Registration",
    desc: "How to create your accounts and complete your profiles correctly.",
  },
  {
    num: "4",
    title: "Qualifying for Surveys",
    desc: "Understanding screening questions, demographics and why some surveys may not be available to you.",
  },
  {
    num: "5",
    title: "Completing Surveys",
    desc: "How to participate properly, avoid common mistakes and maintain good account standing.",
  },
  {
    num: "6",
    title: "Rewards and Withdrawals",
    desc: "Understanding different reward systems, payment methods, minimum withdrawal requirements and how to redeem eligible rewards.",
  },
  {
    num: "7",
    title: "Avoiding Scams",
    desc: "How to recognise suspicious platforms, protect your information and avoid activities that can get your accounts suspended.",
  },
];

const FAQ_ITEMS: FaqEntry[] = [
  {
    question: "Do I need previous experience?",
    answer:
      "No. The training is designed for beginners. You don't need previous paid survey experience to understand and follow the lessons.",
  },
  {
    question: "Can I participate from Nigeria?",
    answer:
      "Yes, there are international survey platforms that accept Nigerian participants. However, eligibility differs between platforms, and not every platform or survey is available in Nigeria.",
  },
  {
    question: "Do I need a laptop?",
    answer:
      "No. A smartphone and internet connection are sufficient for learning and participating in many survey platforms.",
  },
  {
    question: "Do I have to pay to join survey websites?",
    answer:
      "Legitimate survey platforms generally do not require you to purchase a course or pay a registration fee to participate. Be cautious of websites demanding money to release supposed earnings.",
  },
  {
    question: "How much can I earn?",
    answer:
      "Earnings vary depending on the platform, available surveys, your eligibility, location and time spent participating. We do not guarantee a particular income.",
  },
  {
    question: "Will I qualify for every survey?",
    answer:
      "No. Survey companies screen participants based on their research requirements. You may qualify for some surveys and be screened out of others.",
  },
  {
    question: "How do I receive my rewards?",
    answer:
      "Payment methods vary by platform. The training explains how to understand available reward and withdrawal options before investing your time.",
  },
  {
    question: "Is this a referral or investment programme?",
    answer:
      "No. Paid Survey Academy is an educational training programme. You are learning about participating in market research opportunities, not investing money for returns or recruiting people to earn commissions.",
  },
  {
    question: "How do I access the course?",
    answer:
      "Once you purchase through the official checkout link, you'll receive access according to the course delivery arrangements on Nestuge.",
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
              <p className="text-[11px] text-slate-300">By Surplus Obem</p>
            </div>
          </div>

          <a
            href="#solution"
            className="hidden rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:text-white sm:inline-block"
          >
            Course Outline
          </a>

          <div className="hidden sm:block">
            <CtaButton
              label="START LEARNING"
              sectionId="header"
              size="md"
              fullWidthOnMobile={false}
            />
          </div>
        </div>
      </header>

      <main>
        {/* ================================================================
            SECTION 1: HERO – IMMEDIATE ATTENTION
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

                <h1 className="mt-5 text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl">
                  WHAT IF YOUR OPINION COULD ACTUALLY EARN YOU{" "}
                  <span className="text-[#FB923C]">MONEY?</span>
                </h1>

                <p className="mt-5 text-lg font-medium leading-relaxed text-slate-100 sm:text-xl">
                  Discover how ordinary people can participate in international paid surveys and earn
                  rewards for sharing their opinions.
                </p>

                <p className="mt-4 text-base leading-relaxed text-slate-300">
                  Learn how to find legitimate survey platforms, set up your accounts and
                  participate in international market research opportunities, right from Nigeria.
                </p>

                {/* Three short highlights */}
                <ul className="mt-6 grid gap-3 sm:grid-cols-3">
                  {[
                    "Beginner-friendly training.",
                    "Learn with your smartphone.",
                    "No previous experience required.",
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
                  <CtaButton
                    label="I WANT TO START LEARNING"
                    sectionId="hero"
                  />
                  <p className="mt-3 text-xs leading-relaxed text-slate-300 sm:text-sm">
                    Learn at your own pace. No unrealistic income promises. Just practical
                    knowledge.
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
            SECTION 2: EMOTIONAL ANGLE ONE – THE ECONOMIC REALITY
           ================================================================ */}
        <section className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <span className="inline-block rounded-full bg-[#0B1F3A]/8 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
              The Reality Check
            </span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#0B1F3A] sm:text-4xl">
              LET&apos;S BE HONEST. MAKING EXTRA MONEY ISN&apos;T AS EASY AS IT USED TO BE.
            </h2>

            <div className="mt-7 space-y-5 text-base leading-relaxed text-slate-700 sm:text-lg">
              <p>
                You wake up, go about your daily activities, handle your responsibilities and
                somehow the month still has a way of reminding you that there is more to do.
              </p>
              <p>
                And while everyone seems to be talking about making money online, finding something
                genuine and practical can feel like searching for a needle in a haystack.
              </p>
              <p>You&apos;ve probably seen countless promises.</p>
              <p>
                Some require you to invest money. Others want you to recruit people. Some sound so
                good that you already know there&apos;s probably a catch.
              </p>
              <p className="rounded-2xl border-l-4 border-[#E85D04] bg-[#F6F8FB] p-5 font-semibold text-[#0B1F3A]">
                But what if you could learn about a completely different online earning model? One
                where companies conduct market research, ask consumers questions and reward eligible
                participants for sharing their opinions?
              </p>
              <p>That&apos;s what paid online surveys are about.</p>
              <p>
                International brands need consumer feedback. Research companies help them collect
                that information, and survey participants can receive rewards for completing eligible
                surveys.
              </p>
              <p>It&apos;s an opportunity worth understanding.</p>
              <p>
                You don&apos;t have to abandon your job, business or education. You can simply learn
                how this industry works and explore it in your spare time.
              </p>
            </div>

            <div className="mt-9">
              <CtaButton label="SHOW ME HOW IT WORKS" sectionId="economic-reality" />
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 3: EMOTIONAL ANGLE TWO – THE HIDDEN OPPORTUNITY
           ================================================================ */}
        <section className="bg-[#F6F8FB] py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <span className="inline-block rounded-full bg-[#E85D04]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#C2410C]">
              How Market Research Works
            </span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#0B1F3A] sm:text-4xl">
              YES, THERE ARE COMPANIES THAT PAY PEOPLE FOR ANSWERING QUESTIONS.
            </h2>

            <div className="mt-7 space-y-5 text-base leading-relaxed text-slate-700 sm:text-lg">
              <p>It sounds almost too simple, doesn&apos;t it?</p>
              <p>But think about it.</p>

              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  "Before a company launches a new product, it wants to know what consumers think.",
                  "Before a brand changes its packaging, it wants feedback.",
                  "Before businesses introduce new services, they need to understand what people actually want.",
                ].map((point) => (
                  <div
                    key={point}
                    className="rounded-2xl border border-slate-200 bg-white p-5 text-sm font-medium leading-relaxed text-[#0B1F3A] shadow-xs"
                  >
                    {point}
                  </div>
                ))}
              </div>

              <p>Where do they get these opinions?</p>
              <p className="text-xl font-bold text-[#0B1F3A]">Market research.</p>
              <p>And one way they collect this information is through online surveys.</p>
              <p>
                Participants answer questions about everyday products, shopping habits, technology,
                entertainment, food, lifestyle and many other subjects.
              </p>
              <p>
                In return, eligible participants may receive cash payments, points or other rewards,
                depending on the platform.
              </p>
              <p className="font-semibold text-[#0B1F3A]">Now here&apos;s the interesting part.</p>
              <p>
                You don&apos;t necessarily have to live in Europe to explore international survey
                opportunities.
              </p>
              <p>
                Some international platforms accept participants from other countries, including
                Nigeria, although eligibility varies from platform to platform.
              </p>
              <p>
                The challenge is knowing where to look, which platforms are legitimate and how to
                get started correctly.
              </p>
              <p className="font-semibold text-[#0B1F3A]">
                That&apos;s exactly what Paid Survey Academy is designed to teach.
              </p>
            </div>

            <div className="mt-9">
              <CtaButton label="I WANT ACCESS TO THE TRAINING" sectionId="hidden-opportunity" />
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 4: EMOTIONAL ANGLE THREE – INTERNATIONAL OPPORTUNITIES
           ================================================================ */}
        <section className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#0B1F3A]/8 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
              <Globe2 className="h-3.5 w-3.5 text-[#E85D04]" />
              Global Reach From Home
            </div>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#0B1F3A] sm:text-4xl">
              THE INTERNET HAS MADE THE WORLD A MUCH SMALLER PLACE. TAKE ADVANTAGE OF IT.
            </h2>

            <div className="mt-7 space-y-5 text-base leading-relaxed text-slate-700 sm:text-lg">
              <p>
                Imagine being able to explore opportunities offered by international research
                companies without having to relocate to another country.
              </p>
              <p>That&apos;s one of the interesting things about the digital economy.</p>
              <p>
                Today, companies in different parts of the world use online platforms to communicate
                with consumers, collect feedback and conduct market research.
              </p>
              <p>
                Some of these platforms offer opportunities to eligible participants outside their
                home countries.
              </p>
              <p>
                Paid Survey Academy helps you understand how to identify these opportunities and
                participate where your location and profile qualify.
              </p>

              <div className="rounded-2xl border border-slate-200 bg-[#F6F8FB] p-6 sm:p-7">
                <p className="text-base font-bold text-[#0B1F3A]">You will learn about:</p>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {[
                    "International survey platforms.",
                    "Platforms with Nigerian eligibility.",
                    "European market research opportunities.",
                    "Survey registration and account setup.",
                    "Available reward and withdrawal methods.",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-[#0B1F3A] sm:text-base">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#E85D04]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/80 p-5 text-sm leading-relaxed text-slate-800 sm:text-base">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#C2410C]" />
                <div>
                  <p className="font-semibold text-[#0B1F3A]">
                    Let&apos;s be clear: not every international platform accepts Nigerians, and
                    survey availability is never guaranteed.
                  </p>
                  <p className="mt-1">
                    Our goal is to help you understand the landscape, avoid unnecessary mistakes and
                    make informed decisions.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-9">
              <CtaButton
                label="HELP ME EXPLORE GLOBAL SURVEY OPPORTUNITIES"
                sectionId="international-opportunities"
              />
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 5: EMOTIONAL ANGLE FOUR – TRUST AND SCEPTICISM
           ================================================================ */}
        <section className="bg-[#0B1F3A] py-16 text-white sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E85D04]/40 bg-[#E85D04]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FDBA74]">
              <ShieldAlert className="h-3.5 w-3.5 text-[#FB923C]" />
              Honest Transparency
            </div>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
              ANOTHER ONLINE MONEY-MAKING OPPORTUNITY? WE UNDERSTAND YOUR SCEPTICISM.
            </h2>

            <div className="mt-7 space-y-5 text-base leading-relaxed text-slate-200 sm:text-lg">
              <p className="font-semibold text-white">And honestly, you should be careful.</p>
              <p>
                The internet is full of people promising ridiculous amounts of money for doing
                almost nothing.
              </p>
              <p>
                You&apos;ve seen investment schemes, fake platforms, referral traps and screenshots
                that look like somebody just won the lottery.
              </p>
              <p className="font-semibold text-[#FDBA74]">
                That&apos;s why we want to approach this differently.
              </p>
              <p>Paid Survey Academy is built around education.</p>
              <p>
                We teach you how the paid survey industry works, how to identify legitimate research
                platforms, what to look out for when registering and how to avoid common mistakes.
              </p>

              <div className="grid gap-3 rounded-2xl border border-white/15 bg-white/5 p-6">
                {[
                  "We don't promise that you'll earn a particular amount every day.",
                  "We don't promise that every survey will accept you.",
                  "We don't tell you to fake your location or misrepresent your identity.",
                ].map((promise) => (
                  <p key={promise} className="flex items-start gap-2.5 text-sm font-medium text-white sm:text-base">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#FB923C]" />
                    <span>{promise}</span>
                  </p>
                ))}
              </div>

              <p>
                Instead, we help you understand the process so you can make informed decisions.
              </p>
              <p className="font-semibold text-white">
                Because learning how something works is always better than blindly jumping into it.
              </p>
            </div>

            <div className="mt-9">
              <CtaButton label="LET ME LEARN THE RIGHT WAY" sectionId="trust-scepticism" />
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 6: EMOTIONAL ANGLE FIVE – TIME AND CONVENIENCE
           ================================================================ */}
        <section className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#0B1F3A]/8 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
              <Clock className="h-3.5 w-3.5 text-[#E85D04]" />
              On Your Schedule
            </div>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#0B1F3A] sm:text-4xl">
              YOU ALREADY SPEND HOURS ON YOUR PHONE. WHY NOT LEARN SOMETHING USEFUL?
            </h2>

            <div className="mt-7 space-y-5 text-base leading-relaxed text-slate-700 sm:text-lg">
              <p>Think about it.</p>
              <p>
                How much time do you spend scrolling through social media, watching videos,
                chatting and browsing the internet?
              </p>
              <p>Nothing wrong with enjoying yourself.</p>
              <p>
                But imagine using a little portion of that free time to explore something
                productive.
              </p>
              <p>
                Paid surveys are generally flexible. You can check available opportunities,
                participate when eligible and complete surveys at your convenience.
              </p>

              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  "You don't need to become a programmer.",
                  "You don't need to be an influencer.",
                  "You don't need to own an expensive laptop.",
                ].map((line) => (
                  <div
                    key={line}
                    className="rounded-2xl border border-slate-200 bg-[#F6F8FB] p-5 text-sm font-semibold text-[#0B1F3A]"
                  >
                    {line}
                  </div>
                ))}
              </div>

              <p>You can learn the process using your smartphone and an internet connection.</p>
              <p className="font-semibold text-[#0B1F3A]">And the best part?</p>
              <p className="text-xl font-bold text-[#0B1F3A]">You can learn at your own pace.</p>
            </div>

            <div className="mt-9">
              <CtaButton label="YES, I'M READY TO GET STARTED" sectionId="time-convenience" />
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 7: INTRODUCING THE SOLUTION
           ================================================================ */}
        <section id="solution" className="bg-[#F6F8FB] py-16 sm:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#E85D04]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#C2410C]">
                <BookOpen className="h-3.5 w-3.5" />
                The Training Programme
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-5xl">
                MEET PAID SURVEY ACADEMY.
              </h2>
              <p className="mt-4 text-lg font-medium leading-relaxed text-slate-700 sm:text-xl">
                Everything you need to understand how international paid surveys work, brought
                together in one beginner-friendly training programme.
              </p>
            </div>

            <div className="mx-auto mt-8 max-w-3xl space-y-4 text-center text-base leading-relaxed text-slate-700 sm:text-lg">
              <p>
                Instead of spending weeks jumping from one random YouTube video to another, trying
                to figure out which survey websites are genuine, where to register and how
                everything works, we have organised the learning process into a structured training
                programme.
              </p>
              <p className="font-semibold text-[#0B1F3A]">
                Paid Survey Academy gives you practical guidance to help you get started.
              </p>
              <p className="text-sm font-bold uppercase tracking-wider text-[#C2410C]">
                Inside the academy, you&apos;ll learn:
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

            {/* Optional Course Screenshots / Preview Images Placeholder */}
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

            <div className="mt-11 flex justify-center">
              <CtaButton label="GET ACCESS TO PAID SURVEY ACADEMY" sectionId="solution" />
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
                  Who It Is Built For
                </div>
                <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl">
                  YOU DON&apos;T NEED TO BE AN EXPERT TO GET STARTED.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-700 sm:text-lg">
                  Paid Survey Academy is designed for beginners and people who want to understand
                  international paid survey opportunities.
                </p>
                <p className="mt-4 text-base font-bold text-[#0B1F3A]">It may be suitable for:</p>
                <ul className="mt-4 space-y-3">
                  {[
                    "Students looking to explore extra earning opportunities.",
                    "Graduates exploring online opportunities.",
                    "Workers interested in supplementary income.",
                    "Stay-at-home parents with available free time.",
                    "Anyone curious about legitimate international paid surveys.",
                  ].map((who) => (
                    <li
                      key={who}
                      className="flex items-start gap-3 text-base text-slate-700"
                    >
                      <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#E85D04]" />
                      <span>{who}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-[#F6F8FB] p-7 shadow-sm lg:col-span-5">
                <h3 className="text-xl font-extrabold text-[#0B1F3A]">What do you need?</h3>
                <p className="mt-3 text-base leading-relaxed text-slate-700">
                  A smartphone or computer, an internet connection, some free time and the
                  willingness to learn.
                </p>
                <div className="mt-5 space-y-3">
                  <div className="flex items-center gap-3 rounded-xl bg-white p-3.5 ring-1 ring-slate-200">
                    <Smartphone className="h-5 w-5 text-[#E85D04]" />
                    <span className="text-sm font-medium text-[#0B1F3A]">
                      Smartphone or computer
                    </span>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl bg-white p-3.5 ring-1 ring-slate-200">
                    <Laptop className="h-5 w-5 text-[#0B1F3A]" />
                    <span className="text-sm font-medium text-[#0B1F3A]">
                      Reliable internet connection
                    </span>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl bg-white p-3.5 ring-1 ring-slate-200">
                    <GraduationCap className="h-5 w-5 text-[#E85D04]" />
                    <span className="text-sm font-medium text-[#0B1F3A]">
                      No previous survey experience needed
                    </span>
                  </div>
                </div>
                <p className="mt-5 text-sm font-semibold text-[#0B1F3A]">
                  You don&apos;t need previous survey experience.
                </p>
                <div className="mt-6">
                  <CtaButton label="I'M READY TO LEARN" sectionId="who-is-this-for" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 9: INSTRUCTOR INTRODUCTION
           ================================================================ */}
        <InstructorSection />

        {/* ================================================================
            SECTION 10: STUDENT TESTIMONIALS
           ================================================================ */}
        <TestimonialsSection />

        {/* ================================================================
            SECTION 11: OBJECTION HANDLING / FAQ
           ================================================================ */}
        <section className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <span className="inline-block rounded-full bg-[#0B1F3A]/8 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
                Frequently Asked Questions
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl">
                YOU PROBABLY HAVE A FEW QUESTIONS.
              </h2>
            </div>

            <div className="mt-10">
              <FaqAccordion items={FAQ_ITEMS} />
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 12: FINAL CONVERSION SECTION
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
              Your Next Step
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
              YOU&apos;VE LEARNED ABOUT THE OPPORTUNITY. NOW IT&apos;S TIME TO LEARN HOW IT WORKS.
            </h2>

            <div className="mt-7 space-y-4 text-base leading-relaxed text-slate-200 sm:text-lg">
              <p>
                You can continue searching randomly across the internet, trying to piece everything
                together yourself.
              </p>
              <p>
                Or you can follow a structured learning experience designed to help you understand
                the world of international paid surveys.
              </p>
            </div>

            <div className="mt-8 grid gap-3 text-left sm:grid-cols-2">
              {[
                "Learn where to look.",
                "Understand how to register.",
                "Know what to avoid.",
                "Discover how to participate.",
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

            <p className="mt-7 text-base font-medium text-slate-200 sm:text-lg">
              All through Paid Survey Academy.
            </p>
            <p className="mt-2 text-lg font-bold text-white">Your next step is simple.</p>

            <div className="mt-8 flex justify-center">
              <CtaButton
                label="GET STARTED WITH PAID SURVEY ACADEMY"
                sectionId="final-conversion"
              />
            </div>

            <p className="mt-4 text-xs text-slate-300 sm:text-sm">
              Beginner-friendly training. Learn at your own pace. No guaranteed income claims.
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
