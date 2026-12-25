class AppError extends Error {
  statusCode: any;
  code: any;
  constructor(message: any, statusCode: any, code: any) {
    super(message);
    this.statusCode = statusCode;
    this.code = code; // custom error code
    Error.captureStackTrace(this, this.constructor);
  }
}

class BadRequestError extends AppError {
  constructor(message: any, code = "BAD_REQUEST") {
    super(message, 400, code);
  }
}

class UnauthorizedError extends AppError {
  constructor(message: any, code = "UNAUTHORIZED") {
    super(message, 401, code);
  }
}

class ForbiddenError extends AppError {
  constructor(message: any, code = "FORBIDDEN") {
    super(message, 403, code);
  }
}

class NotFoundError extends AppError {
  constructor(message: any, code = "NOT_FOUND") {
    super(message, 404, code);
  }
}

class ConflictError extends AppError {
  constructor(message: any, code = "CONFLICT") {
    super(message, 409, code);
  }
}

class TooManyRequestsError extends AppError {
  constructor(message: any, code = "TOO_MANY_REQUESTS") {
    super(message, 429, code);
  }
}

class InternalServerError extends AppError {
  constructor(message = "Internal Server Error", code = "SERVER_ERROR") {
    super(message, 500, code);
  }
}

export {
  AppError,
  BadRequestError,
  UnauthorizedError,
  ForbiddenError,
  NotFoundError,
  ConflictError,
  TooManyRequestsError,
  InternalServerError,
};
