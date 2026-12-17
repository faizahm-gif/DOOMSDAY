/** An error whose message is safe to show to API clients. */
export class HttpError extends Error {
  constructor(status, message, code) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

export const badRequest = (message) => new HttpError(400, message, 'BAD_REQUEST');
export const notFound = (message) => new HttpError(404, message, 'NOT_FOUND');
