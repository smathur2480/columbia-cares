CREATE TABLE IF NOT EXISTS submissions (
  id TEXT PRIMARY KEY,
  organization TEXT NOT NULL,
  website TEXT,
  contact_name TEXT NOT NULL,
  contact_email TEXT NOT NULL,
  target_organization TEXT,
  address TEXT,
  submission_type TEXT NOT NULL,
  services TEXT,
  donations TEXT,
  volunteer TEXT,
  details TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','approved','rejected')),
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  reviewed_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_submissions_status_created ON submissions(status, created_at);
