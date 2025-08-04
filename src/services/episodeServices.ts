import pool from "../database/client";
import { Episode } from "../graphql/episode/episodeModel";
import { Character } from "../graphql/character/characterModel";

export async function getEpisodes(args?: {
  page?: number;
  limit?: number;
  search?: string;
}): Promise<Episode[]> {
  const page = args?.page ?? 1;
  const limit = args?.limit ?? 20;
  const search = args?.search ?? "";

  const offset = (page - 1) * limit;

  if (search.trim()) {
    const result = await pool.query(
      `SELECT * FROM episodes WHERE LOWER(name) LIKE $1 ORDER BY air_date DESC LIMIT $2 OFFSET $3`,
      [`%${search.toLowerCase()}%`, limit, offset]
    );
    return result.rows;
  }

  const result = await pool.query(
    `SELECT * FROM episodes ORDER BY air_date DESC LIMIT $1 OFFSET $2`,
    [limit, offset]
  );
  return result.rows;
}

export async function getEpisodeById(id: string): Promise<Episode | null> {
  const result = await pool.query(`SELECT * FROM episodes WHERE id = $1`, [id]);
  return result.rows[0] || null;
}

export async function getCharactersByEpisodeId(
  episodeId: string
): Promise<Character[]> {
  const result = await pool.query(
    `SELECT c.* FROM characters c
     JOIN episode_characters ec ON c.id = ec.character_id
     WHERE ec.episode_id = $1`,
    [episodeId]
  );
  return result.rows;
}
