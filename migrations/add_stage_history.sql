-- Voeg stage_history kolom toe aan Students voor het archiveren van gelopen stages per schooljaar
ALTER TABLE "Students"
ADD COLUMN IF NOT EXISTS stage_history JSONB DEFAULT '[]'::jsonb;
