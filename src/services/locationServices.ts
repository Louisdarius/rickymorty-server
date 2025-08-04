import pool from "../database/client";
import { Location } from "../graphql/location/locationModel";

type LocationFilter = {
  page?: number;
  limit?: number;
  search?: string;
};

export async function getLocations(filter: LocationFilter = {}): Promise<Location[]> {
  const { page = 1, limit = 20, search } = filter;
  const offset = (page - 1) * limit;

  let query = "SELECT * FROM locations";
  const values: any[] = [];
  let idx = 1;

  if (search) {
    query += ` WHERE name ILIKE $${idx++}`;
    values.push(`%${search}%`);
  }

  query += ` ORDER BY name ASC LIMIT $${idx++} OFFSET $${idx++}`;
  values.push(limit, offset);

  const result = await pool.query(query, values);
  return result.rows;
}

export async function getLocationById(id: string): Promise<Location | null> {
  const result = await pool.query("SELECT * FROM locations WHERE id = $1", [
    id,
  ]);
  return result.rows[0] || null;
}
