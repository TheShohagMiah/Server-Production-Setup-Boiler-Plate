class ApiError extends Error {
  constructor(
    statusCode,
    message = "Something went wrong.",
    errors = [],
    stack = null,
  ) {
    ((this.statusCode = statusCode),
      (this.message = message),
      (this.errors = errors));
    ((this.data = null), (this.success = false), (this.stack = stack));

    if (this.stack) {
      this.stack = this.stack.split("\n").slice(1).join("\n");
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

export default ApiError;
