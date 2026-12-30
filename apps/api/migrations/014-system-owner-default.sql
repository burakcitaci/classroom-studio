-- System work does not set app.user_id, so backup can set transaction isolation first.
-- New system-owned records remain in the reserved legacy workspace.
CREATE OR REPLACE FUNCTION studio_new_owner() RETURNS UUID LANGUAGE sql STABLE AS $$
  SELECT CASE WHEN studio_actor() IS NULL OR studio_actor() = '00000000-0000-0000-0000-000000000000'::uuid
    THEN '00000000-0000-0000-0000-000000000001'::uuid ELSE studio_actor() END
$$;
