import { ApiError } from '../src/utils/ApiError.js';
import { Logger } from '../src/utils/Logger.js';

export const errorHandler = (err, req, res, next) => {
  let error = err;

  if (!(error instanceof ApiError)) {
    const statusCode = error.statusCode || 500;
    const message = error.message || 'Internal Server Error';
    error = new ApiError(statusCode, message, [], err.stack);
  }

  Logger.error(error.message, { stack: error.stack });

  const response = {
    success: false,
    message: error.message,
    errors: error.errors,
    code: error.code || `ERR_${error.statusCode}`,
  };

  // include stack trace only in development
  if (process.env.NODE_ENV === 'development') {
    response.stack = error.stack;
  }

  res.status(error.statusCode).json(response);
};
