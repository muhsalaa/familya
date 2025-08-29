import "dotenv/config";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export const db = drizzle(pool, {
  schema,
});

// import "dotenv/config";
// import { drizzle } from "drizzle-orm/neon-http";
// import { neonConfig, neon } from "@neondatabase/serverless";

// import ws from "ws";

// neonConfig.webSocketConstructor = ws;
// // To work in edge environments (Cloudflare Workers, Vercel Edge, etc.), enable querying over fetch
// neonConfig.poolQueryViaFetch = true;

// const sql = neon(process.env.DATABASE_URL as string);

// export const db = drizzle({ client: sql });
