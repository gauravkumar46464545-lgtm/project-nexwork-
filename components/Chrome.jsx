"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  ["/", "Nexwork Home"],
  ["/times-of-today", "Times of Today"],
  ["/digital-marketing", "Digital Marketing"],
  ["/ai-automation", "AI Automation"],
  ["/#about", "Who We Are"],
  ["/#contact", "Contact"],
];

const verticalApps = [
  {
    name: "Times of Today",
    tag: "News Channel",
    href: "/times-of-today",
    dot: "bg-tot",
  },
  {
    name: "Digital Marketing",
    tag: "Growth & SEO",
    href: "/digital-marketing",
    dot: "bg-sky",
  },
  {
    name: "AI Automation",
    tag: "Agents & Workflows",
    href: "/ai-automation",
    dot: "bg-amberbrand",
  },
];

export function NexworkBrand({ dark = false, compact = false }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 40 40"
        className={compact ? "h-6 w-6 shrink-0" : "h-7 w-7 shrink-0"}
        aria-hidden="true"
      >
        <rect width="40" height="40" rx="7" fill={dark ? "#262626" : "#1A1A1A"} />
        <path d="M8.5 9.5h6l6.5 10.5-6.5 10.5h-6L15 20 8.5 9.5z" fill="#3B93BA" />
        <path d="M16 9.5h6l6.5 10.5L22 30.5h-6L22.5 20 16 9.5z" fill="#0B5F82" />
        <path d="M23.5 9.5h6L36 20l-6.5 10.5h-6L30 20l-6.5-10.5z" fill="#FACC15" />
      </svg>
      <span
        className={`font-head font-black tracking-tight leading-none ${
          compact ? "text-lg" : "text-[21px]"
        } ${dark ? "text-white" : "text-[#141414]"}`}
      >
        Nexwork
      </span>
    </span>
  );
}

