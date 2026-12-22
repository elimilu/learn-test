-- Selected learner track / persona (default, finance, marketing, product).
ALTER TABLE users ADD COLUMN IF NOT EXISTS persona text;
ALTER TABLE users ADD COLUMN IF NOT EXISTS persona_updated_at timestamptz;
