import { Pool } from "pg";

const pool =
  globalThis.pgTool ??
  new Pool({
    connectionString: process.env.DATABASE_URL,
  });

if (process.env.NODE_ENV !== "production") {
  globalThis.pgTool = pool;
}

export default pool;
