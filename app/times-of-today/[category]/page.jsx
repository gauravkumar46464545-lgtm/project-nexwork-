import {notFound} from "next/navigation";import {getContent} from "@/lib/content";import {CATS} from "@/lib/cats";import TotClient from "../TotClient";
export const dynamic="force-dynamic";
export async function generateMetadata({params}){const c=CATS.find(x=>x[0]===params.category);return {title:c?`${c[1]} — Times of Today`:"Times of Today"}}
export default async function Cat({params}){if(!CATS.some(x=>x[0]===params.category))notFound();const c=await getContent();return <TotClient data={c.tot} active={params.category}/>}
