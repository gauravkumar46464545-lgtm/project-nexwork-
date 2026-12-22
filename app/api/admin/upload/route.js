import {NextResponse} from "next/server";import crypto from "crypto";import {isAdmin} from "@/lib/auth";
export async function POST(req){
 if(!isAdmin())return NextResponse.json({error:"Unauthorized"},{status:401});
 const {CLOUDINARY_CLOUD_NAME:c,CLOUDINARY_API_KEY:k,CLOUDINARY_API_SECRET:s}=process.env;
 if(!c||!k||!s)return NextResponse.json({error:"Cloudinary keys are missing. Fill CLOUDINARY_* in .env"},{status:400});
 const file=(await req.formData()).get("file");const ts=String(Math.floor(Date.now()/1000)),folder="nexwork";
 const signature=crypto.createHash("sha1").update(`folder=${folder}&timestamp=${ts}${s}`).digest("hex");
 const fd=new FormData();fd.append("file",file);fd.append("api_key",k);fd.append("timestamp",ts);fd.append("folder",folder);fd.append("signature",signature);
 const r=await fetch(`https://api.cloudinary.com/v1_1/${c}/image/upload`,{method:"POST",body:fd});const j=await r.json();
 return r.ok?NextResponse.json({url:j.secure_url}):NextResponse.json({error:j.error?.message||"Upload failed"},{status:400})}
