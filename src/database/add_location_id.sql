-- Add location_id column to characters table if it doesn't exist
DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'characters' AND column_name = 'location_id'
    ) THEN
        ALTER TABLE characters ADD COLUMN location_id UUID REFERENCES locations(id) ON DELETE SET NULL;
    END IF;
END $$;

-- Update characters to set location_id based on location_name if possible
UPDATE characters 
SET location_id = (
    SELECT l.id 
    FROM locations l 
    WHERE l.name = characters.location_name
    LIMIT 1
)
WHERE location_id IS NULL AND location_name IS NOT NULL; 