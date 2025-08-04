import { Client } from "pg";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";

dotenv.config();

async function updateSchema() {
  const { DB_USER, DB_HOST, DB_PORT, DB_PASSWORD, DB_NAME } = process.env;

  const client = new Client({
    user: DB_USER,
    host: DB_HOST,
    password: DB_PASSWORD,
    port: Number(DB_PORT),
    database: DB_NAME,
  });

  await client.connect();

  try {
    const updateSchema = fs.readFileSync(path.join(__dirname, "./add_location_id.sql"), "utf-8");
    await client.query(updateSchema);
    console.log("✅ Schema updated successfully.");
  } catch (error) {
    console.error("❌ Failed to update schema:", error);
    throw error;
  } finally {
    await client.end();
  }
}

updateSchema().catch(err => {
  console.error("❌ Failed to update schema:", err);
  process.exit(1);
}); 