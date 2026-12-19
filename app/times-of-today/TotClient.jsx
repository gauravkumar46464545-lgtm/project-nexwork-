"use client";
import Link from "next/link";
import { useState } from "react";
import { NexworkBrand } from "../../components/Chrome";
import Clock from "./Clock";

const cats = ["All", "National", "Politics", "Policy", "Business", "Technology", "States"];

const ticker = [
  "Parliament winter session: Opposition and government agree on extended debate hours",
  "Cabinet clears new rural infrastructure package worth ₹24,000 crore",
  "Chief Ministers meet in New Delhi on centre–state funding formula",
  "Election Commission announces nationwide voter-roll revision schedule",
];

const leadStory = {
  id: "lead",
  img: "/images/politics-1.jpg",
  category: "Politics",
  title: "Parliament begins final week of winter session with key bills on the table",
  summary:
    "Government managers say consensus is possible on three pending bills, while the Opposition seeks fuller debate on economic and farm policy.",
  body: "Senior floor leaders from both houses held an all-party consultation this morning to finalize the legislative timetable for the closing week. Parliamentary Affairs officials indicated that infrastructure financing, digital governance, and regional transport reforms remain top priorities, while opposition leaders pressed for dedicated question hours on rural procurement and state grants.",
  time: "1h ago · TOT Bureau",
};

const sideStories = [
  {
    id: "side-1",
    category: "Policy",
    title: "Centre unveils digital services push for panchayats across 14 states",
    time: "2h ago",
    img: "/images/policy-1.jpg",
    body: "The Panchayati Raj ministry confirmed high-speed fibre onboarding and local grievance kiosks will expand to over 45,000 gram panchayats before the next financial year.",
  },
  {
    id: "side-2",
    category: "Technology",
    title: "New data-protection rules: what changes for citizens and startups",
    time: "3h ago",
    img: "/images/national-1.jpg",
    body: "Updated compliance guidelines clarify consent notices, grievance turnaround windows, and simplified obligations for early-stage Indian technology firms.",
  },
  {
    id: "side-3",
    category: "National",
    title: "Winter cold wave: northern states issue morning travel advisories",
    time: "4h ago",
    img: "/images/national-2.jpg",
    body: "Dense fog alerts remain active across the Indo-Gangetic plains with railway and aviation desks operating real-time schedule trackers for commuters.",
  },
  {
    id: "side-4",
    category: "Politics",
    title: "Alliance talks continue ahead of key state assembly polls",
    time: "5h ago",
    img: "/images/politics-2.jpg",
    body: "Regional and national coordinators met in closed-door sessions to review seat-sharing formulas and joint manifesto committees.",
  },
];

const storyCards = [
  {
    id: "c1",
    img: "/images/politics-2.jpg",
    category: "Politics",
    title: "Opposition demands detailed discussion on farm-price guarantee bill",
    time: "6h ago",
    body: "Parliamentary committee members submitted joint recommendations calling for transparent mandi procurement data and seasonal price benchmarks.",
  },
  {
    id: "c2",
    img: "/images/national-1.jpg",
    category: "National",
    title: "Metro rail expansion approved for three fast-growing tier-2 cities",
    time: "7h ago",
    imgAlt: "Metro rail announcement",
    body: "The urban affairs panel cleared detailed project reports adding 68 km of elevated metro corridors aimed at cutting daily commute times.",
  },
  {
    id: "c3",
    img: "/images/policy-1.jpg",
    category: "Policy",
    title: "Education ministry revises national exam-reform timeline for 2027",
    time: "8h ago",
    body: "Revised testing norms introduce multi-slot scheduling, enhanced digital verification, and state-level facilitation centres.",
  },
  {
    id: "c4",
    img: "/images/rally-1.jpg",
    category: "States",
    title: "Public rally draws large turnout ahead of crucial by-election",
    time: "9h ago",
    body: "Party leaders focused their addresses on local employment corridors, drinking water pipelines, and district road upgrades.",
  },
  {
    id: "c5",
    img: "/images/national-2.jpg",
    category: "Business",
    title: "Record participation at winter MSME & public-grievance camps",
    time: "10h ago",
    body: "District enterprise desks processed over 18,000 credit-link and registration queries in a single week under the streamlined portal.",
  },
  {
    id: "c6",
    img: "/images/politics-3.jpg",
    category: "Business",
    title: "Finance panel reviews state revenue-sharing framework for next cycle",
    time: "11h ago",
    body: "State finance ministers presented memoranda highlighting capital expenditure support and urban local body incentives.",
  },
];

const bulletins = [
  {
    id: "b1",
    num: 1,
    img: "/images/bulletin-1.jpg",
    category: "Bulletin",
    title: "Morning Prime Bulletin: Parliament agenda & national headlines",
    time: "Today · 09:00 AM IST",
    body: "Watch our 3-minute briefing covering the top political developments from Parliament, cabinet announcements, and market opening cues.",
  },
  {
    id: "b2",
    num: 2,
    img: "/images/bulletin-2.jpg",
    category: "Bulletin",
    title: "Midday Desk: State leadership summits & policy tracker",
    time: "Today · 12:30 PM IST",
    body: "Field correspondents report from New Delhi, Lucknow, and Mumbai on infrastructure approvals and state assembly preparations.",
  },
  {
    id: "b3",
    num: 3,
    img: "/images/bulletin-3.jpg",
    category: "Bulletin",
    title: "Evening Wrap: Big stories shaping India tonight",
    time: "Latest · 07:00 PM IST",
    body: "A concise roundup of governance updates, economic indicators, and major debates from across the country.",
  },
];

export default function TotClient() {
  const [activeCat, setActiveCat] = useState("All");
  const [selectedStory, setSelectedStory] = useState(null);
  const t = [...ticker, ...ticker];

  const filteredCards =
    activeCat === "All"
      ? storyCards
      : storyCards.filter(
          (c) => c.category.toLowerCase() === activeCat.toLowerCase()
        );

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
            {cats.map((c) => {
              const isSelected = activeCat === c;
              return (
                <li key={c}>
                  <button
                    type="button"
                    onClick={() => setActiveCat(c)}
                    className={`block px-3.5 py-3 transition-colors whitespace-nowrap ${
                      isSelected
                        ? "bg-black text-white"
                        : "hover:bg-black/20 text-white/95"
                    }`}
                  >
                    {c}
                  </button>
                </li>
              );
            })}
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
              <button
                type="button"
                onClick={() => setActiveCat("All")}
                className="font-body text-xs font-bold text-tot hover:underline"
              >
                Show all stories
              </button>
            )}
          </div>

          {filteredCards.length === 0 ? (
            <div className="border border-slate-200 p-8 text-center font-body text-slate-500">
              No stories under {activeCat} yet.{" "}
              <button
                type="button"
                onClick={() => setActiveCat("All")}
                className="text-tot font-bold underline"
              >
                View all stories
              </button>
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

      <footer className="bg-black text-slate-400 text-center text-xs py-6 font-body">
        © 2026 Times of Today — a Nexwork vertical. Replace placeholder photos in
        public/images/ with your newsroom photos.
      </footer>
    </div>
  );
}
