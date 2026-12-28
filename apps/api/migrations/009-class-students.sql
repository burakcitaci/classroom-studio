CREATE TABLE class_students (
  id UUID PRIMARY KEY,
  class_id UUID NOT NULL REFERENCES classrooms(id),
  name TEXT NOT NULL CHECK (length(trim(name)) BETWEEN 1 AND 120)
);
CREATE INDEX students_by_class ON class_students(class_id, lower(name));
ALTER TABLE grading_submissions
  ADD COLUMN student_name TEXT NOT NULL DEFAULT '',
  ADD COLUMN exam_date DATE,
  ADD COLUMN student_id UUID REFERENCES class_students(id);
CREATE INDEX submissions_by_student ON grading_submissions(student_id) WHERE student_id IS NOT NULL;
