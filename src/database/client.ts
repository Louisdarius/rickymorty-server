import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config(); // this loads the variables from .env into process.env

const pool = new Pool({
  user: process.env.DB_USER, // e.g. myuser
  host: process.env.DB_HOST,
  database: process.env.DB_NAME, // e.g. mydb
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT) || 5432,
});

export default pool;
