import Link from "next/link";
import { NexworkBrand } from "../../components/Chrome";
import Toc from "./Toc";

const nav = [
  "SEO",
  "Paid Ads",
  "Social Media",
  "Content",
  "Analytics",
  "Case Studies",
  "Resources",
];
const top = [
  "How to audit your site’s SEO",
  "Paid ads budget basics",
  "Reading your funnel",
  "Content calendars that work",
];
const sections = [
  [
    "what",
    "What Is Digital Marketing?",
    "Digital marketing is the practice of promoting a business through online channels: search engines, social platforms, email, websites and paid media. Unlike traditional advertising, every click, view and sale can be measured, which lets teams improve results week by week.",
  ],
  [
    "approach",
    "How Nexwork Approaches Growth",
    "We start from the business goal, not the channel. We map the customer journey, pick the few channels that matter, launch fast, then review the numbers every week and move budget to what works.",
  ],
  ["channels", "Digital Marketing Channels", "CHANNELS"],
  ["kpis", "Key Performance Indicators (KPIs)", "KPIS"],
  ["cases", "Case Studies", "CASES"],
  ["start", "Get Started", "CTA"],
];
const channels = [
  [
    "Search Engine Optimization",
    "Technical fixes, content and links that earn steady organic traffic.",
  ],
  [
    "Performance Marketing",
    "Search and social ads tied to cost per lead and return on ad spend.",
  ],
  [
    "Social Media",
    "Community and campaigns on the platforms your customers use.",
  ],
  [
    "Content Marketing",
    "Guides, videos and newsletters that build trust before the sale.",
  ],
];
const kpis = [
  ["Traffic", "Visitors by source"],
  ["Conversion rate", "Visitors who take action"],
  ["CAC", "Cost to win a customer"],
  ["ROAS", "Revenue per ad rupee"],
  ["LTV", "Lifetime customer value"],
];

export default function DM() {
  return (
    <div className="bg-white font-body text-slate-900 min-h-screen">
      <div className="border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/" className="hover:opacity-90 transition-opacity">
              <NexworkBrand />
            </Link>
            <span className="hidden sm:inline-block h-5 w-px bg-slate-200" aria-hidden="true" />
            <span className="hidden sm:inline-block font-head font-bold text-sm text-sky-deep">
              Digital Marketing
            </span>
          </div>

          <div className="flex items-center gap-4 text-sm">
            <Link href="/" className="hidden md:inline-block text-slate-600 hover:text-slate-900">
              Home
            </Link>
            <a href="#start" className="hidden sm:block text-slate-700 hover:underline">
              Newsletters
            </a>
            <a
              href="#start"
              className="rounded-full bg-[#0B2A5B] text-white text-xs font-bold px-5 py-2.5 hover:bg-sky-deep transition-colors"
            >
              Get Strategy
            </a>
          </div>
        </div>
      </div>

      <nav className="border-b bg-slate-50">
        <ul className="mx-auto max-w-7xl px-4 flex gap-6 overflow-x-auto text-xs font-bold tracking-wide uppercase">
          {nav.map((n) => (
            <li key={n}>
              <a href="#channels" className="block py-3 hover:text-sky-deep whitespace-nowrap">
                {n}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mx-auto max-w-7xl px-4 mt-5">
        <div className="border flex items-center gap-3 px-4 py-2 text-sm overflow-x-auto whitespace-nowrap">
          <span className="text-sky-deep font-bold">Top Stories</span>
          {top.map((t) => (
            <span key={t} className="flex gap-3">
              <span aria-hidden="true">•</span>
              <a href="#what" className="hover:underline">
                {t}
              </a>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 grid gap-10 lg:grid-cols-[240px_1fr]">
        <Toc items={sections.map(([id, t]) => [id, t])} />
        <main className="max-w-3xl">
          <h1 className="font-head font-black text-3xl md:text-5xl leading-tight">
            Understanding Digital Marketing: Key Types, Channels, and Growth Strategies
          </h1>
          <p className="mt-5 text-sm text-slate-600">
            By{" "}
            <a className="underline decoration-dotted font-semibold text-slate-900" href="#start">
              NEXWORK DIGITAL TEAM
            </a>{" "}
            | Updated December 2026 | Reviewed by{" "}
            <a className="underline decoration-dotted font-semibold text-slate-900" href="#start">
              STRATEGY LEAD
            </a>{" "}
            | Verified by{" "}
            <a className="underline decoration-dotted font-semibold text-slate-900" href="#start">
              ANALYTICS TEAM
            </a>
          </p>
          <div
            className="mt-6 bg-sky-deep text-white p-6"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.12) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.12) 1px,transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          >
            <p className="font-head font-extrabold tracking-wide text-sm">
              KEY PERFORMANCE INDICATORS &amp; GROWTH FUNNEL
            </p>
            <div className="mt-5 grid gap-2">
              {[
                ["Awareness", 100],
                ["Interest", 78],
                ["Consideration", 56],
                ["Conversion", 34],
                ["Retention", 20],
              ].map(([l, w]) => (
                <div
                  key={l}
                  className="bg-white/90 text-slate-900 text-sm font-bold px-3 py-2"
                  style={{ width: w + "%" }}
                >
                  {l}
                </div>
              ))}
            </div>
          </div>

          {sections.map(([id, t, b]) => (
            <section key={id} id={id} className="scroll-mt-6 mt-12">
              <h2 className="font-head font-extrabold text-2xl md:text-3xl mb-4">{t}</h2>
              {b === "CHANNELS" ? (
                <div className="grid gap-5 sm:grid-cols-2">
                  {channels.map(([h, d]) => (
                    <div key={h} className="border-t-2 border-slate-900 pt-3">
                      <h3 className="font-bold">{h}</h3>
                      <p className="text-slate-600 mt-1">{d}</p>
                    </div>
                  ))}
                </div>
              ) : b === "KPIS" ? (
                <table className="w-full text-left text-sm">
                  <tbody>
                    {kpis.map(([k, d]) => (
                      <tr key={k} className="border-b">
                        <th className="py-3 pr-4 font-bold">{k}</th>
                        <td className="text-slate-600">{d}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : b === "CASES" ? (
                <ul className="space-y-3 text-slate-700 list-disc pl-5">
                  <li>Local retailer: organic leads up 2.4× in six months (sample result).</li>
                  <li>Education brand: cost per enquiry cut by 38% (sample result).</li>
                  <li>Service firm: weekly reporting replaced with a live dashboard (sample result).</li>
                </ul>
              ) : b === "CTA" ? (
                <div className="bg-slate-100 border-l-4 border-sky-deep p-6">
                  <p className="font-bold text-lg">Want a plan for your business?</p>
                  <p className="text-slate-600 mt-1">
                    Book a free 30-minute consultation with our strategy lead.
                  </p>
                  <a
                    href="mailto:hello@nexwork.in"
                    className="inline-block mt-4 rounded-full bg-[#0B2A5B] text-white font-bold px-6 py-3 hover:bg-sky-deep transition-colors"
                  >
                    Book Call
                  </a>
                </div>
              ) : (
                <p className="text-lg leading-relaxed text-slate-700">{b}</p>
              )}
            </section>
          ))}
        </main>
      </div>
    </div>
  );
}
