"use client";
import {useState} from "react";import {CATS} from "@/lib/cats";
const TABS=[["Site & Footer",["site"],"/"],["Home",["home"],"/"],["Breaking News",["tot","breaking"],"/times-of-today"],["Articles (all categories)",["tot","articles"],"/times-of-today"],["Video Bulletins",["tot","bulletins"],"/times-of-today"],["Digital Marketing",["dm"],"/digital-marketing"],["AI Automation",["ai"],"/ai-automation"]];
const get=(o,p)=>p.reduce((a,k)=>a[k],o);
const put=(o,p,v)=>!p.length?v:Array.isArray(o)?Object.assign([...o],{[p[0]]:put(o[p[0]],p.slice(1),v)}):{...o,[p[0]]:put(o[p[0]],p.slice(1),v)};
const blank=v=>typeof v==="string"?"":typeof v==="number"?0:typeof v==="boolean"?false:Array.isArray(v)?[]:Object.fromEntries(Object.entries(v).map(([k,x])=>[k,blank(x)]));
const nice=k=>String(k).replace(/([A-Z])/g," $1").replace(/^./,c=>c.toUpperCase());
const cls="w-full border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900";

export function Login(){
 const [p,setP]=useState("");const [e,setE]=useState("");
 async function go(ev){ev.preventDefault();const r=await fetch("/api/admin/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:p})});r.ok?location.reload():setE("Wrong password")}
 return <main className="min-h-screen grid place-items-center bg-[#141416] px-4"><form onSubmit={go} className="bg-white p-8 w-full max-w-sm grid gap-4">
  <h1 className="font-head font-black text-2xl">Nexwork Admin Panel</h1>
  <input type="password" autoFocus value={p} onChange={x=>setP(x.target.value)} placeholder="Password" className={cls}/>
  <button className="bg-[#141414] text-amberbrand font-bold py-3 hover:bg-amberbrand hover:text-[#141414]">Log in</button>
  {e&&<p className="text-red-600 text-sm" role="alert">{e}</p>}<a href="/" className="text-xs text-slate-500">← Back to site</a></form></main>}

function Up({on}){
 const [b,setB]=useState(false);
 async function pick(e){const f=e.target.files[0];if(!f)return;setB(true);const fd=new FormData();fd.append("file",f);
  const r=await fetch("/api/admin/upload",{method:"POST",body:fd});const j=await r.json();setB(false);j.url?on(j.url):alert(j.error)}
 return <label className="shrink-0 cursor-pointer bg-slate-900 text-white text-xs font-bold px-3 py-2 grid place-items-center">{b?"Uploading…":"Upload"}<input type="file" accept="image/*" hidden onChange={pick}/></label>}

function Body({v,on}){return v&&typeof v==="object"&&!Array.isArray(v)?<>{Object.keys(v).filter(k=>k!=="id").map(k=><F key={k} k={k} v={v[k]} on={n=>on({...v,[k]:n})}/>)}</>:<F k="Text" v={v} on={on}/>}

function List({k,v,on}){
 const title=(x,i)=>typeof x==="string"?(x.slice(0,60)||"(empty)"):(x.title||x.label||x.name||`Item ${i+1}`);
 const add=()=>{const t=v.length?blank(v[0]):"";if(t&&typeof t==="object"&&"id" in t)t.id="a"+Date.now();on([t,...v])};
 const swap=(i,j)=>{if(j<0||j>=v.length)return;const c=[...v];[c[i],c[j]]=[c[j],c[i]];on(c)};
 return <div className="grid gap-3"><div className="flex items-center justify-between"><h3 className="font-bold">{nice(k)} ({v.length})</h3><button type="button" onClick={add} className="bg-sky-deep text-white text-sm font-bold px-3 py-1.5">+ Add new</button></div>
 {v.map((x,i)=><details key={i} className="border border-slate-200 bg-slate-50"><summary className="cursor-pointer px-3 py-2 font-semibold">{title(x,i)}</summary>
  <div className="p-3 grid gap-3 bg-white"><Body v={x} on={n=>on(v.map((y,j)=>j===i?n:y))}/>
  <div className="flex gap-2 text-xs font-bold"><button type="button" onClick={()=>swap(i,i-1)} className="border px-2 py-1">↑ Up</button><button type="button" onClick={()=>swap(i,i+1)} className="border px-2 py-1">↓ Down</button><button type="button" onClick={()=>confirm("Delete this item?")&&on(v.filter((_,j)=>j!==i))} className="border border-red-500 text-red-600 px-2 py-1 ml-auto">Delete</button></div></div></details>)}</div>}

function F({k,v,on}){
 if(typeof v==="boolean")return <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={v} onChange={e=>on(e.target.checked)}/>{nice(k)}</label>;
 if(Array.isArray(v))return <List k={k} v={v} on={on}/>;
 if(v&&typeof v==="object")return <fieldset className="border border-slate-200 p-4 grid gap-3"><legend className="px-2 font-bold">{nice(k)}</legend><Body v={v} on={on}/></fieldset>;
 const lab=<span className="text-xs font-bold text-slate-600">{nice(k)}</span>;
 if(typeof v==="number")return <label className="grid gap-1">{lab}<input type="number" className={cls} value={v} onChange={e=>on(Number(e.target.value))}/></label>;
 if(k==="category")return <label className="grid gap-1">{lab}<select className={cls} value={v} onChange={e=>on(e.target.value)}>{CATS.map(([s,n])=><option key={s} value={s}>{n}</option>)}</select></label>;
 if(/image/i.test(k))return <div className="grid gap-1">{lab}{v&&<img src={v} alt="" className="h-24 w-auto object-cover self-start"/>}<div className="flex gap-2"><input className={cls} value={v} onChange={e=>on(e.target.value)} placeholder="/images/file.jpg or https://…"/><Up on={on}/></div></div>;
 const long=v.length>70||/summary|body|text|paragraph/i.test(k);
 return <label className="grid gap-1">{lab}{long?<textarea rows={k==="body"?8:3} className={cls} value={v} onChange={e=>on(e.target.value)}/>:<input className={cls} value={v} onChange={e=>on(e.target.value)}/>}</label>}

export function Panel({initial,mongo,cloud}){
 const [d,setD]=useState(initial);const [t,setT]=useState(0);const [msg,setMsg]=useState("");
 const [, p, href]=TABS[t];
 async function save(){setMsg("Saving…");const r=await fetch("/api/admin/content",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(d)});const j=await r.json();
  setMsg(r.ok?(j.via==="mongodb"?"Saved to MongoDB. Live on the site now.":"Saved to a local file (works on your computer only). Add MONGODB_URI to save online."):j.error)}
 async function out(){await fetch("/api/admin/login",{method:"DELETE"});location.reload()}
 const chip=(ok,l)=><span className={`text-xs font-bold px-2 py-1 ${ok?"bg-green-100 text-green-800":"bg-amber-100 text-amber-800"}`}>{l}: {ok?"connected":"not set"}</span>;
 return <div className="min-h-screen bg-slate-100 text-slate-900 font-body">
  <header className="sticky top-0 z-40 bg-[#141416] text-white px-4 py-3 flex flex-wrap items-center gap-3">
   <h1 className="font-head font-black text-lg mr-auto">Nexwork Admin Panel</h1>{chip(mongo,"MongoDB")}{chip(cloud,"Cloudinary")}
   <a href={href} target="_blank" className="text-sm underline">View page ↗</a>
   <button onClick={save} className="bg-amberbrand text-[#141414] font-bold px-5 py-2">Save changes</button>
   <button onClick={out} className="text-sm border border-white/40 px-3 py-2">Log out</button></header>
  {msg&&<p role="status" className="bg-white border-b px-4 py-2 text-sm font-semibold">{msg}</p>}
  <div className="mx-auto max-w-6xl p-4 grid gap-4 md:grid-cols-[230px_1fr]">
   <nav aria-label="Sections" className="flex md:grid gap-1 overflow-x-auto md:content-start">{TABS.map(([n],i)=><button key={n} onClick={()=>setT(i)} className={`text-left whitespace-nowrap px-3 py-2 text-sm font-semibold ${i===t?"bg-[#141414] text-amberbrand":"bg-white hover:bg-slate-200"}`}>{n}</button>)}
    <p className="hidden md:block text-xs text-slate-500 mt-4">Category pages (National, Politics, Business, Technology, States, Opinion) fill automatically from the Articles list.</p></nav>
   <main className="bg-white p-5 grid gap-4 content-start"><F k={p[p.length-1]} v={get(d,p)} on={v=>setD(put(d,p,v))}/></main></div></div>}
