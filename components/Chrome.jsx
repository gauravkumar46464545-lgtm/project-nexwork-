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
