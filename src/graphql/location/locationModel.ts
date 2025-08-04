export interface Location {
  id: string;
  name: string;
  type?: string;
  dimension?: string;
  resident_urls?: string[]; // list of residents in urls
  url?: string;
  created_at: Date;
}
