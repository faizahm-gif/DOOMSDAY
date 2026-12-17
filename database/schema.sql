-- Doomsday knowledge hub — PostgreSQL schema (Supabase compatible).
-- Run this first, then seed.sql. Safe to re-run: it drops and recreates the tables.

DROP TABLE IF EXISTS sources;
DROP TABLE IF EXISTS articles;
DROP TABLE IF EXISTS categories;

CREATE TABLE categories (
  id          SERIAL PRIMARY KEY,
  name        VARCHAR(100) NOT NULL,
  slug        VARCHAR(120) NOT NULL UNIQUE,
  description TEXT
);

CREATE TABLE articles (
  id             SERIAL PRIMARY KEY,
  category_id    INTEGER NOT NULL REFERENCES categories (id) ON DELETE RESTRICT,
  title          VARCHAR(200) NOT NULL,
  slug           VARCHAR(220) NOT NULL UNIQUE,
  summary        TEXT NOT NULL,
  content        TEXT NOT NULL,
  -- How well established the topic is. Used for the label shown on scenario articles.
  evidence_level VARCHAR(30)
                 CHECK (evidence_level IN ('well-supported', 'uncertain', 'speculative', 'historical', 'guidance')),
  image_url      TEXT,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE sources (
  id         SERIAL PRIMARY KEY,
  article_id INTEGER NOT NULL REFERENCES articles (id) ON DELETE CASCADE,
  title      VARCHAR(200) NOT NULL,
  url        TEXT NOT NULL,
  publisher  VARCHAR(150)
);

CREATE INDEX idx_articles_category_id ON articles (category_id);
CREATE INDEX idx_articles_created_at  ON articles (created_at DESC);
CREATE INDEX idx_sources_article_id   ON sources (article_id);
