"use client";
import Link from "next/link";import {useState} from "react";
const links=[["/","Home"],["/#about","About Us"],["/times-of-today","Times of Today"],["/digital-marketing","Digital Marketing"],["/ai-automation","AI Automation"]];
export function Nav(){const [o,setO]=useState(false);return(
<header className="sticky top-0 z-50 bg-char/95 backdrop-blur text-white border-b border-white/10">
<div className="mx-auto max-w-7xl flex items-center justify-between px-4 h-16">
<Link href="/"><img src="/images/nexwork-logo.png" alt="Nexwork" className="h-10 w-auto"/></Link>
<nav className="hidden md:flex gap-8 text-sm font-medium">{links.map(([h,t])=><Link key={t} href={h} className="hover:text-sun transition-colors">{t}</Link>)}</nav>
<Link href="/#contact" className="hidden md:inline-block rounded bg-sun text-char font-bold px-5 py-2 hover:bg-sky hover:text-white transition-colors">Contact Us</Link>
<button className="md:hidden p-2" aria-label="Menu" aria-expanded={o} onClick={()=>setO(!o)}>☰</button></div>
{o&&<div className="md:hidden px-4 pb-4 grid gap-3">{links.map(([h,t])=><Link key={t} href={h} onClick={()=>setO(false)}>{t}</Link>)}<Link href="/#contact" className="rounded bg-sun text-char font-bold px-4 py-2 text-center">Contact Us</Link></div>}
</header>)}
export function Footer(){return(
<footer id="contact" className="bg-char text-slate-300 mt-0">
<div className="mx-auto max-w-7xl px-4 py-14 grid gap-10 md:grid-cols-4">
<div><img src="/images/nexwork-logo.png" alt="Nexwork" className="h-12 mb-4"/><p className="text-sm">Media, marketing and automation under one roof.</p></div>
<div><h4 className="font-head font-bold text-white mb-3">Verticals</h4><ul className="space-y-2 text-sm"><li><Link href="/times-of-today">Times of Today</Link></li><li><Link href="/digital-marketing">Digital Marketing</Link></li><li><Link href="/ai-automation">AI Automation</Link></li></ul></div>
<div><h4 className="font-head font-bold text-white mb-3">Contact</h4><p className="text-sm">hello@nexwork.example<br/>+91 00000 00000<br/>Varanasi, Uttar Pradesh</p></div>
<div><h4 className="font-head font-bold text-white mb-3">Follow</h4><ul className="space-y-2 text-sm"><li><a href="#">LinkedIn</a></li><li><a href="#">X / Twitter</a></li><li><a href="#">Instagram</a></li><li><a href="#">YouTube</a></li></ul></div></div>
<div className="border-t border-white/10 text-center text-xs py-4">© 2026 Nexwork. All rights reserved.</div></footer>)}
