import pool from "../database/client";
import { v4 as uuidv4 } from "uuid";
import { Comment } from "../graphql/comment/commentModel";

export async function addComment(
  user_id: string,
  entity_id: string,
  entity_type: "character" | "episode" | "location",
  text: string
): Promise<Comment> {
  const id = uuidv4();
  const result = await pool.query(
    `INSERT INTO comments (id, user_id, entity_id, entity_type, text)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [id, user_id, entity_id, entity_type, text]
  );
  return result.rows[0];
}

export async function deleteComment(id: string): Promise<boolean> {
  const result = await pool.query(`DELETE FROM comments WHERE id = $1`, [id]);
  return (result.rowCount ?? 0) > 0;
}

export async function getComments(
  entity_id: string,
  entity_type: string
): Promise<Comment[]> {
  const result = await pool.query(
    `SELECT * FROM comments WHERE entity_id = $1 AND entity_type = $2 ORDER BY created_at DESC`,
    [entity_id, entity_type]
  );
  return result.rows;
}

export async function getCommentsByUser(user_id: string): Promise<Comment[]> {
  const result = await pool.query(
    `SELECT * FROM comments WHERE user_id = $1 ORDER BY created_at DESC`,
    [user_id]
  );
  return result.rows;
}

export async function getCommentsByEntity(
  entity_id: string,
  entity_type: string
): Promise<Comment[]> {
  const result = await pool.query(
    `SELECT id, user_id, text, created_at FROM comments WHERE entity_id = $1 AND entity_type = $2 ORDER BY created_at DESC`,
    [entity_id, entity_type]
  );
  return result.rows;
}
