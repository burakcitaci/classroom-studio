CREATE TABLE schools (
  id UUID PRIMARY KEY,
  federal_state_code TEXT NOT NULL,
  name TEXT NOT NULL,
  UNIQUE (federal_state_code, name)
);

CREATE TABLE users (
  id UUID PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  email_verified BOOLEAN NOT NULL DEFAULT TRUE,
  full_name TEXT NOT NULL,
  subject TEXT,
  country_code TEXT NOT NULL,
  federal_state_code TEXT,
  school_id UUID REFERENCES schools(id),
  school_name TEXT,
  created TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK (country_code = 'DE' OR federal_state_code IS NULL),
  CHECK (federal_state_code IS NULL OR school_name IS NOT NULL)
);

CREATE TABLE user_sessions (
  token_hash TEXT PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires TIMESTAMPTZ NOT NULL,
  created TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX user_sessions_user_id_idx ON user_sessions (user_id);

-- The first registered teacher claims the existing local workspace.
INSERT INTO users (id, email, password_hash, full_name, country_code)
VALUES ('00000000-0000-0000-0000-000000000001', 'legacy@invalid.local', '', 'Legacy workspace', 'DE');

CREATE FUNCTION studio_actor() RETURNS UUID LANGUAGE sql STABLE AS $$
  SELECT nullif(current_setting('app.user_id', true), '')::uuid
$$;
CREATE FUNCTION studio_access(owner UUID) RETURNS BOOLEAN LANGUAGE sql STABLE AS $$
  SELECT studio_actor() = '00000000-0000-0000-0000-000000000000'::uuid OR owner = studio_actor()
$$;
CREATE FUNCTION studio_new_owner() RETURNS UUID LANGUAGE sql STABLE AS $$
  SELECT CASE WHEN studio_actor() = '00000000-0000-0000-0000-000000000000'::uuid
    THEN '00000000-0000-0000-0000-000000000001'::uuid ELSE studio_actor() END
$$;

ALTER TABLE classrooms ADD COLUMN owner_id UUID REFERENCES users(id);
ALTER TABLE documents ADD COLUMN owner_id UUID REFERENCES users(id);
ALTER TABLE document_types ADD COLUMN owner_id UUID REFERENCES users(id);
ALTER TABLE sources ADD COLUMN owner_id UUID REFERENCES users(id);
UPDATE classrooms SET owner_id = '00000000-0000-0000-0000-000000000001';
UPDATE documents SET owner_id = '00000000-0000-0000-0000-000000000001';
UPDATE document_types SET owner_id = '00000000-0000-0000-0000-000000000001';
UPDATE sources SET owner_id = '00000000-0000-0000-0000-000000000001';
ALTER TABLE classrooms ALTER COLUMN owner_id SET DEFAULT studio_new_owner(), ALTER COLUMN owner_id SET NOT NULL;
ALTER TABLE documents ALTER COLUMN owner_id SET DEFAULT studio_new_owner(), ALTER COLUMN owner_id SET NOT NULL;
ALTER TABLE document_types ALTER COLUMN owner_id SET DEFAULT studio_new_owner(), ALTER COLUMN owner_id SET NOT NULL;
ALTER TABLE sources ALTER COLUMN owner_id SET DEFAULT studio_new_owner(), ALTER COLUMN owner_id SET NOT NULL;
CREATE INDEX classrooms_owner_idx ON classrooms (owner_id);
CREATE INDEX documents_owner_idx ON documents (owner_id);
CREATE INDEX document_types_owner_idx ON document_types (owner_id);
CREATE INDEX sources_owner_idx ON sources (owner_id);
DROP INDEX document_types_active_title;
CREATE UNIQUE INDEX document_types_active_title ON document_types (owner_id, lower(title)) WHERE archived = 0;

ALTER TABLE classrooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE classrooms FORCE ROW LEVEL SECURITY;
CREATE POLICY classrooms_private ON classrooms USING (studio_access(owner_id)) WITH CHECK (studio_access(owner_id));
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents FORCE ROW LEVEL SECURITY;
CREATE POLICY documents_private ON documents USING (studio_access(owner_id)) WITH CHECK (studio_access(owner_id));
ALTER TABLE document_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE document_types FORCE ROW LEVEL SECURITY;
CREATE POLICY document_types_private ON document_types USING (studio_access(owner_id)) WITH CHECK (studio_access(owner_id));
ALTER TABLE sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE sources FORCE ROW LEVEL SECURITY;
CREATE POLICY sources_private ON sources USING (studio_access(owner_id)) WITH CHECK (studio_access(owner_id));

ALTER TABLE lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE lessons FORCE ROW LEVEL SECURITY;
CREATE POLICY lessons_private ON lessons USING (EXISTS (SELECT 1 FROM classrooms c WHERE c.id = class_id))
  WITH CHECK (EXISTS (SELECT 1 FROM classrooms c WHERE c.id = class_id));
ALTER TABLE chunks ENABLE ROW LEVEL SECURITY;
ALTER TABLE chunks FORCE ROW LEVEL SECURITY;
CREATE POLICY chunks_private ON chunks USING (EXISTS (SELECT 1 FROM sources s WHERE s.id = source_id))
  WITH CHECK (EXISTS (SELECT 1 FROM sources s WHERE s.id = source_id));
ALTER TABLE revisions ENABLE ROW LEVEL SECURITY;
ALTER TABLE revisions FORCE ROW LEVEL SECURITY;
CREATE POLICY revisions_private ON revisions USING (EXISTS (SELECT 1 FROM documents d WHERE d.id = doc_id))
  WITH CHECK (EXISTS (SELECT 1 FROM documents d WHERE d.id = doc_id));
ALTER TABLE jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE jobs FORCE ROW LEVEL SECURITY;
CREATE POLICY jobs_private ON jobs USING (EXISTS (SELECT 1 FROM documents d WHERE d.id = doc_id))
  WITH CHECK (EXISTS (SELECT 1 FROM documents d WHERE d.id = doc_id));
ALTER TABLE class_materials ENABLE ROW LEVEL SECURITY;
ALTER TABLE class_materials FORCE ROW LEVEL SECURITY;
CREATE POLICY class_materials_private ON class_materials USING (EXISTS (SELECT 1 FROM classrooms c WHERE c.id = class_id))
  WITH CHECK (EXISTS (SELECT 1 FROM classrooms c WHERE c.id = class_id) AND EXISTS (SELECT 1 FROM sources s WHERE s.id = source_id));
ALTER TABLE class_topics ENABLE ROW LEVEL SECURITY;
ALTER TABLE class_topics FORCE ROW LEVEL SECURITY;
CREATE POLICY class_topics_private ON class_topics USING (EXISTS (SELECT 1 FROM classrooms c WHERE c.id = class_id))
  WITH CHECK (EXISTS (SELECT 1 FROM classrooms c WHERE c.id = class_id));
ALTER TABLE class_material_topics ENABLE ROW LEVEL SECURITY;
ALTER TABLE class_material_topics FORCE ROW LEVEL SECURITY;
CREATE POLICY class_material_topics_private ON class_material_topics USING (EXISTS (SELECT 1 FROM classrooms c WHERE c.id = class_id))
  WITH CHECK (EXISTS (SELECT 1 FROM classrooms c WHERE c.id = class_id));
ALTER TABLE grading_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE grading_profiles FORCE ROW LEVEL SECURITY;
CREATE POLICY grading_profiles_private ON grading_profiles USING (EXISTS (SELECT 1 FROM revisions r WHERE r.id = revision_id))
  WITH CHECK (EXISTS (SELECT 1 FROM revisions r WHERE r.id = revision_id));
ALTER TABLE grading_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE grading_submissions FORCE ROW LEVEL SECURITY;
CREATE POLICY grading_submissions_private ON grading_submissions USING (EXISTS (SELECT 1 FROM grading_profiles p WHERE p.revision_id = revision_id))
  WITH CHECK (EXISTS (SELECT 1 FROM grading_profiles p WHERE p.revision_id = revision_id));
ALTER TABLE class_students ENABLE ROW LEVEL SECURITY;
ALTER TABLE class_students FORCE ROW LEVEL SECURITY;
CREATE POLICY class_students_private ON class_students USING (EXISTS (SELECT 1 FROM classrooms c WHERE c.id = class_id))
  WITH CHECK (EXISTS (SELECT 1 FROM classrooms c WHERE c.id = class_id));
