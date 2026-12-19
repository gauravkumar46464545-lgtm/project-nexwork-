import { Nav, Footer } from "../../components/Chrome";
import Robot from "../../components/Robot";

const sols = [
  [
    "AI Agents & Customer Support Bots",
    "Answer customers instantly on web, WhatsApp and email, and hand off to your team when needed.",
  ],
  [
    "Sales & CRM Workflow Automation",
    "Capture, score and follow up leads automatically so nothing slips through the cracks.",
  ],
  [
    "Automated Reporting & Data Pipelines",
    "Pull data from every tool into one live dashboard that updates itself.",
  ],
  [
    "Custom AI Integrations",
    "Connect AI models securely to your own software, documents and business processes.",
  ],
];

const steps = [
  ["Audit & Strategy", "We map your workflows and pick the ones worth automating first."],
  ["Custom AI Build", "We build and test the agents and integrations with your data."],
  ["Deploy & Scale", "We launch, monitor and extend automation across more teams."],
];

export default function AI() {
  return (
    <div className="bg-[#141416] text-white min-h-screen">
      <Nav breadcrumb="AI Automation Studio" />

      <main>
        <section className="hero-texture border-b border-sky/25">
          <div className="mx-auto max-w-7xl px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-sky mb-4">
                <span className="h-2 w-2 rounded-full bg-sun animate-pulse" />
                <span>Nexwork AI Automation</span>
              </div>
              <h1 className="font-head font-black text-4xl md:text-6xl leading-[1.05]">
                Intelligent AI Automation Built for{" "}
                <span className="text-amberbrand">Modern Businesses</span>
              </h1>
              <p className="mt-6 text-lg text-stone-300 max-w-lg">
                We design AI agents and workflows that take repetitive work off your
                team and keep your operations running day and night.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#demo"
                  className="border border-amberbrand text-amberbrand hover:bg-amberbrand hover:text-[#141414] text-xs font-extrabold uppercase tracking-[0.18em] px-6 py-3.5 transition-colors"
                >
                  Book an AI Demo
                </a>
                <a
                  href="#solutions"
                  className="rounded-full bg-white text-[#141414] hover:bg-sky hover:text-white text-sm font-bold px-6 py-3 transition-colors"
                >
                  View Solutions
                </a>
              </div>
            </div>

            <div className="flex justify-center">
              <div
                className="rounded-full p-8 border border-sky/25 bg-[#0F172A]/60"
                style={{ boxShadow: "0 0 120px 10px rgba(14,165,233,.22)" }}
              >
                <Robot className="w-60 md:w-72" />
              </div>
            </div>
          </div>
        </section>

        <section id="solutions" className="mx-auto max-w-7xl px-4 py-16">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-amberbrand">
            Capabilities
          </p>
          <h2 className="font-head font-extrabold text-3xl mt-1.5 mb-8">
            What we automate
          </h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {sols.map(([h, d]) => (
              <article
                key={h}
                className="border border-white/10 border-t-2 border-t-sky bg-[#1B1D22] p-6 hover:border-amberbrand transition-colors rounded-sm"
              >
                <h3 className="font-head font-bold text-xl text-white">{h}</h3>
                <p className="mt-2 text-stone-300 text-sm leading-relaxed">{d}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 border-t border-white/10">
          <h2 className="font-head font-extrabold text-3xl mb-8">How it works</h2>
          <ol className="grid gap-6 md:grid-cols-3">
            {steps.map(([h, d], i) => (
              <li key={h} className="border-t-2 border-amberbrand pt-4">
                <h3 className="font-head font-bold text-xl">
                  {i + 1}. {h}
                </h3>
                <p className="mt-2 text-stone-300 text-sm leading-relaxed">{d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="bg-[#1B1917] border-y border-amberbrand/25">
          <div className="mx-auto max-w-7xl px-4 py-12 grid sm:grid-cols-3 gap-6 text-center">
            {[
              ["70%", "Faster workflows"],
              ["24/7", "Autonomous operations"],
              ["Zero", "Manual bottlenecks"],
            ].map(([n, l]) => (
              <div key={l}>
                <div className="font-head font-black text-4xl text-amberbrand">{n}</div>
                <div className="mt-1 text-stone-300 text-sm">{l}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="demo" className="mx-auto max-w-2xl px-4 py-20">
          <h2 className="font-head font-extrabold text-3xl mb-2">Book your AI demo</h2>
          <p className="text-sm text-stone-400 mb-6">
            Tell us what slows your team down — we will map an automation prototype.
          </p>
          <form
            action="mailto:hello@nexwork.in"
            method="post"
            encType="text/plain"
            className="grid gap-4"
          >
            {[
              ["name", "Full name", "text"],
              ["email", "Work email", "email"],
              ["company", "Company", "text"],
            ].map(([n, l, t]) => (
              <label key={n} className="grid gap-1.5 text-sm text-stone-300">
                {l}
                <input
                  name={n}
                  type={t}
                  required
                  className="bg-[#1E1C1A] border border-white/15 px-3.5 py-2.5 text-white focus:border-amberbrand focus:outline-none"
                />
              </label>
            ))}
            <label className="grid gap-1.5 text-sm text-stone-300">
              What would you like to automate?
              <textarea
                name="need"
                rows="4"
                className="bg-[#1E1C1A] border border-white/15 px-3.5 py-2.5 text-white focus:border-amberbrand focus:outline-none"
              />
            </label>
            <button className="mt-2 rounded-full bg-amberbrand text-[#141414] font-bold px-6 py-3 hover:bg-sun transition-colors">
              Request demo
            </button>
          </form>
        </section>
      </main>

      <Footer />
    </div>
  );
}
