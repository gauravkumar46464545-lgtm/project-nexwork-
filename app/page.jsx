import Link from "next/link";
import { Nav, Footer } from "../components/Chrome";
import HeroVisual from "../components/HeroVisual";
import Robot from "../components/Robot";

const stats = [
  ["120+", "Projects delivered"],
  ["5M+", "Monthly media reach"],
  ["300+", "Workflows automated"],
];

const techNodes = [
  { label: "TOT", sub: "Live News", color: "border-tot/70 text-white" },
  { label: "SEO", sub: "Organic Growth", color: "border-amberbrand/70 text-amberbrand" },
  { label: "ADS", sub: "Performance", color: "border-sun/70 text-sun" },
  { label: "AI", sub: "Smart Agents", color: "border-sky/70 text-sky" },
  { label: "CRM", sub: "Lead Sync", color: "border-amberbrand/60 text-amberbrand" },
  { label: "AUTO", sub: "24/7 Pipelines", color: "border-sky/60 text-sky" },
];

export default function Home() {
  return (
    <div className="bg-[#141416] text-white min-h-screen">
      {/* Adobe-inspired crisp white top bar with small Nexwork icon + Nexwork wordmark */}
      <Nav breadcrumb="Nexwork Creative & Tech Suite" />

      <main>
        {/* MIXUP HERO PANEL: Adobe editorial split banner + Beesmart dark amber-glow futuristic aesthetic */}
        <section className="hero-texture relative overflow-hidden border-b border-amberbrand/25">
          <div className="mx-auto max-w-7xl px-4 py-16 md:py-24 grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 relative z-10">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-stone-300 mb-4">
                <span className="h-2 w-2 rounded-full bg-amberbrand" />
                <span>Welcome to</span>
                <span className="text-amberbrand font-extrabold">Nexwork</span>
              </div>

              <h1 className="font-head font-black text-4xl sm:text-5xl lg:text-[54px] leading-[1.06] tracking-tight text-white">
                Powering Media, Growth &amp;{" "}
                <span className="text-amberbrand">Intelligent Automation</span>
              </h1>

              <p className="mt-5 text-base sm:text-lg text-stone-300 leading-relaxed max-w-xl">
                Nexwork combines a fast-moving news channel, a performance-driven
                digital marketing practice, and a custom AI automation studio — so one
                unified team builds your reach, converts demand, and automates your
                operations.
              </p>

              {/* Adobe-style clean offering highlight strip */}
              <p className="mt-5 text-xs sm:text-sm text-stone-400">
                <span className="text-white font-semibold">3 Core Verticals:</span>{" "}
                Times of Today · Digital Marketing · AI Automation
              </p>

              {/* Dual CTA mix: Beesmart amber-bordered button + Adobe crisp pill CTA */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#verticals"
                  className="border border-amberbrand text-amberbrand hover:bg-amberbrand hover:text-[#141414] text-xs font-extrabold uppercase tracking-[0.18em] px-6 py-3.5 transition-colors"
                >
                  Our Capabilities
                </a>
                <Link
                  href="/ai-automation"
                  className="rounded-full bg-white text-[#141414] hover:bg-sun text-sm font-bold px-6 py-3 transition-colors"
                >
                  Explore AI Studio →
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 relative z-10">
              <HeroVisual />
            </div>
          </div>
        </section>

        {/* BEESMART-INSPIRED "WHO WE ARE!" DARK EDITORIAL SECTION */}
        <section id="about" className="bg-[#141416] py-20 border-b border-white/10">
          <div className="mx-auto max-w-7xl px-4">
            {/* Beesmart signature golden horizontal divider accent */}
            <div className="h-[2px] w-full max-w-md bg-gradient-to-r from-amberbrand via-amberbrand/50 to-transparent mb-12" />

            <div className="grid lg:grid-cols-12 gap-12 items-center">
              {/* Left Beesmart-style floating glowing capability matrix */}
              <div className="lg:col-span-5">
                <div className="relative rounded-xl bg-[#1C1A17] border border-amberbrand/20 p-6 sm:p-8 overflow-hidden">
                  <div
                    className="pointer-events-none absolute -bottom-10 -right-10 h-44 w-44 rounded-full bg-amberbrand/15 blur-2xl"
                    aria-hidden="true"
                  />
                  <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-6">
                    <span className="text-xs font-bold uppercase tracking-widest text-amberbrand">
                      Nexwork Ecosystem
                    </span>
                    <span className="text-[11px] text-stone-400">Unified Stack</span>
                  </div>

                  <div className="grid grid-cols-3 gap-3 relative z-10">
                    {techNodes.map((node) => (
                      <div
                        key={node.label}
                        className={`rounded-lg bg-[#141416]/90 border ${node.color} p-3.5 text-center shadow-lg hover:-translate-y-1 transition-transform`}
                      >
                        <div className="font-head font-black text-base tracking-wide">
                          {node.label}
                        </div>
                        <div className="text-[10px] text-stone-400 mt-1">{node.sub}</div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 rounded-lg bg-[#141416]/80 border border-white/10 px-4 py-3 flex items-center justify-between text-xs">
                    <span className="text-stone-400">Cross-vertical workflow</span>
                    <span className="font-bold text-sun">Media → Leads → AI</span>
                  </div>
                </div>
              </div>

              {/* Right "Who we are!" narrative + stats */}
              <div className="lg:col-span-7">
                <h2 className="font-head font-extrabold text-3xl md:text-4xl text-amberbrand">
                  Who we are!
                </h2>
                <p className="mt-5 text-stone-300 leading-relaxed text-base md:text-lg">
                  Nexwork brings seasoned journalists, performance marketers, and AI
                  engineers under one roof. Our vision is simple: help modern
                  organizations be seen with authority, win customers predictably, and
                  eliminate manual operational friction.
                </p>
                <p className="mt-4 text-stone-400 leading-relaxed">
                  Because all three verticals share insights and strategy, a breaking
                  story on <strong className="text-white">Times of Today</strong>{" "}
                  strengthens brand visibility,{" "}
                  <strong className="text-white">Digital Marketing</strong> turns that
                  attention into measurable leads, and{" "}
                  <strong className="text-white">AI Automation</strong> routes and
                  follows up with every enquiry around the clock.
                </p>

                <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-white/10 pt-8">
                  {stats.map(([num, label]) => (
                    <div key={label} className="border-l-2 border-amberbrand pl-4">
                      <dt className="font-head font-black text-2xl sm:text-3xl md:text-4xl text-white">
                        {num}
                      </dt>
                      <dd className="text-xs sm:text-sm text-stone-400 mt-1">{label}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* THREE CORE VERTICALS SECTION */}
        <section id="verticals" className="bg-[#191816] py-20">
          <div className="mx-auto max-w-7xl px-4">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-amberbrand">
                  Our Capabilities
                </p>
                <h2 className="font-head font-extrabold text-3xl md:text-4xl text-white mt-2">
                  Explore our three dedicated verticals
                </h2>
              </div>
              <p className="text-sm text-stone-400 max-w-md">
                Click into any vertical below to view its dedicated portal, editorial
                playbook, or live AI automation studio.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {/* Vertical 1: Times of Today */}
              <article className="bg-[#1F1D1B] border border-white/10 border-t-4 border-t-tot rounded-sm p-8 flex flex-col hover:-translate-y-1.5 hover:border-tot/60 transition-all">
                <div className="flex items-center justify-between">
                  <img
                    src="/images/tot-logo.jpg"
                    alt="Times of Today"
                    className="h-24 w-24 rounded-full object-cover ring-2 ring-tot/40"
                  />
                  <span className="rounded-full bg-tot/15 text-red-400 border border-tot/30 px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
                    News Portal
                  </span>
                </div>
                <h3 className="font-head font-bold text-2xl text-white mt-6">
                  Times of Today
                </h3>
                <p className="mt-2.5 text-sm text-stone-300 leading-relaxed flex-1">
                  Our digital news channel covering Indian politics, governance,
                  national affairs, and daily video bulletins with speed and clarity.
                </p>
                <Link
                  href="/times-of-today"
                  className="mt-7 inline-flex items-center gap-2 font-bold text-sm text-red-400 hover:text-white transition-colors"
                >
                  Explore TOT News <span aria-hidden="true">→</span>
                </Link>
              </article>

              {/* Vertical 2: Digital Marketing */}
              <article className="bg-[#1F1D1B] border border-white/10 border-t-4 border-t-amberbrand rounded-sm p-8 flex flex-col hover:-translate-y-1.5 hover:border-amberbrand/60 transition-all">
                <div className="flex items-center justify-between">
                  <svg viewBox="0 0 120 100" className="h-24 w-24" aria-hidden="true">
                    <rect x="6" y="6" width="108" height="88" rx="10" fill="#141416" stroke="#F59E0B" strokeOpacity="0.35" strokeWidth="2" />
                    <path d="M22 80V58M44 80V44M66 80V52M88 80V26" stroke="#F59E0B" strokeWidth="9" strokeLinecap="round" />
                    <path d="M20 48l24-16 22 8 26-22" stroke="#0EA5E9" strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="rounded-full bg-amberbrand/15 text-amberbrand border border-amberbrand/30 px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
                    Growth Playbook
                  </span>
                </div>
                <h3 className="font-head font-bold text-2xl text-white mt-6">
                  Digital Marketing
                </h3>
                <p className="mt-2.5 text-sm text-stone-300 leading-relaxed flex-1">
                  SEO, performance ads, content ecosystems, and KPI-led strategy
                  presented in a crisp editorial guide built for measurable growth.
                </p>
                <Link
                  href="/digital-marketing"
                  className="mt-7 inline-flex items-center gap-2 font-bold text-sm text-amberbrand hover:text-white transition-colors"
                >
                  Explore Digital Marketing <span aria-hidden="true">→</span>
                </Link>
              </article>

              {/* Vertical 3: AI Automation */}
              <article className="bg-[#131924] border border-sky/25 border-t-4 border-t-sky rounded-sm p-8 flex flex-col hover:-translate-y-1.5 hover:border-sky/70 transition-all">
                <div className="flex items-center justify-between">
                  <Robot className="h-24 w-auto" />
                  <span className="rounded-full bg-sky/15 text-sky border border-sky/30 px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
                    AI Studio
                  </span>
                </div>
                <h3 className="font-head font-bold text-2xl text-white mt-6">
                  AI Automation
                </h3>
                <p className="mt-2.5 text-sm text-slate-300 leading-relaxed flex-1">
                  Autonomous AI agents, CRM pipelines, and smart reporting workflows
                  that keep sales and customer operations running 24/7.
                </p>
                <Link
                  href="/ai-automation"
                  className="mt-7 inline-flex items-center gap-2 font-bold text-sm text-sky hover:text-sun transition-colors"
                >
                  Explore AI Automation <span aria-hidden="true">→</span>
                </Link>
              </article>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
