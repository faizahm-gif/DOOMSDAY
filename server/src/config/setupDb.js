// Applies database/schema.sql and database/seed.sql using DATABASE_URL.
// Usage: npm run db:setup
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { pool } from './db.js';
import { env } from './env.js';

const dir = fileURLToPath(new URL('../../../database/', import.meta.url));

if (!env.databaseUrl) {
  console.error('DATABASE_URL is not set. Copy server/.env.example to server/.env first.');
  process.exit(1);
}

try {
  for (const file of ['schema.sql', 'seed.sql']) {
    await pool.query(await readFile(dir + file, 'utf8'));
    console.log(`Applied ${file}`);
  }
  const { rows } = await pool.query('SELECT (SELECT count(*) FROM categories) AS categories, (SELECT count(*) FROM articles) AS articles, (SELECT count(*) FROM sources) AS sources');
  console.log('Row counts:', rows[0]);
} catch (err) {
  console.error('Database setup failed:', err.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
