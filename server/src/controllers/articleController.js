import { getArticleBySlug, listArticles, searchArticles } from '../services/articleService.js';
import { categoryExists } from '../services/categoryService.js';
import { badRequest, notFound } from './httpError.js';

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const MAX_SLUG = 220;
const MIN_TERM = 2;
const MAX_TERM = 100;

export async function getArticles(req, res) {
  const { category } = req.query;
  if (category !== undefined) {
    if (typeof category !== 'string' || !SLUG.test(category) || category.length > 120) {
      throw badRequest('Query parameter "category" must be a valid category slug.');
    }
    if (!(await categoryExists(category))) throw notFound(`Category "${category}" was not found.`);
  }
  res.json({ data: await listArticles({ categorySlug: category }) });
}

export async function getArticle(req, res) {
  const { slug } = req.params;
  if (!SLUG.test(slug) || slug.length > MAX_SLUG) throw badRequest('Article slug is not valid.');
  const article = await getArticleBySlug(slug);
  if (!article) throw notFound(`Article "${slug}" was not found.`);
  res.json({ data: article });
}

export async function search(req, res) {
  const { q } = req.query;
  if (typeof q !== 'string') throw badRequest('Query parameter "q" is required.');
  const term = q.trim().replace(/\s+/g, ' ');
  if (term.length < MIN_TERM || term.length > MAX_TERM) {
    throw badRequest(`Search term must be between ${MIN_TERM} and ${MAX_TERM} characters.`);
  }
  const data = await searchArticles(term);
  res.json({ data, meta: { query: term, count: data.length } });
}
