import { query } from '../config/db.js';

const LIST_COLUMNS = `
  a.id, a.title, a.slug, a.summary, a.evidence_level, a.image_url, a.created_at, a.updated_at,
  c.name AS category_name, c.slug AS category_slug`;

export async function listArticles({ categorySlug } = {}) {
  const params = [];
  let where = '';
  if (categorySlug) {
    params.push(categorySlug);
    where = 'WHERE c.slug = $1';
  }
  const { rows } = await query(
    `SELECT ${LIST_COLUMNS}
       FROM articles a JOIN categories c ON c.id = a.category_id
       ${where}
      ORDER BY a.id`,
    params,
  );
  return rows;
}

export async function getArticleBySlug(slug) {
  const { rows } = await query(
    `SELECT ${LIST_COLUMNS}, a.content
       FROM articles a JOIN categories c ON c.id = a.category_id
      WHERE a.slug = $1`,
    [slug],
  );
  if (!rows[0]) return null;
  const sources = await query(
    'SELECT id, title, url, publisher FROM sources WHERE article_id = $1 ORDER BY id',
    [rows[0].id],
  );
  return { ...rows[0], sources: sources.rows };
}

export async function searchArticles(term) {
  // Every word must appear in the title or summary. Wildcards are escaped so input matches literally.
  const words = term.split(' ').slice(0, 5);
  const params = words.map((w) => `%${w.replace(/[\\%_]/g, '\\$&')}%`);
  const conditions = params.map((_, i) => `(a.title ILIKE $${i + 1} ESCAPE '\\' OR a.summary ILIKE $${i + 1} ESCAPE '\\')`);
  const { rows } = await query(
    `SELECT ${LIST_COLUMNS}
       FROM articles a JOIN categories c ON c.id = a.category_id
      WHERE ${conditions.join(' AND ')}
      ORDER BY (a.title ILIKE $1 ESCAPE '\\') DESC, a.id
      LIMIT 50`,
    params,
  );
  return rows;
}
