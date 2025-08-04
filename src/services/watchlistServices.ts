import pool from "../database/client";
import { v4 as uuidv4 } from "uuid";
import { Watchlist } from "../graphql/watchlist/watchlistModel";

export async function addToWatchlist(
  user_id: string,
  episode_id: string,
  note?: string
): Promise<Watchlist> {
  const id = uuidv4();
  const result = await pool.query(
    `INSERT INTO watchlists (id, user_id, episode_id, note)
     VALUES ($1, $2, $3, $4)
     ON CONFLICT (user_id, episode_id) DO UPDATE SET note = $4
     RETURNING *`,
    [id, user_id, episode_id, note]
  );
  return result.rows[0];
}

export async function markWatched(
  user_id: string,
  episode_id: string,
  watched: boolean
): Promise<Watchlist> {
  const result = await pool.query(
    `UPDATE watchlists SET watched = $3
     WHERE user_id = $1 AND episode_id = $2
     RETURNING *`,
    [user_id, episode_id, watched]
  );
  return result.rows[0];
}

export async function removeFromWatchlist(
  user_id: string,
  episode_id: string
): Promise<boolean> {
  const result = await pool.query(
    `DELETE FROM watchlists WHERE user_id = $1 AND episode_id = $2`,
    [user_id, episode_id]
  );
  return (result.rowCount ?? 0) > 0;
}

export async function getWatchlist(user_id: string): Promise<Watchlist[]> {
  const result = await pool.query(
    `SELECT * FROM watchlists WHERE user_id = $1 ORDER BY created_at DESC`,
    [user_id]
  );
  return result.rows;
}
