-- Drop tables in correct order to handle foreign key constraints
DROP TABLE IF EXISTS episode_characters CASCADE;
DROP TABLE IF EXISTS favorites CASCADE;
DROP TABLE IF EXISTS comments CASCADE;
DROP TABLE IF EXISTS ratings CASCADE;
DROP TABLE IF EXISTS watchlists CASCADE;
DROP TABLE IF EXISTS characters CASCADE;
DROP TABLE IF EXISTS episodes CASCADE;
DROP TABLE IF EXISTS locations CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- Create users table first (if not exists)
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY,
    username VARCHAR(128) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Insert default user if not exists
INSERT INTO users (id, username, email) 
VALUES ('77cc0b41-2f86-4d01-938b-90a9cb316342', 'default_user', 'default@example.com')
ON CONFLICT (id) DO NOTHING;

-- favorites.sql
CREATE TABLE IF NOT EXISTS favorites (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    entity_id UUID NOT NULL,
    entity_type VARCHAR(16) NOT NULL CHECK (entity_type IN ('character', 'episode', 'location')),
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    UNIQUE (user_id, entity_id, entity_type) -- Prevent duplicate favorites
);

-- locations.sql (create before characters since characters reference locations)
CREATE TABLE IF NOT EXISTS locations (
    id UUID PRIMARY KEY,
    name VARCHAR(128) NOT NULL,
    type VARCHAR(64),
    dimension VARCHAR(64),
    resident_urls TEXT[],          -- array of character resident URLs
    url TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- characters.sql
CREATE TABLE IF NOT EXISTS characters (
    id UUID PRIMARY KEY,
    name VARCHAR(128) NOT NULL,
    status VARCHAR(32),          -- Alive, Dead, or unknown
    species VARCHAR(64),
    type VARCHAR(64),            -- e.g. "Human", "Alien", etc.
    gender VARCHAR(32),          -- Female, Male, Genderless, unknown
    origin_name VARCHAR(128),
    origin_url TEXT,
    location_name VARCHAR(128),
    location_url TEXT,
    location_id UUID REFERENCES locations(id) ON DELETE SET NULL,
    image TEXT,                  -- image url
    episode_urls TEXT[],         -- array of episode URLs the character appeared in
    url TEXT,                   -- the character's own API url
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- episodes.sql
CREATE TABLE IF NOT EXISTS episodes (
    id UUID PRIMARY KEY,
    name VARCHAR(128) NOT NULL,
    air_date VARCHAR(64),         -- original air date string
    episode_code VARCHAR(32),     -- e.g. "S01E01"
    character_urls TEXT[],        -- array of character URLs appearing in this episode
    url TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Comments.sql
CREATE TABLE IF NOT EXISTS comments (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    entity_id UUID NOT NULL,           -- references characters/episodes/locations
    entity_type VARCHAR(16) NOT NULL CHECK (entity_type IN ('character', 'episode', 'location')),
    text TEXT NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Rating.sql
CREATE TABLE IF NOT EXISTS ratings (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    entity_id UUID NOT NULL,
    entity_type VARCHAR(16) NOT NULL CHECK (entity_type IN ('character', 'episode', 'location')),
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    review TEXT,                      -- Optional: user review text
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    UNIQUE (user_id, entity_id, entity_type)  -- 1 rating per user per entity
);

-- watchlist.sql
CREATE TABLE IF NOT EXISTS watchlists (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    episode_id UUID NOT NULL,
    watched BOOLEAN DEFAULT FALSE,
    note TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    UNIQUE (user_id, episode_id)
);

-- episode_characters.sql
CREATE TABLE IF NOT EXISTS episode_characters (
  episode_id UUID NOT NULL REFERENCES episodes(id) ON DELETE CASCADE,
  character_id UUID NOT NULL REFERENCES characters(id) ON DELETE CASCADE,
  PRIMARY KEY (episode_id, character_id)
);





