-- The bundled PostgreSQL login is a superuser, which bypasses RLS even on FORCE RLS tables.
-- Switch teacher requests to this restricted role after setting app.user_id.
SELECT pg_advisory_xact_lock(17435207, 11987321);
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'studio_teacher_runtime') THEN
    CREATE ROLE studio_teacher_runtime NOLOGIN;
  END IF;
END $$;
GRANT studio_teacher_runtime TO CURRENT_USER;
DO $$ BEGIN
  EXECUTE format('GRANT USAGE ON SCHEMA %I TO studio_teacher_runtime', current_schema());
END $$;
GRANT SELECT, INSERT, UPDATE, DELETE ON
  classrooms, lessons, documents, sources, chunks, revisions, jobs, document_types,
  class_materials, class_topics, class_material_topics, grading_profiles,
  grading_submissions, class_students TO studio_teacher_runtime;
DO $$ BEGIN
  EXECUTE format('GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA %I TO studio_teacher_runtime', current_schema());
END $$;
GRANT SELECT (id, email, full_name, subject, country_code, federal_state_code, school_name)
  ON users TO studio_teacher_runtime;
GRANT DELETE ON user_sessions TO studio_teacher_runtime;
