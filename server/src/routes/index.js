import { Router } from 'express';
import { getArticle, getArticles, search } from '../controllers/articleController.js';
import { getCategories } from '../controllers/categoryController.js';
import { health } from '../controllers/healthController.js';

// Express 4 does not catch rejected promises, so wrap async handlers.
const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

const router = Router();
router.get('/health', wrap(health));
router.get('/categories', wrap(getCategories));
router.get('/articles', wrap(getArticles));
router.get('/articles/:slug', wrap(getArticle));
router.get('/search', wrap(search));

export default router;
