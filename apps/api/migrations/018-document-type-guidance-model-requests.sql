ALTER TABLE document_type_guidance_runs
  ADD COLUMN model_requests JSONB NOT NULL DEFAULT '[]'::jsonb;
