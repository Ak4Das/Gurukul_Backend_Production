// fs/promises - This module provides asynchronous filesystem operations using Promises.
import { appendFile, mkdir } from "node:fs/promises"
// path - This module provides methods for working with filesystem paths.
import path from "node:path"
// url - This method converts a file URL into a normal filesystem path.
// It converts something like file:///home/project/src/utils/logger.js into /home/project/src/utils/logger.js
import { fileURLToPath } from "node:url"

// import.meta.url - Returns the URL of the current JavaScript module. current javascript module means this particular errorLogger.js module
// We need currentDirectory because we want to create the log file relative to the location of this JavaScript file
const currentDirectory = path.dirname(fileURLToPath(import.meta.url))
// path.resolve(currentDirectory, "../../logs") - Move two directory backward from currentDirectory and enter the logs directory.
const logDirectory = path.resolve(currentDirectory, "../../logs")
// logFile is the actual log file.
const logFile = path.join(logDirectory, "error.log")

export async function logError(error, req, status, code) {
  const entry = {
    timestamp: new Date().toISOString(),
    method: req?.method,
    path: req?.originalUrl?.split("?")[0],
    status,
    code,
    name: error?.name || "Error",
    message: error?.message || (typeof error === "string" ? error : "Unknown error"),
    stack: error?.stack,
  }

  // Creates the logs directory if it doesn't already exist.
  // recursive: true allows Node.js to create missing parent directories as well.
  await mkdir(logDirectory, { recursive: true })
  await appendFile(logFile, `${JSON.stringify(entry)}\n`, "utf8")
}
