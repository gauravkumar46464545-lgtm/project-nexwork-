import Link from "next/link";
import { NexworkBrand } from "./Chrome";
import AdminLink from "./AdminLink";
import { getContent } from "@/lib/content";

const contactCards = (s) => [
  {
    title: "VISIT OUR OFFICE",
    line1: s.officeName,
    line2: s.address,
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
    line1: s.hours,
    line2: s.phone,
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
    line1: s.email,
    line2: s.email2,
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
    line1: s.service1,
    line2: s.service2,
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

export default async function Footer() {
  const { site: s } = await getContent();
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
            {contactCards(s).map((c) => (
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
              {s.about}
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
          <div className="flex items-center gap-4"><p className="text-xs font-semibold">© 2026 Nexwork. All rights reserved.</p><AdminLink /></div>
        </div>
      </div>
    </footer>
  );
}
