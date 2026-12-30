-- Earlier registration reused the legacy workspace owner as the first teacher ID.
-- Give that teacher an independent account while leaving pre-login data attached to
-- the reserved legacy owner. Existing sessions continue to point to the teacher.
DO $$
DECLARE
  legacy_user users%ROWTYPE;
  teacher_id UUID;
BEGIN
  SELECT * INTO legacy_user FROM users
    WHERE id = '00000000-0000-0000-0000-000000000001' FOR UPDATE;
  IF NOT FOUND OR legacy_user.email = 'legacy@invalid.local' THEN
    RETURN;
  END IF;

  teacher_id := gen_random_uuid();
  UPDATE users SET email = 'legacy@invalid.local', password_hash = '',
    full_name = 'Legacy workspace', subject = NULL, country_code = 'DE',
    federal_state_code = NULL, school_id = NULL, school_name = NULL
    WHERE id = legacy_user.id;

  INSERT INTO users (id, email, password_hash, email_verified, full_name,
    subject, country_code, federal_state_code, school_id, school_name, created)
  VALUES (teacher_id, legacy_user.email, legacy_user.password_hash,
    legacy_user.email_verified, legacy_user.full_name, legacy_user.subject,
    legacy_user.country_code, legacy_user.federal_state_code, legacy_user.school_id,
    legacy_user.school_name, legacy_user.created);
  UPDATE user_sessions SET user_id = teacher_id WHERE user_id = legacy_user.id;
END $$;
