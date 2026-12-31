CREATE TABLE document_type_guidance_runs (
  id UUID PRIMARY KEY,
  owner_id UUID NOT NULL DEFAULT studio_new_owner() REFERENCES users(id),
  source_id UUID NOT NULL,
  source_name TEXT NOT NULL,
  title TEXT NOT NULL,
  created TIMESTAMPTZ NOT NULL DEFAULT now(),
  stage TEXT NOT NULL CHECK (stage IN ('generating', 'succeeded', 'failed')),
  model TEXT NOT NULL,
  parameters JSON NOT NULL,
  usage JSON,
  duration DOUBLE PRECISION,
  guidance TEXT,
  error TEXT
);
CREATE INDEX document_type_guidance_runs_owner_created ON document_type_guidance_runs (owner_id, created DESC);
ALTER TABLE document_type_guidance_runs ENABLE ROW LEVEL SECURITY;
ALTER TABLE document_type_guidance_runs FORCE ROW LEVEL SECURITY;
CREATE POLICY document_type_guidance_runs_private ON document_type_guidance_runs
  USING (studio_access(owner_id)) WITH CHECK (studio_access(owner_id));
GRANT SELECT, INSERT, UPDATE, DELETE ON document_type_guidance_runs TO studio_teacher_runtime;
