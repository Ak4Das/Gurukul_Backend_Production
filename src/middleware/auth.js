import jwt from "jsonwebtoken"
import dotenv from "dotenv"
import { ForbiddenError, UnauthorizedError } from "../errors/AppError.js"
import { User } from "../models/User.js"
import { isPortalProfileActive } from "../utils/isPortalProfileActive.js"
dotenv.config()

export async function authRequired(req, res, next) {
  const header = req.headers.authorization
  if (!header) {
    return next(new UnauthorizedError("Authentication token is required"))
  }
  const token = header.startsWith("Bearer ") ? header.split(" ")[1] : null
  if (!token) {
    return next(new UnauthorizedError("A Bearer token is required"))
  }
  try {
    // if jwt.verify fails then it throws error
    const tokenUser = jwt.verify(token, process.env.JWT_SECRET)

    if (["student", "parent"].includes(tokenUser.role)) {
      const user = await User.findById(tokenUser.id)
        .select("status role refId")
        .lean()

      if (
        !user ||
        user.status !== "active" ||
        user.role !== tokenUser.role ||
        !(await isPortalProfileActive(user))
      ) {
        return next(new ForbiddenError("Account inactive. Contact administrator."))
      }
    }

    req.user = tokenUser
    return next()
  } catch (error) {
    return next(error)
  }
}

export function allowRoles(...roles) {
  return (req, res, next) => {
    if (!req.user) {
      return next(new UnauthorizedError())
    }
    if (!roles.includes(req.user.role)) {
      return next(new ForbiddenError("You do not have permission for this action"))
    }
    next()
  }
}

// Different set of roles
export const STAFF = ["admin", "clerk", "supervisor"]
export const STAFF_TEACHER = ["admin", "clerk", "supervisor", "teacher"]
export const ALL_ROLES = [
  "admin",
  "clerk",
  "supervisor",
  "teacher",
  "student",
  "parent",
]
