-- Run this SQL in your Supabase SQL Editor to create the required tables

CREATE TABLE responses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  respondent_name TEXT NOT NULL DEFAULT 'Anonymous',
  section_key TEXT NOT NULL,
  data JSONB NOT NULL DEFAULT '{}',
  is_complete BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(respondent_name, section_key)
);

CREATE TABLE export_history (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  respondent_name TEXT NOT NULL,
  exported_at TIMESTAMPTZ DEFAULT now(),
  markdown_content TEXT NOT NULL
);

-- Enable Row Level Security but allow all operations (internal tool, no auth)
ALTER TABLE responses ENABLE ROW LEVEL SECURITY;
ALTER TABLE export_history ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow all operations on responses" ON responses
  FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Allow all operations on export_history" ON export_history
  FOR ALL USING (true) WITH CHECK (true);

-- Auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_responses_updated_at
  BEFORE UPDATE ON responses
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
