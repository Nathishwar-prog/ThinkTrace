import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import * as baseSchema from "./schema";
import * as contentSchema from "./content-schema";
const schema = { ...baseSchema, ...contentSchema };
let instance: ReturnType<typeof createDatabase> | undefined;
export function createDatabase(url: string) {
  const sql = postgres(url, { max: 5, prepare: false });
  return { db: drizzle(sql, { schema }), sql };
}
export function database() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is required");
  return (instance ??= createDatabase(url));
}
