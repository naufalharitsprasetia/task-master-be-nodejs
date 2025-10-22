import type { Request, Response, NextFunction } from 'express';

export default function errorHandler(
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) {
  console.error('[Error Middleware]', err);

  // Jika error punya statusCode khusus (misal dari Zod atau custom)
  const status = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  // Bisa ditambahkan detail stack trace hanya di development
  if (process.env.NODE_ENV === 'development') {
    return res.status(status).json({
      status,
      message,
      stack: err.stack,
    });
  }

  return res.status(status).json({ status, message });
}
