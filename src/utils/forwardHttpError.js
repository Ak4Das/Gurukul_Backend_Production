import {
  AppError,
  BadRequestError,
  ConflictError,
  ForbiddenError,
  NotFoundError,
  PayloadTooLargeError,
  UnauthorizedError,
  ValidationError,
} from "../errors/AppError.js"

const errorCodes = {
  400: "BAD_REQUEST",
  401: "UNAUTHORIZED",
  403: "FORBIDDEN",
  404: "NOT_FOUND",
  409: "CONFLICT",
  413: "PAYLOAD_TOO_LARGE",
  422: "VALIDATION_ERROR",
  429: "TOO_MANY_REQUESTS",
}

const defaultMessages = {
  400: "Bad request",
  401: "Authentication required",
  403: "Forbidden",
  404: "Not found",
  409: "Conflict",
  413: "Request body is too large",
  422: "Validation failed",
  429: "Too many requests",
}

export function forwardHttpError(next, status, payload = {}) {
  const body = payload && typeof payload === "object" ? payload : {}
  const message =
    body.message || body.error || defaultMessages[status] || "Request failed"
  let responseStatus = status

  // Correct common mistakes in older route-level responses before they reach
  // the shared handler (for example, a missing record reported as HTTP 400).
  if (
    responseStatus === 400 &&
    /\b(?:not found|does not exist|doesn't exist)\b/i.test(message)
  ) {
    responseStatus = 404
  } else if (
    responseStatus === 400 &&
    /\b(?:already exists|already assigned|duplicate record|must be unique)\b/i.test(
      message,
    )
  ) {
    responseStatus = 409
  }

  // Object.fromEntries() convert an array of key-value pairs back into an object.
  const details = Object.fromEntries(
    Object.entries(body).filter(
      ([key]) => key !== "error" && key !== "message",
    ),
  )

  const errorDetails = Object.keys(details).length > 0 ? details : null
  const errorTypes = {
    400: BadRequestError,
    401: UnauthorizedError,
    403: ForbiddenError,
    404: NotFoundError,
    409: ConflictError,
    413: PayloadTooLargeError,
    422: ValidationError,
  }
  const ErrorType = errorTypes[responseStatus]

  const error = ErrorType
    ? new ErrorType(message, errorDetails)
    : new AppError(
        message,
        responseStatus,
        errorCodes[responseStatus] || "REQUEST_ERROR",
        errorDetails,
      )

  return next(error)
}
