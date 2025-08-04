export interface Favorite {
  id: string; // uuid
  user_id: string;
  entity_id: string;
  entity_type: "character" | "episode" | "location";
  created_at: Date;
}
