"use client";import {useEffect,useState} from "react";
export default function Clock(){const [n,setN]=useState(null);useEffect(()=>{setN(new Date());const i=setInterval(()=>setN(new Date()),1000);return()=>clearInterval(i)},[]);
return <div className="text-sm text-right text-slate-600 min-w-[12rem]">{n?<><div className="font-bold">{n.toLocaleDateString("en-IN",{weekday:"long",day:"numeric",month:"long",year:"numeric"})}</div><div>{n.toLocaleTimeString("en-IN")} IST</div></>:null}</div>}
