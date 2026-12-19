import "./globals.css";
import {Archivo,Inter,Source_Serif_4} from "next/font/google";
const head=Archivo({subsets:["latin"],weight:["600","800","900"],variable:"--f-head"});
const body=Inter({subsets:["latin"],variable:"--f-body"});
const serif=Source_Serif_4({subsets:["latin"],variable:"--f-serif"});
export const metadata={title:"Nexwork — Media, Growth & Intelligent Automation",description:"Nexwork is a multi-vertical media, marketing and technology brand."};
export default function Root({children}){return(<html lang="en"><body className={`${head.variable} ${body.variable} ${serif.variable} bg-white text-slate-900 antialiased`}>{children}</body></html>)}
