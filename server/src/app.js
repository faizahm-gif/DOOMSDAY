import cors from 'cors';
import express from 'express';
import { env } from './config/env.js';
import routes from './routes/index.js';

export function createApp() {
  const app = express();
  app.disable('x-powered-by');

  app.use(
    cors({
      origin(origin, cb) {
        // Allow same-origin / non-browser requests (no Origin header) and the configured frontend(s).
        if (!origin || env.clientOrigins.includes(origin)) return cb(null, true);
        return cb(null, false);
      },
      methods: ['GET'],
    }),
  );
  app.use((req, res, next) => {
    res.set('X-Content-Type-Options', 'nosniff');
    next();
  });

  app.use('/api', routes);

  app.use('/api', (req, res) => {
    res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Endpoint not found.' } });
  });

  // eslint-disable-next-line no-unused-vars
  app.use((err, req, res, next) => {
    if (err.status && err.status < 500) {
      return res.status(err.status).json({ error: { code: err.code || 'ERROR', message: err.message } });
    }
    // Log details on the server only; never expose stack traces or connection details.
    console.error(`${req.method} ${req.originalUrl} failed:`, err.message);
    return res.status(500).json({ error: { code: 'SERVER_ERROR', message: 'Something went wrong on our side. Please try again later.' } });
  });

  return app;
}
