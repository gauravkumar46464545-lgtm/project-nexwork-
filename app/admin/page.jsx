import {isAdmin} from "@/lib/auth";import {getContent} from "@/lib/content";import {Login,Panel} from "./Admin";
export const dynamic="force-dynamic";
export const metadata={title:"Admin Panel — Nexwork",robots:{index:false,follow:false}};
export default async function Admin(){
 if(!isAdmin())return <Login/>;
 return <Panel initial={await getContent()} mongo={!!process.env.MONGODB_URI} cloud={!!process.env.CLOUDINARY_API_KEY}/>}
