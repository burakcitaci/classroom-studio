ALTER TABLE revisions ADD COLUMN version_label TEXT
  CHECK (version_label ~ '^[1-9][0-9]*(\.[1-9][0-9]*)?$');
