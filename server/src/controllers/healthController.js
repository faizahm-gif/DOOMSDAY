import { query } from '../config/db.js';

export async function health(req, res) {
  try {
    await query('SELECT 1');
    res.json({ data: { status: 'ok', database: 'connected' } });
  } catch (err) {
    console.error('Health check: database unreachable:', err.message);
    res.status(503).json({ data: { status: 'degraded', database: 'unavailable' } });
  }
}
