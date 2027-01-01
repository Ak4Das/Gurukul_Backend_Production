import mongoose from "mongoose"
import {
  AppError,
  BadRequestError,
  ConflictError,
  PayloadTooLargeError,
  UnauthorizedError,
  ValidationError,
} from "../errors/AppError.js"
import { logError } from "../utils/errorLogger.js"

const isDevelopment = () => process.env.NODE_ENV === "development"

function normalizeError(error) {
  if (error instanceof AppError) return error

  if (error?.code === 11000) {
    return new ConflictError("A record with these details already exists")
  }

  if (error instanceof mongoose.Error.ValidationError) {
    return new ValidationError("Validation failed")
  }

  if (error instanceof mongoose.Error.CastError) {
    return new BadRequestError(`Invalid value for ${error.path}`)
  }

  if (error?.name === "ValidationError") {
    return new ValidationError(error.message || "Validation failed")
  }

  if (
    error?.name === "TokenExpiredError" ||
    error?.name === "JsonWebTokenError"
  ) {
    return new UnauthorizedError("Invalid or expired token")
  }

  if (error?.type === "entity.too.large" || error?.status === 413) {
    return new PayloadTooLargeError()
  }

  if (error?.type === "entity.parse.failed") {
    return new BadRequestError("Malformed JSON request body")
  }

  if (error?.status === 400 || error?.statusCode === 400) {
    return new BadRequestError(error.message || "Bad request")
  }

  return new AppError(
    error?.message || "Internal server error",
    500,
    "INTERNAL_ERROR",
  )
}

export function globalErrorHandler(error, req, res, next) {
  const normalizedError = normalizeError(error)
  const development = isDevelopment()

  if (development) {
    console.error(error)
    console.dir(error)
  }

  logError(error, req, normalizedError.status, normalizedError.code).catch(
    (logFailure) => {
      console.error("Failed to write backend error log:", logFailure)
    },
  )

  const isUnexpectedError = normalizedError.status >= 500

  const message =
    isUnexpectedError && !development
      ? "Something Went Wrong"
      : normalizedError.message

  return res.status(normalizedError.status).json({
    success: false,
    message,
    code: normalizedError.code,
    details: development ? normalizedError.details : null,
  })
}
