export interface Episode {
  id: string;
  name: string;
  air_date?: string;
  episode_code?: string;
  character_urls?: string[]; // list of characters in urls
  url?: string;
  created_at: Date;
}
