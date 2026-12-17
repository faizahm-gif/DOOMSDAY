// Thin client for the Express API. All responses are { data } or { error: { message } }.
const BASE = (import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '');

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

async function request(path, { signal } = {}) {
  let res;
  try {
    res = await fetch(`${BASE}${path}`, { signal, headers: { Accept: 'application/json' } });
  } catch (err) {
    if (err.name === 'AbortError') throw err;
    throw new ApiError('Could not reach the server. Check your connection and try again.', 0);
  }
  let body = null;
  try {
    body = await res.json();
  } catch {
    /* non-JSON response */
  }
  if (!res.ok) {
    throw new ApiError(body?.error?.message || 'The server could not complete the request.', res.status);
  }
  if (!body || body.data === undefined) throw new ApiError('The server sent an unexpected response.', res.status);
  return body.data;
}

export const getCategories = (opts) => request('/categories', opts);
export const getArticles = (category, opts) =>
  request(`/articles${category ? `?category=${encodeURIComponent(category)}` : ''}`, opts);
export const getArticle = (slug, opts) => request(`/articles/${encodeURIComponent(slug)}`, opts);
export const searchArticles = (q, opts) => request(`/search?q=${encodeURIComponent(q)}`, opts);
