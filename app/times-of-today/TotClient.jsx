"use client";
import Link from "next/link";
import { useState } from "react";
import { NexworkBrand } from "../../components/Chrome";
import Clock from "./Clock";
import AdminLink from "../../components/AdminLink";
import { CATS } from "@/lib/cats";

const NAV = [["all", "All", "/times-of-today"], ...CATS.map(([s, n]) => [s, n, "/times-of-today/" + s])];
const labelOf = (s) => (CATS.find((c) => c[0] === s) || [0, s])[1];
const norm = (a) => ({ ...a, img: a.image, category: labelOf(a.category) });

export default function TotClient({ data, active = "all" }) {
  const ticker = (data.breaking || []).filter(Boolean);
  const list = data.articles.filter((a) => active === "all" || a.category === active).map(norm);
  const empty = { id: "none", img: "/images/tot-logo.png", category: "News", title: "No stories in this section yet", summary: "Add articles from the Admin Panel.", body: "", time: "" };
  const leadStory = list.find((a) => a.lead) || list[0] || empty;
  const rest = list.filter((a) => a !== leadStory);
  const trend = rest.filter((a) => a.trending);
  const sideStories = (trend.length ? trend : rest).slice(0, 4);
  const storyCards = rest.filter((a) => !sideStories.includes(a));
  const bulletins = data.bulletins.map((b, i) => ({ ...b, id: "b" + i, img: b.image, category: "Bulletin" }));
  const activeCat = active === "all" ? "All" : labelOf(active);
  const [selectedStory, setSelectedStory] = useState(null);
  const t = [...ticker, ...ticker];

  const filteredCards = storyCards;

  return (
    <div className="bg-white font-serif text-slate-900 min-h-screen">
      {/* Breaking News Ticker */}
      <div className="bg-tot text-white flex items-center overflow-hidden text-sm font-body">
        <span className="bg-black px-4 py-2 font-bold shrink-0 tracking-wider">
          BREAKING
        </span>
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

      {/* Header with spotless circular TOT Logo */}
      <header className="border-b-4 border-tot">
        <div className="mx-auto max-w-7xl px-4 py-4 flex flex-wrap items-center justify-between gap-4 font-body">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 text-sm font-semibold text-slate-600 hover:text-tot transition-colors"
          >
            <span aria-hidden="true">←</span>
            <NexworkBrand compact />
          </Link>

          <div className="flex items-center gap-3">
            <div className="h-20 w-20 rounded-full overflow-hidden shrink-0 aspect-square bg-tot border-2 border-tot shadow-md">
              <img
                src="/images/tot-logo.png"
                alt="Times of Today"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <Clock />
        </div>

        {/* Interactive Category Nav */}
        <nav className="bg-tot">
          <ul className="mx-auto max-w-7xl px-4 flex gap-2 overflow-x-auto text-white font-body font-semibold text-sm">
            {NAV.map(([s, n, h]) => (
              <li key={s}>
                <Link
                  href={h}
                  className={`block px-3.5 py-3 transition-colors whitespace-nowrap ${
                    active === s ? "bg-black text-white" : "hover:bg-black/20 text-white/95"
                  }`}
                >
                  {n}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Lead Story */}
          <article
            onClick={() => setSelectedStory(leadStory)}
            className="lg:col-span-2 cursor-pointer group"
          >
            <div className="overflow-hidden bg-slate-100">
              <img
                src={leadStory.img}
                alt={leadStory.title}
                className="w-full aspect-video object-cover group-hover:scale-[1.02] transition-transform duration-300"
              />
            </div>
            <span className="inline-block mt-4 bg-tot text-white text-xs font-bold px-2.5 py-1 font-body">
              {leadStory.category.toUpperCase()}
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mt-2 group-hover:text-tot transition-colors">
              {leadStory.title}
            </h1>
            <p className="mt-3 text-lg text-slate-600">
              {leadStory.summary}{" "}
              <span className="font-body text-sm text-slate-400">
                {leadStory.time}
              </span>
            </p>
          </article>

          {/* Trending Sidebar */}
          <aside>
            <h2 className="font-body font-extrabold border-b-2 border-tot pb-2 mb-2">
              Trending
            </h2>
            <ol>
              {sideStories.map((item) => (
                <li key={item.id} className="py-3 border-b border-slate-200">
                  <button
                    type="button"
                    onClick={() => setSelectedStory(item)}
                    className="text-left w-full group"
                  >
                    <span className="text-tot text-xs font-bold font-body">
                      {item.category.toUpperCase()}
                    </span>
                    <span className="block font-bold group-hover:text-tot transition-colors">
                      {item.title}
                    </span>
                    <span className="text-xs text-slate-400 font-body">
                      {item.time}
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </aside>
        </div>

        {/* Filtered Top Stories Grid */}
        <section className="mt-12">
          <div className="flex items-center justify-between gap-4 mb-5">
            <h2 className="font-body font-extrabold text-xl border-l-4 border-tot pl-3">
              {activeCat === "All" ? "Top Stories" : `${activeCat} Stories`}
            </h2>
            {activeCat !== "All" && (
              <Link href="/times-of-today" className="font-body text-xs font-bold text-tot hover:underline">Show all stories</Link>
            )}
          </div>

          {filteredCards.length === 0 ? (
            <div className="border border-slate-200 p-8 text-center font-body text-slate-500">
              No stories under {activeCat} yet.{" "}
              <Link href="/times-of-today" className="text-tot font-bold underline">View all stories</Link>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredCards.map((item) => (
                <article
                  key={item.id}
                  onClick={() => setSelectedStory(item)}
                  className="cursor-pointer group"
                >
                  <div className="overflow-hidden bg-slate-100">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full aspect-video object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <span className="text-tot text-xs font-bold font-body mt-3 block">
                    {item.category.toUpperCase()}
                  </span>
                  <h3 className="block font-bold text-lg leading-snug group-hover:text-tot transition-colors">
                    {item.title}
                  </h3>
                  <span className="text-xs text-slate-400 font-body">
                    {item.time}
                  </span>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Latest Bulletins */}
        <section className="mt-12 bg-black text-white p-6">
          <h2 className="font-body font-extrabold text-xl mb-4">
            Latest Bulletins
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {bulletins.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setSelectedStory(b)}
                className="relative block text-left group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={b.img}
                    alt={b.title}
                    className="w-full aspect-video object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                  />
                  <span className="absolute inset-0 grid place-items-center">
                    <span className="h-14 w-14 rounded-full bg-tot grid place-items-center text-white shadow-lg group-hover:scale-110 transition-transform">
                      ▶
                    </span>
                  </span>
                </div>
                <span className="block mt-2 font-bold text-sm group-hover:text-amberbrand transition-colors">
                  {b.title}
                </span>
              </button>
            ))}
          </div>
        </section>
      </main>

      {/* Story Reader Modal */}
      {selectedStory && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 font-body"
          onClick={() => setSelectedStory(null)}
        >
          <div
            className="bg-white text-slate-900 max-w-2xl w-full rounded-lg overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img
                src={selectedStory.img}
                alt={selectedStory.title}
                className="w-full aspect-video object-cover"
              />
              <button
                type="button"
                aria-label="Close article"
                onClick={() => setSelectedStory(null)}
                className="absolute top-3 right-3 h-9 w-9 rounded-full bg-black/80 text-white font-bold hover:bg-tot transition-colors"
              >
                ✕
              </button>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="bg-tot text-white text-xs font-bold px-2.5 py-1">
                  {selectedStory.category.toUpperCase()}
                </span>
                <span className="text-xs text-slate-500">
                  {selectedStory.time}
                </span>
              </div>
              <h2 className="font-serif font-extrabold text-2xl sm:text-3xl mt-3 leading-snug">
                {selectedStory.title}
              </h2>
              <p className="mt-4 text-slate-700 leading-relaxed text-base">
                {selectedStory.body}
              </p>
              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedStory(null)}
                  className="rounded-full bg-slate-900 text-white text-xs font-bold px-5 py-2.5 hover:bg-tot transition-colors"
                >
                  Close Story
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <footer className="bg-black text-slate-400 text-center text-xs py-6 font-body grid gap-3 justify-items-center">
        <p>© 2026 Times of Today — a Nexwork vertical.</p>
        <AdminLink />
      </footer>
    </div>
  );
}
