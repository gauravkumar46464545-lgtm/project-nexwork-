import {NextResponse} from "next/server";import {checkPw,token} from "@/lib/auth";
export async function POST(req){const {password}=await req.json();
 if(!checkPw(password))return NextResponse.json({error:"Wrong password"},{status:401});
 const r=NextResponse.json({ok:true});
 r.cookies.set("nx_admin",token(),{httpOnly:true,sameSite:"lax",path:"/",maxAge:604800,secure:process.env.NODE_ENV==="production"});return r}
export async function DELETE(){const r=NextResponse.json({ok:true});r.cookies.delete("nx_admin");return r}
