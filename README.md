# DOOMSDAY — a calm guide to global risks

A beginner-friendly, responsive knowledge hub about the end-of-the-world idea: what "doomsday" means, the
scenarios scientists actually study, historical predictions, how risk research works, and practical
preparedness. Content is labelled by how well the evidence supports it, and no date for any catastrophe is
implied. It is an informational project, not an emergency-response service.

The visual design follows `design.md` (Doom-inspired emerald, silver and charcoal theme, green flame loader,
particles). Project requirements are in `Agent.md`.

## Stack

| Part | Tech |
| --- | --- |
| Frontend (`client/`) | React 19, Vite, React Router, plain CSS |
| Backend (`server/`) | Node.js, Express, `pg`, `cors`, `dotenv` |
| Database (`database/`) | PostgreSQL — Supabase free plan by default |

```
client/     React app (pages, components, services/api.js, styles)
server/     Express API (config, routes, controllers, services)
database/   schema.sql and seed.sql
```

## Requirements

- Node.js 18 or newer
- A PostgreSQL database. The default is a free [Supabase](https://supabase.com) project. Free-plan limits and
  policies change, so check Supabase's current terms before deploying.

## Setup

### 1. Database (Supabase)

1. Create a Supabase project.
2. In **Project Settings → Database → Connection string**, copy the **URI**. If your network has no IPv6, use the
   **Session pooler** string.
3. Create the server's environment file and paste the string in:

   ```bash
   cd server
   cp .env.example .env      # Windows PowerShell: Copy-Item .env.example .env
   ```

   Edit `server/.env` and set `DATABASE_URL`. **Never commit `.env`** — it is git-ignored.
4. Create the tables and load the sample content (this drops and recreates the three tables):

   ```bash
   npm install
   npm run db:setup
   ```

   Alternatively, paste `database/schema.sql` and then `database/seed.sql` into the Supabase **SQL Editor**.

### 2. Run the API

```bash
cd server
npm run dev        # http://localhost:4000/api/health
```

### 3. Run the website

```bash
cd client
npm install
npm run dev        # http://localhost:5173
```

In development Vite proxies `/api` to `http://localhost:4000`, so no frontend configuration is needed.

## Environment variables

`server/.env`

| Variable | Purpose | Default |
| --- | --- | --- |
| `DATABASE_URL` | PostgreSQL connection string (Supabase) | — (required) |
| `DATABASE_SSL` | `false` only for a local Postgres without SSL | `true` |
| `PORT` | API port | `4000` |
| `CLIENT_ORIGIN` | Allowed frontend origin(s) for CORS, comma separated | `http://localhost:5173` |

`client/.env` (optional, production only)

| Variable | Purpose |
| --- | --- |
| `VITE_API_URL` | Public API address, e.g. `https://api.example.com/api`. Unset in development. |

Database credentials live only in the backend. The frontend never sees them.

## API

All responses are `{ "data": … }` or `{ "error": { "code", "message" } }`.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Server and database status (503 if the database is unreachable) |
| GET | `/api/categories` | All categories with article counts |
| GET | `/api/articles` | All articles (summaries) |
| GET | `/api/articles?category=:slug` | Articles in one category (404 if unknown, 400 if malformed) |
| GET | `/api/articles/:slug` | One article with content and sources |
| GET | `/api/search?q=:term` | Search titles and summaries (2–100 chars, every word must match) |

Queries are parameterized, input is validated, and errors never expose stack traces.

## Database

Three tables, as specified in `Agent.md`: `categories`, `articles`, `sources`, with foreign keys and indexes.
One addition: `articles.evidence_level` (`well-supported`, `uncertain`, `speculative`, `historical`,
`guidance`) powers the evidence labels. `seed.sql` loads 5 categories, 21 articles and 43 sources.

Article bodies use a tiny Markdown subset (`## Heading`, `- list item`, blank-line paragraphs) that the client
renders as React elements, so no HTML is injected.

## Adding content

Insert a row into `articles` (and its `sources`) in the Supabase dashboard or in `seed.sql`. Use credible
sources, original wording, and a suitable `evidence_level`. Scenario articles should keep the six-part
structure: Overview, How it could happen, What science currently says, Potential effects, Prevention /
mitigation / preparedness, and Reliable references (the article's sources).

## Build for production

```bash
cd client && npm run build      # outputs client/dist
cd server && npm start
```

The app uses `BrowserRouter`; a static host needs a fallback to `index.html` for unknown paths. Set
`CLIENT_ORIGIN` on the API to the deployed frontend origin.

## Content notes

- Facts are original summaries with source links. Source URLs were checked when the seed was written; a few
  sites block automated checks, so re-verify links periodically.
- The MF DOOM quote on the home page is from a published interview, not a song lyric.
- The theme is inspired by Marvel's Doctor Doom. This is an independent fan-made project, not affiliated with Marvel.
