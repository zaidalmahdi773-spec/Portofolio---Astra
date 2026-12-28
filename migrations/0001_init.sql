-- Schema + seed content for the portfolio.
-- Safe to run multiple times (IF NOT EXISTS everywhere).

CREATE TABLE IF NOT EXISTS projects (
  id              TEXT PRIMARY KEY,
  slug            TEXT NOT NULL UNIQUE,
  title           TEXT NOT NULL,
  short_description TEXT NOT NULL DEFAULT '',
  full_description  TEXT NOT NULL DEFAULT '',
  category        TEXT NOT NULL DEFAULT '',
  technologies    TEXT NOT NULL DEFAULT '[]',   -- JSON array of strings
  cover_image     TEXT,                         -- R2 file key (nullable)
  gallery         TEXT NOT NULL DEFAULT '[]',   -- JSON array of R2 file keys
  project_date    TEXT NOT NULL DEFAULT '',     -- ISO yyyy-mm-dd
  live_url        TEXT,
  source_url      TEXT,
  featured        INTEGER NOT NULL DEFAULT 0,
  published       INTEGER NOT NULL DEFAULT 1,
  sort_order      INTEGER NOT NULL DEFAULT 0,
  created_at      TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at      TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS achievements (
  id              TEXT PRIMARY KEY,
  title           TEXT NOT NULL,
  description     TEXT NOT NULL DEFAULT '',
  organization    TEXT NOT NULL DEFAULT '',
  date            TEXT NOT NULL DEFAULT '',     -- ISO yyyy-mm-dd
  certificate_image TEXT,
  verify_url      TEXT,
  published       INTEGER NOT NULL DEFAULT 1,
  sort_order      INTEGER NOT NULL DEFAULT 0,
  created_at      TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS settings (
  id              INTEGER PRIMARY KEY CHECK (id = 1),
  site_name       TEXT NOT NULL DEFAULT ('اسم الموقع'),
  name            TEXT NOT NULL DEFAULT ('اسم المالك'),
  job_title       TEXT NOT NULL DEFAULT '',
  bio             TEXT NOT NULL DEFAULT ('نص تجريبي — اكتب سيرتك من لوحة التحكم /admin/settings ليظهر في قسم "عني".'),
  profile_image   TEXT,
  skills          TEXT NOT NULL DEFAULT ('["Next.js","TypeScript","React","Tailwind CSS","Node.js","Motion"]'),
  interests       TEXT NOT NULL DEFAULT ('["تجارب تفاعلية","واجهات أنيقة","ذكاء اصطناعي","مشاريع مفتوحة المصدر"]'),
  contact_email   TEXT NOT NULL DEFAULT '',
  location        TEXT NOT NULL DEFAULT '',
  socials         TEXT NOT NULL DEFAULT '[]',   -- JSON array of {label,url}
  default_language TEXT NOT NULL DEFAULT 'ar',
  updated_at      TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS messages (
  id        INTEGER PRIMARY KEY AUTOINCREMENT,
  name      TEXT NOT NULL,
  email     TEXT NOT NULL,
  message   TEXT NOT NULL,
  read      INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

INSERT OR IGNORE INTO settings (id) VALUES (1);
