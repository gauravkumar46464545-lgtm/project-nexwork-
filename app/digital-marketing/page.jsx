import Link from "next/link";
import { NexworkBrand } from "../../components/Chrome";
import Toc from "./Toc";
import AdminLink from "../../components/AdminLink";
import { getContent } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function DM() {
  const d = (await getContent()).dm;
  const nav = d.nav, top = d.topStories;
  const sections = [
    ["what", d.what.title, d.what.text],
    ["approach", d.approach.title, d.approach.text],
    ["channels", d.channels.title, "CHANNELS"],
    ["kpis", d.kpis.title, "KPIS"],
    ["cases", d.cases.title, "CASES"],
    ["start", d.start.title, "CTA"],
  ];
  const channels = d.channels.items.map((x) => [x.title, x.text]);
  const kpis = d.kpis.items.map((x) => [x.name, x.text]);
  return (
    <div className="bg-white font-body text-slate-900 min-h-screen">
      <div className="border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/" className="hover:opacity-90 transition-opacity">
              <NexworkBrand />
            </Link>
            <span className="hidden sm:inline-block h-5 w-px bg-slate-200" aria-hidden="true" />
            <span className="hidden sm:inline-block font-head font-bold text-sm text-sky-deep">{d.brand}</span>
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
              {d.headerButton}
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
            {d.headline}
          </h1>
          <p className="mt-5 text-sm text-slate-600">
            By{" "}
            <a className="underline decoration-dotted font-semibold text-slate-900" href="#start">
              {d.author}
            </a>{" "}
            | {d.updated} | Reviewed by{" "}
            <a className="underline decoration-dotted font-semibold text-slate-900" href="#start">
              {d.reviewer}
            </a>{" "}
            | Verified by{" "}
            <a className="underline decoration-dotted font-semibold text-slate-900" href="#start">
              {d.verifier}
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
              {d.banner.title}
            </p>
            <div className="mt-5 grid gap-2">
              {d.banner.stages.map((x) => [x.label, x.width]).map(([l, w]) => (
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
                  {d.cases.items.map((t, i) => (
                    <li key={i}>{t}</li>
                  ))}
                </ul>
              ) : b === "CTA" ? (
                <div className="bg-slate-100 border-l-4 border-sky-deep p-6">
                  <p className="font-bold text-lg">{d.start.boxTitle}</p>
                  <p className="text-slate-600 mt-1">
                    {d.start.boxText}
                  </p>
                  <a
                    href="mailto:hello@nexwork.in"
                    className="inline-block mt-4 rounded-full bg-[#0B2A5B] text-white font-bold px-6 py-3 hover:bg-sky-deep transition-colors"
                  >
                    {d.start.button}
                  </a>
                </div>
              ) : (
                <p className="text-lg leading-relaxed text-slate-700">{b}</p>
              )}
            </section>
          ))}
        </main>
      </div>
      <footer className="bg-[#141416] text-stone-400 text-xs py-6 text-center grid gap-3 justify-items-center">
        <p>© 2026 Nexwork Digital Marketing</p>
        <AdminLink />
      </footer>
    </div>
  );
}
