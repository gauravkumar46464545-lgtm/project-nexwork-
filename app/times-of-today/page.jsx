import Link from "next/link";
import { NexworkBrand } from "../../components/Chrome";
import Clock from "./Clock";

const cats = ["National", "Politics", "Business", "Technology", "States", "Opinion"];
const ticker = [
  "Parliament winter session: Opposition and government agree on extended debate hours",
  "Cabinet clears new rural infrastructure package",
  "Chief Ministers meet on centre–state funding formula",
  "Election Commission announces voter-roll revision schedule",
];
const side = [
  ["Governance", "Centre unveils digital services push for panchayats", "2h ago"],
  ["Policy", "New data-protection rules: what changes for citizens", "3h ago"],
  ["National", "Winter cold wave: states issue advisories", "4h ago"],
  ["Politics", "Alliance talks continue ahead of state polls", "5h ago"],
];
const cards = [
  ["politics-2", "POLITICS", "Opposition demands discussion on farm-price bill", "6h ago"],
  ["national-1", "NATIONAL", "Metro expansion approved for three more cities", "7h ago"],
  ["policy-1", "POLICY", "Education ministry revises exam-reform timeline", "8h ago"],
  ["rally-1", "POLITICS", "Public rally draws thousands ahead of by-election", "9h ago"],
  ["national-2", "NATIONAL", "Record turnout at winter public-grievance camps", "10h ago"],
  ["politics-3", "POLICY", "Finance panel reviews state revenue-sharing", "11h ago"],
];

export default function TOT() {
  const t = [...ticker, ...ticker];
  return (
    <div className="bg-white font-serif text-slate-900 min-h-screen">
      <div className="bg-tot text-white flex items-center overflow-hidden text-sm font-body">
        <span className="bg-black px-4 py-2 font-bold shrink-0">BREAKING</span>
        <div className="overflow-hidden flex-1">
          <div className="ticker inline-block py-2">
            {t.map((x, i) => (
              <span key={i} className="mx-8">
                ● {x}
              </span>
            ))}
          </div>
        </div>
      </div>

      <header className="border-b-4 border-tot">
        <div className="mx-auto max-w-7xl px-4 py-4 flex flex-wrap items-center justify-between gap-4 font-body">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 text-sm font-semibold text-slate-600 hover:text-tot transition-colors"
          >
            <span aria-hidden="true">←</span>
            <NexworkBrand compact />
          </Link>
          <img
            src="/images/tot-logo.jpg"
            alt="Times of Today"
            className="h-20 w-20 rounded-full object-cover"
          />
          <Clock />
        </div>
        <nav className="bg-tot">
          <ul className="mx-auto max-w-7xl px-4 flex gap-6 overflow-x-auto text-white font-body font-semibold text-sm">
            {cats.map((c) => (
              <li key={c}>
                <a href="#" className="block py-3 hover:underline">
                  {c}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid gap-8 lg:grid-cols-3">
          <article className="lg:col-span-2">
            <img
              src="/images/politics-1.jpg"
              alt="Lead story — replace image"
              className="w-full aspect-video object-cover"
            />
            <span className="inline-block mt-4 bg-tot text-white text-xs font-bold px-2 py-1 font-body">
              POLITICS
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mt-2">
              Parliament begins final week of winter session with key bills on the table
            </h1>
            <p className="mt-3 text-lg text-slate-600">
              Government managers say consensus is possible on three pending bills, while
              the Opposition seeks fuller debate on economic and farm policy.{" "}
              <span className="font-body text-sm text-slate-400">1h ago · TOT Bureau</span>
            </p>
          </article>

          <aside>
            <h2 className="font-body font-extrabold border-b-2 border-tot pb-2 mb-2">
              Trending
            </h2>
            <ol>
              {side.map(([c, h, tm], i) => (
                <li key={i} className="py-3 border-b border-slate-200">
                  <span className="text-tot text-xs font-bold font-body">
                    {c.toUpperCase()}
                  </span>
                  <a href="#" className="block font-bold hover:text-tot">
                    {h}
                  </a>
                  <span className="text-xs text-slate-400 font-body">{tm}</span>
                </li>
              ))}
            </ol>
          </aside>
        </div>

        <section className="mt-12">
          <h2 className="font-body font-extrabold text-xl border-l-4 border-tot pl-3 mb-5">
            Top Stories
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map(([im, b, h, tm]) => (
              <article key={h}>
                <img
                  src={`/images/${im}.jpg`}
                  alt={h}
                  className="w-full aspect-video object-cover"
                />
                <span className="text-tot text-xs font-bold font-body mt-3 block">{b}</span>
                <a href="#" className="block font-bold text-lg leading-snug hover:text-tot">
                  {h}
                </a>
                <span className="text-xs text-slate-400 font-body">{tm}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-12 bg-black text-white p-6">
          <h2 className="font-body font-extrabold text-xl mb-4">Latest Bulletins</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <a key={n} href="#" className="relative block group">
                <img
                  src={`/images/bulletin-${n}.jpg`}
                  alt={`Bulletin ${n}`}
                  className="w-full aspect-video object-cover opacity-80 group-hover:opacity-100"
                />
                <span className="absolute inset-0 grid place-items-center">
                  <span className="h-14 w-14 rounded-full bg-tot grid place-items-center">
                    ▶
                  </span>
                </span>
                <span className="block mt-2 font-bold">
                  Bulletin {n}: headlines at a glance
                </span>
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer className="bg-black text-slate-400 text-center text-xs py-6 font-body">
        © 2026 Times of Today — a Nexwork vertical. Articles and images shown are
        placeholder content.
      </footer>
    </div>
  );
}
