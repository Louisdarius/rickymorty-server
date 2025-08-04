export interface Character {
  id: string; // UUID
  name: string;
  status?: string;
  species?: string;
  type?: string;
  gender?: string;
  origin_name?: string;
  origin_url?: string;
  location_name?: string;
  location_url?: string;
  image?: string;
  episode_urls?: string[]; // list of episode URLs
  url?: string;
  created_at: Date;
}
