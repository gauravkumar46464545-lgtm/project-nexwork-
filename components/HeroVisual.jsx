import Link from "next/link";

export default function HeroVisual() {
  return (
    <div className="relative w-full max-w-[520px] mx-auto min-h-[370px] sm:min-h-[410px] flex items-center justify-center select-none">
      {/* Warm Beesmart-style ambient bokeh orbs */}
      <div
        className="pointer-events-none absolute -top-6 right-8 h-48 w-48 rounded-full bg-amberbrand/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-4 left-6 h-40 w-40 rounded-full bg-sky/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-14 left-10 h-5 w-5 rounded-full bg-amberbrand/25 blur-[2px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-16 right-10 h-7 w-7 rounded-full bg-amberbrand/20 blur-[2px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/2 left-4 h-3 w-3 rounded-full bg-sun/40"
        aria-hidden="true"
      />

      {/* Glowing Geometric Wireframe Triangle & HUD Reticle (Beesmart signature motif) */}
      <svg
        viewBox="0 0 460 400"
        className="w-full h-auto max-w-[460px] drop-shadow-[0_0_24px_rgba(245,158,11,0.22)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="triStroke" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FACC15" />
            <stop offset="55%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#0EA5E9" />
          </linearGradient>
          <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.35" />
            <stop offset="60%" stopColor="#0EA5E9" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#191714" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Central radial glow */}
        <circle cx="230" cy="205" r="145" fill="url(#coreGlow)" />

        {/* Concentric futuristic HUD rings */}
        <circle
          cx="230"
          cy="205"
          r="128"
          fill="none"
          stroke="rgba(245,158,11,0.22)"
          strokeWidth="1"
          strokeDasharray="6 8"
        />
        <circle
          cx="230"
          cy="205"
          r="92"
          fill="none"
          stroke="rgba(250,204,21,0.35)"
          strokeWidth="1.2"
        />
        <circle
          cx="230"
          cy="205"
          r="56"
          fill="none"
          stroke="rgba(14,165,233,0.45)"
          strokeWidth="1.5"
          strokeDasharray="18 8"
        />

        {/* Glowing rotated geometric triangle inspired by Beesmart hero */}
        <polygon
          points="150,125 360,190 190,325"
          fill="rgba(245,158,11,0.06)"
          stroke="url(#triStroke)"
          strokeWidth="2"
        />
        <polygon
          points="162,138 342,194 198,308"
          fill="none"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1"
        />

        {/* Precision HUD corner ticks */}
        <path d="M58 64h20M58 64v20" stroke="#F59E0B" strokeWidth="1.5" strokeOpacity="0.7" />
        <path d="M402 64h-20M402 64v20" stroke="#F59E0B" strokeWidth="1.5" strokeOpacity="0.7" />
        <path d="M58 344h20M58 344v-20" stroke="#0EA5E9" strokeWidth="1.5" strokeOpacity="0.7" />
        <path d="M402 344h-20M402 344v-20" stroke="#F59E0B" strokeWidth="1.5" strokeOpacity="0.7" />

        {/* Connector lines to nodes */}
        <line x1="230" y1="205" x2="115" y2="112" stroke="rgba(250,204,21,0.35)" strokeWidth="1" />
        <line x1="230" y1="205" x2="345" y2="108" stroke="rgba(245,158,11,0.45)" strokeWidth="1" />
        <line x1="230" y1="205" x2="340" y2="292" stroke="rgba(14,165,233,0.45)" strokeWidth="1" />

        {/* Center Nexwork Chevron Emblem Core */}
        <circle cx="230" cy="205" r="36" fill="#1A1816" stroke="#F59E0B" strokeWidth="2" />
        <g transform="translate(208, 183) scale(1.1)">
          <path d="M8.5 9.5h6l6.5 10.5-6.5 10.5h-6L15 20 8.5 9.5z" fill="#3B93BA" />
          <path d="M16 9.5h6l6.5 10.5L22 30.5h-6L22.5 20 16 9.5z" fill="#0B5F82" />
          <path d="M23.5 9.5h6L36 20l-6.5 10.5h-6L30 20l-6.5-10.5z" fill="#FACC15" />
        </g>
      </svg>

      {/* Floating Card 1: Top-Left — Times of Today Live News Badge */}
      <Link
        href="/times-of-today"
        className="float-slow absolute top-3 left-1 sm:left-3 bg-[#1E1C1A]/90 backdrop-blur-md border border-amberbrand/35 hover:border-tot rounded-lg px-3.5 py-2.5 shadow-xl flex items-center gap-3 transition-colors"
      >
        <img
          src="/images/tot-logo.jpg"
          alt="Times of Today"
          className="h-9 w-9 rounded-full object-cover ring-2 ring-tot/70"
        />
        <div>
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-tot animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-amberbrand">
              TOT News Live
            </span>
          </div>
          <p className="text-xs font-bold text-white leading-tight mt-0.5">
            Times of Today
          </p>
        </div>
      </Link>

      {/* Floating Card 2: Top-Right — Glowing Beesmart-style Analytics Bar Chart */}
      <Link
        href="/digital-marketing"
        className="float-delayed absolute top-5 right-1 sm:right-2 bg-[#1E1C1A]/90 backdrop-blur-md border border-amberbrand/45 hover:border-sun rounded-lg px-4 py-3 shadow-xl transition-colors"
      >
        <div className="flex items-center justify-between gap-4 mb-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-stone-300">
            Growth KPI
          </span>
          <span className="text-[10px] font-extrabold text-amberbrand">+240%</span>
        </div>
        <div className="flex items-end gap-1.5 h-9">
          <span className="w-2 h-4 rounded-sm bg-amberbrand/60" />
          <span className="w-2 h-7 rounded-sm bg-amberbrand/80" />
          <span className="w-2 h-5 rounded-sm bg-sky" />
          <span className="w-2 h-9 rounded-sm bg-sun shadow-[0_0_10px_rgba(250,204,21,0.6)]" />
          <span className="w-2 h-6 rounded-sm bg-amberbrand" />
        </div>
      </Link>

      {/* Floating Card 3: Bottom-Left — Workflow Node Pill */}
      <div className="float absolute bottom-7 left-2 sm:left-5 bg-[#1E1C1A]/90 backdrop-blur-md border border-white/15 rounded-lg px-3.5 py-2.5 shadow-xl">
        <p className="text-[10px] uppercase tracking-widest text-stone-400 font-semibold">
          Connected Stack
        </p>
        <div className="mt-1.5 flex items-center gap-2 text-xs font-bold">
          <span className="text-amberbrand">media</span>
          <span className="text-stone-600">→</span>
          <span className="text-sky">growth</span>
          <span className="text-stone-600">→</span>
          <span className="text-sun">ai</span>
        </div>
      </div>

      {/* Floating Card 4: Bottom-Right — AI Automation Blinking Bot Status */}
      <Link
        href="/ai-automation"
        className="float-slow absolute bottom-4 right-1 sm:right-4 bg-[#141A24]/95 backdrop-blur-md border border-sky/45 hover:border-sun rounded-lg px-3.5 py-2.5 shadow-xl flex items-center gap-3 transition-colors"
      >
        <div className="h-9 w-9 rounded-md bg-[#0B1120] border border-sky/60 grid place-items-center">
          <svg viewBox="0 0 36 28" className="h-6 w-6" aria-hidden="true">
            <rect x="2" y="2" width="32" height="24" rx="8" fill="#0F172A" stroke="#0EA5E9" strokeWidth="2" />
            <ellipse className="eye" cx="13" cy="14" rx="3" ry="3.5" fill="#38BDF8" />
            <ellipse className="eye" cx="23" cy="14" rx="3" ry="3.5" fill="#38BDF8" />
          </svg>
        </div>
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-sky">
            AI Automation
          </span>
          <p className="text-xs font-bold text-white leading-tight mt-0.5">
            24/7 Smart Agents
          </p>
        </div>
      </Link>
    </div>
  );
}
