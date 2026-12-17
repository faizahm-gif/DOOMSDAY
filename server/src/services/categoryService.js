import { query } from '../config/db.js';

export async function listCategories() {
  const { rows } = await query(
    `SELECT c.id, c.name, c.slug, c.description, count(a.id)::int AS article_count
       FROM categories c LEFT JOIN articles a ON a.category_id = c.id
      GROUP BY c.id
      ORDER BY c.id`,
  );
  return rows;
}

export async function categoryExists(slug) {
  const { rowCount } = await query('SELECT 1 FROM categories WHERE slug = $1', [slug]);
  return rowCount > 0;
}
