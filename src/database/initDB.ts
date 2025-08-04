import { Client } from "pg";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";

dotenv.config();

async function initDb() {
  const { DB_USER, DB_HOST, DB_PORT, DB_PASSWORD, DB_NAME } = process.env;

  const adminClient = new Client({
    user: DB_USER,
    host: DB_HOST,
    password: DB_PASSWORD,
    port: Number(DB_PORT),
    database: "postgres", // connect to default DB to create the target one
  });

  await adminClient.connect();

  // Create the DB (if not exists)
  const dbCheck = await adminClient.query(
    `SELECT 1 FROM pg_database WHERE datname = $1`,
    [DB_NAME]
  );

  if (dbCheck.rowCount === 0) {
    await adminClient.query(`CREATE DATABASE ${DB_NAME}`);
    console.log(`✅ Database ${DB_NAME} created`);
  } else {
    console.log(`ℹ️ Database ${DB_NAME} already exists`);
  }

  await adminClient.end();

  // Now connect to the new DB to create tables
  const appClient = new Client({
    user: DB_USER,
    host: DB_HOST,
    password: DB_PASSWORD,
    port: Number(DB_PORT),
    database: DB_NAME,
  });

  await appClient.connect();

  const schema = fs.readFileSync(path.join(__dirname, "./schema.sql"), "utf-8");
  await appClient.query(schema);
  await appClient.end();

  console.log("✅ Tables created successfully.");
}

initDb().catch(err => {
  console.error("❌ Failed to initialize DB:", err);
  process.exit(1);
});
