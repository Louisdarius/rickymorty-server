export interface Rating {
  id: string;
  user_id: string;
  entity_id: string;
  entity_type: "character" | "episode" | "location";
  rating: number;
  review?: string;
  created_at: Date;
}
