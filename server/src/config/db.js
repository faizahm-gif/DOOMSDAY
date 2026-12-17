import pg from 'pg';
import { env } from './env.js';

// The pool connects lazily, so the API can start (and /api/health can report the problem)
// even when DATABASE_URL is missing or wrong.
export const pool = new pg.Pool({
  connectionString: env.databaseUrl || undefined,
  ssl: env.databaseSsl ? { rejectUnauthorized: false } : false,
  max: 5,
  connectionTimeoutMillis: 5000,
});

// An idle client erroring must not crash the process.
pool.on('error', (err) => console.error('Unexpected database error:', err.message));

export const query = (text, params) => pool.query(text, params);
