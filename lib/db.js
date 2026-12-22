import {MongoClient} from "mongodb";
export async function getDb(){const u=process.env.MONGODB_URI;if(!u)return null;
global._nxMongo=global._nxMongo||new MongoClient(u).connect();
return (await global._nxMongo).db(process.env.MONGODB_DB||"nexwork")}
