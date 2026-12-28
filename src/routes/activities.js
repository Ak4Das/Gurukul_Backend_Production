// essential imports
import { Router } from "express"
import mongoose from "mongoose"
// model imports
import { Activity } from "../models/Activity.js"
// middleware imports
import { authRequired, allowRoles, STAFF_TEACHER } from "../middleware/auth.js"
import { SchemaValidation } from "../middleware/SchemaValidation.js"
import { activityCreateSchema } from "../schema/ActivityCreate.schema.js"
import { activityUpdateSchema } from "../schema/ActivityUpdate.schema.js"

const router = Router()
router.use(authRequired)

function isValidObjectId(id) {
  return mongoose.Types.ObjectId.isValid(id)
}

//! GET /api/activities - Find all matching activities
router.get("/", async (req, res, next) => {
  try {
    const activities = await Activity.find().sort({ date: -1 }).lean()
    return res.json(activities)
  } catch (err) {
    return next(err)
  }
})

//! GET /api/activities/:id - Find single activity by ID
router.get("/:id", async (req, res, next) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: "Invalid activity ID format" })
    }

    const item = await Activity.findById(req.params.id).lean()

    if (!item) return res.status(404).json({ error: "Activity not found" })

    return res.json(item)
  } catch (err) {
    return next(err)
  }
})

//! POST /api/activities - Create activity
router.post(
  "/",
  allowRoles(...STAFF_TEACHER),
  SchemaValidation(activityCreateSchema),
  async (req, res, next) => {
    try {
      const { title, type, date, classIds, inCharge, status, description } =
        req.body

      // Check whether the date is a real calendar date.
      const [year, month, day] = date.split("-").map(Number)
      const parsedDate = new Date(Date.UTC(year, month - 1, day))
      if (
        parsedDate.getUTCFullYear() !== year ||
        parsedDate.getUTCMonth() !== month - 1 ||
        parsedDate.getUTCDate() !== day
      ) {
        return res.status(400).json({
          error: "Invalid date",
        })
      }

      // Activities cannot be scheduled in the past.
      const today = new Date().toISOString().slice(0, 10)
      if (date < today) {
        return res.status(400).json({
          error: "Activity date cannot be in the past",
        })
      }

      const item = await Activity.create({
        title,
        type,
        date,
        classIds,
        inCharge,
        status,
        description,
      })

      return res.status(201).json(item)
    } catch (err) {
      return next(err)
    }
  },
)

//! PUT /api/activities/:id - Update activity by ID
router.put(
  "/:id",
  allowRoles(...STAFF_TEACHER),
  SchemaValidation(activityUpdateSchema),
  async (req, res, next) => {
    try {
      // Validate activity ID
      if (!isValidObjectId(req.params.id)) {
        return res.status(400).json({
          error: "Invalid activity ID format",
        })
      }

      const body = req.body

      if (Object.keys(body).length === 0) {
        return res.status(400).json({ error: "At least one field is required" })
      }

      if (body.date !== undefined) {
        const [year, month, day] = body.date.split("-").map(Number)
        const parsedDate = new Date(Date.UTC(year, month - 1, day))

        if (
          parsedDate.getUTCFullYear() !== year ||
          parsedDate.getUTCMonth() !== month - 1 ||
          parsedDate.getUTCDate() !== day
        ) {
          return res.status(400).json({ error: "Invalid date" })
        }

        const today = new Date().toISOString().slice(0, 10)
        if (body.date < today) {
          return res.status(400).json({
            error: "Activity date cannot be in the past",
          })
        }
      }

      const updated = await Activity.findByIdAndUpdate(
        req.params.id,
        { $set: body },
        {
          returnDocument: "after",
          runValidators: true,
        },
      ).lean()

      if (!updated) {
        return res.status(404).json({
          error: "Activity not found",
        })
      }

      return res.json(updated)
    } catch (err) {
      return next(err)
    }
  },
)

//! DELETE /api/activities/:id - Delete activity by ID
router.delete("/:id", allowRoles(...STAFF_TEACHER), async (req, res, next) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: "Invalid activity ID format" })
    }

    const deleted = await Activity.findByIdAndDelete(req.params.id).lean()

    if (!deleted) return res.status(404).json({ error: "Activity not found" })

    return res.json({ ok: true })
  } catch (err) {
    return next(err)
  }
})

export default router
