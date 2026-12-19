export default function Robot({className=""}){return(
<svg viewBox="0 0 240 280" className={`float ${className}`} role="img" aria-label="Nexwork AI robot mascot">
<line x1="120" y1="18" x2="120" y2="48" stroke="#94A3B8" strokeWidth="4"/><circle cx="120" cy="14" r="9" fill="#FACC15"/>
<rect x="40" y="48" width="160" height="120" rx="36" fill="#1E293B" stroke="#0EA5E9" strokeWidth="4"/>
<rect x="58" y="68" width="124" height="70" rx="24" fill="#020617"/>
<g fill="#38BDF8" style={{filter:"drop-shadow(0 0 8px #0EA5E9)"}}><ellipse className="eye" cx="94" cy="102" rx="16" ry="18"/><ellipse className="eye" cx="146" cy="102" rx="16" ry="18"/></g>
<path d="M104 150 q16 10 32 0" stroke="#FACC15" strokeWidth="4" fill="none" strokeLinecap="round"/>
<rect x="22" y="86" width="14" height="40" rx="7" fill="#0284C7"/><rect x="204" y="86" width="14" height="40" rx="7" fill="#0284C7"/>
<rect x="56" y="178" width="128" height="86" rx="26" fill="#1E293B" stroke="#0EA5E9" strokeWidth="4"/>
<path d="M96 200l16 16-16 16M124 200l16 16-16 16" stroke="#FACC15" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
<circle cx="168" cy="216" r="6" fill="#0EA5E9"/></svg>)}
