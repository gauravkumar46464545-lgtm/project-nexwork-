import fs from "fs/promises";
import {defaults} from "./defaults";
import {getDb} from "./db";
const FILE=".data/content.json";
const isO=v=>v&&typeof v==="object"&&!Array.isArray(v);
function merge(b,o){if(!isO(b)||!isO(o))return o===undefined?b:o;const r={...b};for(const k in o)r[k]=merge(b[k],o[k]);return r}
export async function getContent(){
 let saved=null;
 try{const db=await getDb();saved=db?(await db.collection("content").findOne({_id:"site"}))?.data:JSON.parse(await fs.readFile(FILE,"utf8"))}catch{}
 return saved?merge(defaults,saved):defaults}
export async function saveContent(data){
 const db=await getDb();
 if(db){await db.collection("content").updateOne({_id:"site"},{$set:{data,updatedAt:new Date()}},{upsert:true});return "mongodb"}
 await fs.mkdir(".data",{recursive:true});await fs.writeFile(FILE,JSON.stringify(data));return "file"}
