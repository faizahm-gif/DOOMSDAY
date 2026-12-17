import { listCategories } from '../services/categoryService.js';

export async function getCategories(req, res) {
  res.json({ data: await listCategories() });
}
