import { createApp } from './app.js';
import { env } from './config/env.js';

if (!env.databaseUrl) {
  console.warn('Warning: DATABASE_URL is not set. The API will start, but data endpoints will fail. See .env.example.');
}

createApp().listen(env.port, () => {
  console.log(`Doomsday API listening on http://localhost:${env.port}/api`);
});