export function Nav({ breadcrumb = "Nexwork Ecosystem" }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [appsOpen, setAppsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white text-[#141414] shadow-sm">
      {/* Main Adobe-inspired crisp white navbar */}
      <div className="border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6 min-w-0">
            <Link href="/" className="shrink-0 hover:opacity-90 transition-opacity">
              <NexworkBrand />
            </Link>

            <span className="hidden lg:block h-5 w-px bg-slate-200" aria-hidden="true" />

            <nav className="hidden lg:flex items-center gap-6 h-16 text-[13.5px] font-medium text-slate-700">
              {navLinks.map(([href, label]) => {
                const isActive =
                  href === "/"
                    ? pathname === "/"
                    : !href.startsWith("/#") && pathname === href;
                return (
                  <Link
                    key={label}
                    href={href}
                    className={`h-full inline-flex items-center border-b-2 transition-colors whitespace-nowrap ${
                      isActive
                        ? "border-[#141414] text-[#141414] font-semibold"
                        : "border-transparent hover:text-[#141414] hover:border-slate-300"
                    }`}
                  >
                    {label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right Adobe-inspired pill buttons + 9-dot app switcher */}
          <div className="hidden md:flex items-center gap-3 shrink-0 relative">
            <Link
              href="/#contact"
              className="rounded-full bg-[#141414] text-white text-xs font-bold px-5 py-2.5 hover:bg-amberbrand hover:text-[#141414] transition-colors"
            >
              Get Started
            </Link>

            <div className="relative">
              <button
                type="button"
                aria-label="Switch Nexwork verticals"
                aria-expanded={appsOpen}
                onClick={() => setAppsOpen((v) => !v)}
                className="h-9 w-9 rounded-full grid place-items-center text-slate-700 hover:bg-slate-100 transition-colors"
              >
                <svg viewBox="0 0 20 20" className="h-4 w-4 fill-current" aria-hidden="true">
                  <circle cx="4" cy="4" r="1.6" />
                  <circle cx="10" cy="4" r="1.6" />
                  <circle cx="16" cy="4" r="1.6" />
                  <circle cx="4" cy="10" r="1.6" />
                  <circle cx="10" cy="10" r="1.6" />
                  <circle cx="16" cy="10" r="1.6" />
                  <circle cx="4" cy="16" r="1.6" />
                  <circle cx="10" cy="16" r="1.6" />
                  <circle cx="16" cy="16" r="1.6" />
                </svg>
              </button>

              {appsOpen && (
                <div className="absolute right-0 mt-2 w-64 rounded-xl bg-white border border-slate-200 shadow-xl p-2 z-50">
                  <p className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Nexwork Verticals
                  </p>
                  {verticalApps.map((app) => (
                    <Link
                      key={app.name}
                      href={app.href}
                      onClick={() => setAppsOpen(false)}
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-slate-50 transition-colors"
                    >
                      <span className={`h-2.5 w-2.5 rounded-full shrink-0 ${app.dot}`} />
                      <div>
                        <div className="text-sm font-bold text-[#141414] leading-tight">
                          {app.name}
                        </div>
                        <div className="text-xs text-slate-500">{app.tag}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/ai-automation#demo"
              className="rounded-full border border-slate-900 text-[#141414] text-xs font-bold px-4 py-2 hover:bg-slate-100 transition-colors"
            >
              Book Demo
            </Link>
          </div>

          <button
            type="button"
            className="lg:hidden p-2 rounded-md border border-slate-200 text-slate-800"
            aria-label="Toggle Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Adobe-inspired clean breadcrumb sub-bar */}
      <div className="bg-white border-b border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 h-9 flex items-center justify-between text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <Link href="/" className="hover:text-[#141414] transition-colors">
              Home
            </Link>
            <span className="text-slate-300">/</span>
            <span className="font-medium text-[#141414]">{breadcrumb}</span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-[11px] text-slate-500">
            <Link href="/times-of-today" className="hover:text-tot transition-colors">
              TOT Live
            </Link>
            <span aria-hidden="true">·</span>
            <Link href="/digital-marketing" className="hover:text-sky-deep transition-colors">
              Growth Guide
            </Link>
            <span aria-hidden="true">·</span>
            <Link href="/ai-automation" className="hover:text-amberbrand transition-colors">
              AI Studio
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-4 grid gap-3 text-sm font-medium">
          {navLinks.map(([href, label]) => (
            <Link
              key={label}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="py-1.5 text-slate-800 hover:text-amberbrand"
            >
              {label}
            </Link>
          ))}
          <div className="pt-2 flex gap-2">
            <Link
              href="/#contact"
              onClick={() => setMenuOpen(false)}
              className="flex-1 text-center rounded-full bg-[#141414] text-white font-bold px-4 py-2.5 text-xs"
            >
              Get Started
            </Link>
            <Link
              href="/ai-automation#demo"
              onClick={() => setMenuOpen(false)}
              className="flex-1 text-center rounded-full border border-slate-900 text-[#141414] font-bold px-4 py-2.5 text-xs"
            >
              Book Demo
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

const contactCards = [
  {
    title: "VISIT OUR OFFICE",
    line1: "Nexwork Media & Tech Hub",
    line2: "Varanasi, Uttar Pradesh, India",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
        d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1113 0c0 5.4-6.5 11-6.5 11zm0-8.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z"
      />
    ),
  },
  {
    title: "LET'S TALK",
    line1: "Mon – Sat · 10 AM – 7 PM IST",
    line2: "+91 00000 00000",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
        d="M3.5 5.5a2 2 0 012-2h2.2a1 1 0 01.95.68l1.1 3.3a1 1 0 01-.34 1.1l-1.5 1.15a11.5 11.5 0 005.36 5.36l1.15-1.5a1 1 0 011.1-.34l3.3 1.1a1 1 0 01.68.95v2.2a2 2 0 01-2 2h-.5C9.4 19.5 3.5 13.6 3.5 6v-.5z"
      />
    ),
  },
  {
    title: "E-MAIL US",
    line1: "hello@nexwork.in",
    line2: "partners@nexwork.in",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
        d="M3.5 6.5h17v11h-17v-11zm0 1l8.5 5.5 8.5-5.5"
      />
    ),
  },
  {
    title: "CLIENT SERVICES",
    line1: "24/7 AI Support & Desk",
    line2: "Media · Growth · Automation",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
        d="M4.5 12a7.5 7.5 0 0115 0v4.5a2 2 0 01-2 2h-1.5v-5.5H19M4.5 12v4.5a2 2 0 002 2H8v-5.5H5"
      />
    ),
  },
];

export function Footer() {
  return (
    <footer id="contact" className="bg-[#151413] text-stone-300 border-t border-white/10">
      {/* Beesmart-inspired dark 2x2 contact panel + vertical links */}
      <div className="mx-auto max-w-7xl px-4 py-16 grid gap-12 lg:grid-cols-12 items-start">
        <div className="lg:col-span-7">
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-amberbrand">
              Connect With Nexwork
            </p>
            <h3 className="font-head font-extrabold text-2xl md:text-3xl text-white mt-1.5">
              Ready to build with our teams?
            </h3>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {contactCards.map((c) => (
              <div
                key={c.title}
                className="bg-[#1E1C1A] border border-white/10 hover:border-amberbrand/60 transition-colors p-6 text-center rounded-sm"
              >
                <p className="text-[11px] font-bold tracking-[0.18em] text-white uppercase">
                  {c.title}
                </p>
                <div className="mx-auto mt-2.5 mb-4 h-[2px] w-10 bg-amberbrand" />
                <div className="mx-auto mb-3 h-10 w-10 rounded-full bg-white/5 border border-white/10 grid place-items-center text-amberbrand">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor">
                    {c.icon}
                  </svg>
                </div>
                <p className="text-xs text-stone-300">{c.line1}</p>
                <p className="text-xs text-stone-400 mt-0.5">{c.line2}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 lg:pl-6 flex flex-col justify-between gap-8">
          <div>
            <NexworkBrand dark />
            <p className="mt-4 text-sm text-stone-400 leading-relaxed max-w-md">
              Nexwork unites trusted journalism, measurable digital marketing, and
              autonomous AI workflows inside one high-velocity organization.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 border-t border-white/10 pt-6">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-amberbrand mb-3">
                Verticals
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link href="/times-of-today" className="hover:text-white transition-colors">
                    Times of Today
                  </Link>
                </li>
                <li>
                  <Link href="/digital-marketing" className="hover:text-white transition-colors">
                    Digital Marketing
                  </Link>
                </li>
                <li>
                  <Link href="/ai-automation" className="hover:text-white transition-colors">
                    AI Automation
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-amberbrand mb-3">
                Quick Actions
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link href="/#about" className="hover:text-white transition-colors">
                    Who We Are
                  </Link>
                </li>
                <li>
                  <Link href="/#verticals" className="hover:text-white transition-colors">
                    Our Capabilities
                  </Link>
                </li>
                <li>
                  <Link href="/ai-automation#demo" className="hover:text-white transition-colors">
                    Book AI Demo
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-1">
            <img
              src="/images/nexwork-logo.png"
              alt="Nexwork Full Mark"
              className="h-11 rounded border border-white/10"
            />
            <span className="text-xs text-stone-400">
              Media · Growth · Intelligent Automation
            </span>
          </div>
        </div>
      </div>

      {/* Beesmart-inspired bold amber-gold bottom brand bar */}
      <div className="bg-amberbrand text-[#141414]">
        <div className="mx-auto max-w-7xl px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-head font-black text-xl tracking-tight">
            <span>nexwork</span>
            <span className="text-xs font-body font-bold uppercase tracking-widest bg-[#141414] text-amberbrand px-2 py-0.5 rounded">
              India
            </span>
          </div>
          <p className="text-xs font-semibold">
            © 2026 Nexwork. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
