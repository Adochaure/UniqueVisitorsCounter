import type { RequestHandler } from 'express';

export const requestLogMiddleware: RequestHandler = (request, response, next) => {
  const startedAt = process.hrtime.bigint();
  // Express can temporarily trim a mounted router's prefix from request.url.
  // Capture the path before routing so the finish handler logs the public path.
  const path = request.path;

  response.on('finish', () => {
    const durationMs = Number(process.hrtime.bigint() - startedAt) / 1_000_000;

    console.log(
      JSON.stringify({
        method: request.method,
        path,
        status: response.statusCode,
        durationMs: Math.round(durationMs * 100) / 100,
      }),
    );
  });

  next();
};
