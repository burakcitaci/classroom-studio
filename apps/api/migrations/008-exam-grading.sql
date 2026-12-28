CREATE TABLE grading_profiles (
 revision_id UUID PRIMARY KEY REFERENCES revisions(id),
 scale JSON,
 created TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE grading_submissions (
 id UUID PRIMARY KEY,
 revision_id UUID NOT NULL REFERENCES grading_profiles(revision_id),
 paper_code TEXT NOT NULL,
 create_key UUID NOT NULL,
 create_digest TEXT NOT NULL,
 edit INTEGER NOT NULL DEFAULT 0 CHECK(edit >= 0),
 state TEXT NOT NULL CHECK(state IN ('mapping','queued','grading','failed','review','finalized')),
 extracted_text TEXT NOT NULL,
 answers JSON NOT NULL,
 review JSON NOT NULL,
 run_key UUID,
 run_base_edit INTEGER,
 claim_id UUID,
 started TIMESTAMPTZ,
 final_score JSON,
 finalized TIMESTAMPTZ,
 created TIMESTAMPTZ NOT NULL DEFAULT now(),
 updated TIMESTAMPTZ NOT NULL DEFAULT now(),
 UNIQUE(revision_id,create_key),
 UNIQUE(revision_id,paper_code),
 CHECK ((state='finalized')=(final_score IS NOT NULL) AND (state='finalized')=(finalized IS NOT NULL))
);
CREATE INDEX grading_list ON grading_submissions(revision_id,updated DESC,id);
CREATE INDEX grading_queue ON grading_submissions(updated,id) WHERE state='queued';
