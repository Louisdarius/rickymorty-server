import fetch from "node-fetch";
import { v4 as uuidv4 } from "uuid";
import pool from "../database/client";

// Helper to fetch all results for paged APIs
async function fetchAllPages(baseUrl: string) {
  let results: any[] = [];
  let url = baseUrl;
  while (url) {
    const res = await fetch(url);
    const contentType = res.headers.get("content-type");
    if (!contentType || !contentType.includes("application/json")) {
      const text = await res.text();
      throw new Error(`Expected JSON but got: ${text.substring(0, 200)}`);
    }
    const json: any = await res.json();
    results = results.concat(json.results);
    url = json.info.next;
  }
  return results;
}

async function importCharacters() {
  const characters = await fetchAllPages(
    "https://rickandmortyapi.com/api/character"
  );
  for (const c of characters) {
    const id = uuidv4();
    await pool.query(
      `INSERT INTO characters (
        id, name, status, species, type, gender,
        origin_name, origin_url, location_name, location_url,
        image, episode_urls, url, created_at
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,NOW()) ON CONFLICT DO NOTHING`,
      [
        id,
        c.name,
        c.status,
        c.species,
        c.type,
        c.gender,
        c.origin?.name || null,
        c.origin?.url || null,
        c.location?.name || null,
        c.location?.url || null,
        c.image,
        c.episode || [],
        c.url,
      ]
    );
  }
  console.log(`Imported ${characters.length} characters.`);
}

async function importEpisodes() {
  const episodes = await fetchAllPages(
    "https://rickandmortyapi.com/api/episode"
  );
  for (const e of episodes) {
    const id = uuidv4();
    await pool.query(
      `INSERT INTO episodes (
        id, name, air_date, episode_code,
        character_urls, url, created_at
      ) VALUES ($1,$2,$3,$4,$5,$6,NOW()) ON CONFLICT DO NOTHING`,
      [id, e.name, e.air_date, e.episode, e.characters || [], e.url]
    );
  }
  console.log(`Imported ${episodes.length} episodes.`);
}

async function importLocations() {
  const locations = await fetchAllPages(
    "https://rickandmortyapi.com/api/location"
  );
  for (const l of locations) {
    const id = uuidv4();
    await pool.query(
      `INSERT INTO locations (
        id, name, type, dimension,
        resident_urls, url, created_at
      ) VALUES ($1,$2,$3,$4,$5,$6,NOW()) ON CONFLICT DO NOTHING`,
      [id, l.name, l.type, l.dimension, l.residents || [], l.url]
    );
  }
  console.log(`Imported ${locations.length} locations.`);
}

async function main() {
  await importCharacters();
  await importEpisodes();
  await importLocations();
  process.exit(0);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
