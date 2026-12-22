import {getContent} from "@/lib/content";import TotClient from "./TotClient";
export const dynamic="force-dynamic";
export default async function TOT(){const c=await getContent();return <TotClient data={c.tot} active="all"/>}
