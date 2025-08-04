import pool from "../database/client";
import { v4 as uuidv4 } from "uuid";
import { Rating } from "../graphql/rating/ratingModel";

export async function addRating(
  user_id: string,
  entity_id: string,
  entity_type: string,
  rating: number,
  review?: string
): Promise<Rating> {
  const id = uuidv4();
  const result = await pool.query(
    `INSERT INTO ratings (id, user_id, entity_id, entity_type, rating, review)
     VALUES ($1, $2, $3, $4, $5, $6)
     ON CONFLICT (user_id, entity_id, entity_type) DO UPDATE SET rating = $5, review = $6
     RETURNING *`,
    [id, user_id, entity_id, entity_type, rating, review]
  );
  return result.rows[0];
}

export async function deleteRating(id: string): Promise<boolean> {
  const result = await pool.query(`DELETE FROM ratings WHERE id = $1`, [id]);
  return (result.rowCount ?? 0) > 0;
}

export async function getRatings(
  entity_id: string,
  entity_type: string
): Promise<Rating[]> {
  const result = await pool.query(
    `SELECT * FROM ratings WHERE entity_id = $1 AND entity_type = $2 ORDER BY created_at DESC`,
    [entity_id, entity_type]
  );
  return result.rows;
}

export async function getRatingsByUser(user_id: string): Promise<Rating[]> {
  const result = await pool.query(
    `SELECT * FROM ratings WHERE user_id = $1 ORDER BY created_at DESC`,
    [user_id]
  );
  return result.rows;
}

export async function getAverageRating(
  entity_id: string,
  entity_type: string
): Promise<number | null> {
  const res = await pool.query(
    `SELECT AVG(rating)::numeric(10,2) AS avg FROM ratings WHERE entity_id = $1 AND entity_type = $2`,
    [entity_id, entity_type]
  );
  return res.rows[0]?.avg !== null ? Number(res.rows[0]?.avg) : null;
}

export async function getUserRating(
  user_id: string,
  entity_id: string,
  entity_type: string
): Promise<number | null> {
  const res = await pool.query(
    `SELECT rating FROM ratings WHERE user_id = $1 AND entity_id = $2 AND entity_type = $3 LIMIT 1`,
    [user_id, entity_id, entity_type]
  );
  return res.rows[0]?.rating ?? null;
}
