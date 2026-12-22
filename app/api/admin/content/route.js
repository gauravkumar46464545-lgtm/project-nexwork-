import {NextResponse} from "next/server";import {isAdmin} from "@/lib/auth";import {getContent,saveContent} from "@/lib/content";
const no=()=>NextResponse.json({error:"Unauthorized"},{status:401});
export async function GET(){if(!isAdmin())return no();return NextResponse.json(await getContent())}
export async function PUT(req){if(!isAdmin())return no();
 try{const via=await saveContent(await req.json());return NextResponse.json({ok:true,via})}
 catch(e){return NextResponse.json({error:"Could not save. Set MONGODB_URI in your environment variables. ("+e.message+")"},{status:500})}}
