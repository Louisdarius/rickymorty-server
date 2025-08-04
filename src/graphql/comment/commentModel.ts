export interface Comment {
  id: string;
  user_id: string;
  entity_id: string;
  entity_type: "character" | "episode" | "location";
  text: string;
  created_at: Date;
}
