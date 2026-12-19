"use client";import {useEffect,useState} from "react";
export default function Toc({items}){const [a,setA]=useState(items[0][0]);
useEffect(()=>{const o=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&setA(e.target.id)),{rootMargin:"-20% 0px -70% 0px"});items.forEach(([id])=>{const el=document.getElementById(id);el&&o.observe(el)});return()=>o.disconnect()},[]);
return(<aside className="hidden lg:block"><nav aria-label="Table of contents" className="sticky top-6 border-l-2 border-slate-200 pl-4"><p className="font-bold mb-3">Table of Contents</p><ul className="space-y-3 text-sm">{items.map(([id,t])=><li key={id}><a href={`#${id}`} className={a===id?"text-sky-deep font-bold":"text-slate-600 hover:text-slate-900"}>{t}</a></li>)}</ul></nav></aside>)}
