import pool from "../database/client";
import { Character } from "../graphql/character/characterModel";

type CharacterFilter = {
  status?: string;
  species?: string;
  gender?: string;
  nameContains?: string;
  limit?: number;
  offset?: number;
};

export async function getCharacters(
  filter: CharacterFilter = {}
): Promise<Character[]> {
  const {
    status,
    species,
    gender,
    nameContains,
    limit = 20,
    offset = 0,
  } = filter;

  const conditions: string[] = [];
  const values: any[] = [];
  let idx = 1;

  if (status) {
    conditions.push(`status = $${idx++}`);
    values.push(status);
  }
  if (species) {
    conditions.push(`species ILIKE $${idx++}`);
    values.push(`%${species}%`);
  }
  if (gender) {
    conditions.push(`gender = $${idx++}`);
    values.push(gender);
  }
  if (nameContains) {
    conditions.push(`name ILIKE $${idx++}`);
    values.push(`%${nameContains}%`);
  }

  let query = "SELECT * FROM characters";
  if (conditions.length) {
    query += " WHERE " + conditions.join(" AND ");
  }
  query += ` ORDER BY name ASC LIMIT $${idx++} OFFSET $${idx++}`;
  values.push(limit, offset);

  const result = await pool.query(query, values);
  return result.rows;
}

export async function getCharacterById(id: string): Promise<Character | null> {
  const result = await pool.query("SELECT * FROM characters WHERE id = $1", [
    id,
  ]);
  return result.rows[0] || null;
}

export async function getCharactersCount(
  filter: CharacterFilter = {}
): Promise<number> {
  const { status, species, nameContains } = filter;

  const conditions: string[] = [];
  const values: any[] = [];
  let idx = 1;

  if (status) {
    conditions.push(`status = $${idx++}`);
    values.push(status);
  }
  if (species) {
    conditions.push(`species ILIKE $${idx++}`);
    values.push(`%${species}%`);
  }
  if (nameContains) {
    conditions.push(`name ILIKE $${idx++}`);
    values.push(`%${nameContains}%`);
  }

  let query = "SELECT COUNT(*) AS total FROM characters";
  if (conditions.length > 0) {
    query += " WHERE " + conditions.join(" AND ");
  }

  const result = await pool.query(query, values);
  return parseInt(result.rows[0].total, 10);
}

export async function getCharactersByLocationId(
  locationId: string
): Promise<Character[]> {
  const result = await pool.query(
    "SELECT * FROM characters WHERE location_id = $1 ORDER BY name ASC",
    [locationId]
  );
  return result.rows;
}
