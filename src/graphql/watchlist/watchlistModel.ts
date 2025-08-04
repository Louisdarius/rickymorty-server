export interface Watchlist {
  id: string;
  user_id: string;
  episode_id: string;
  watched?: boolean;
  note?: string;
  created_at: Date;
}
