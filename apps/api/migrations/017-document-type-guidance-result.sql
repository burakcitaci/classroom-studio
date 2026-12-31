-- Migration 016 may have run before guidance was added to its definition.
ALTER TABLE document_type_guidance_runs ADD COLUMN IF NOT EXISTS guidance TEXT;
