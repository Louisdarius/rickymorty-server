import pool from "../database/client";
import { v4 as uuidv4 } from "uuid";
import { Favorite } from "../graphql/favorite/favoriteModel";

export async function addFavorite(
  user_id: string,
  entity_id: string,
  entity_type: "character" | "episode" | "location"
): Promise<Favorite> {
  const id = uuidv4();
  const result = await pool.query(
    `INSERT INTO favorites (id, user_id, entity_id, entity_type)
     VALUES ($1, $2, $3, $4)
     RETURNING id, user_id, entity_id, entity_type, created_at`,
    [id, user_id, entity_id, entity_type]
  );
  return result.rows[0];
}

export async function removeFavorite(
  user_id: string,
  entity_id: string,
  entity_type: string
): Promise<boolean> {
  const result = await pool.query(
    `DELETE FROM favorites WHERE user_id = $1 AND entity_id = $2 AND entity_type = $3`,
    [user_id, entity_id, entity_type]
  );
  return (result.rowCount ?? 0) > 0;
}

export async function getFavoritesByUser(user_id: string): Promise<Favorite[]> {
  const result = await pool.query(
    `SELECT id, user_id, entity_id, entity_type, created_at
     FROM favorites WHERE user_id = $1`,
    [user_id]
  );
  return result.rows;
}
export async function getFavoritesByEntity(
  entity_id: string,
  entity_type: "character" | "episode" | "location"
): Promise<Favorite[]> {
  const result = await pool.query(
    `SELECT id, user_id, entity_id, entity_type, created_at 
     FROM favorites WHERE entity_id = $1 AND entity_type = $2`,
    [entity_id, entity_type]
  );
  return result.rows;
}

export async function userFavoritedEntity(
  user_id: string,
  entity_id: string,
  entity_type: "character" | "episode" | "location"
): Promise<boolean> {
  const result = await pool.query(
    `SELECT 1 FROM favorites WHERE user_id = $1 AND entity_id = $2 AND entity_type = $3 LIMIT 1`,
    [user_id, entity_id, entity_type]
  );
  return (result.rowCount ?? 0) > 0;
}
