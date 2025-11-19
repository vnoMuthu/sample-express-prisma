function sendResponse(
  res,
  statusCode = null,
  message = null,
  result = null,
  err = null
) {
  let code;
  let finalMessage;
  if (err) {
    code = err.statusCode || 500;
    finalMessage = err.message || "Internal Server Error";
    return res
      .status(code)
      .json({
        statusCode: code,
        message: finalMessage,
        result,
        error: finalMessage,
      });
  } else {
    code = statusCode;
    finalMessage = message;
    return res
      .status(code)
      .json({ statusCode: code, message: finalMessage, result, err });
  }
}

const STATUS_CODES = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL_SERVER_ERROR: 500,
  SERVICE_UNAVAILABLE: 503,
};

class BadRequestError extends Error {
  constructor(message) {
    super(message);
    this.statusCode = STATUS_CODES.BAD_REQUEST;
  }
}
class NotFoundError extends Error {
  constructor(message) {
    super(message);
    this.statusCode = STATUS_CODES.NOT_FOUND;
  }
}

class UnAuthorizedError extends Error {
  constructor(message) {
    super(message);
    this.statusCode = STATUS_CODES.UNAUTHORIZED;
  }
}
module.exports = {
  sendResponse,
  BadRequestError,
  NotFoundError,
  UnAuthorizedError,
};
