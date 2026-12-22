import crypto from "crypto";import {cookies} from "next/headers";
const pw=()=>process.env.ADMIN_PASSWORD||"1111";
export const token=()=>crypto.createHmac("sha256",process.env.ADMIN_SECRET||"nexwork-secret").update(pw()).digest("hex");
export const isAdmin=()=>cookies().get("nx_admin")?.value===token();
export const checkPw=p=>p===pw();
