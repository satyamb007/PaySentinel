import logger from '../utils/logger.js';

/**
 * Global error-handling middleware.
 * Must be registered AFTER all routes in Express.
 */
export const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message    = err.message    || 'Internal Server Error';

  logger.error('ErrorHandler', message, {
    url:    req.originalUrl,
    method: req.method,
    stack:  process.env.NODE_ENV === 'development' ? err.stack : undefined,
  });

  res.status(statusCode).json({
    success: false,
    error: {
      message,
      ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
    },
  });
};

/**
 * 404 handler — register before errorHandler.
 */
export const notFound = (req, res, next) => {
  const err = new Error(`Route not found: ${req.originalUrl}`);
  err.statusCode = 404;
  next(err);
};

export default errorHandler;
