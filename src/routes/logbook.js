// essential imports
import { Router } from "express"
import mongoose from "mongoose"
// model imports
import { Logbook } from "../models/Logbook.js"
// middleware imports
import { authRequired, allowRoles, STAFF_TEACHER } from "../middleware/auth.js"
import { SchemaValidation } from "../middleware/SchemaValidation.js"
import { logbookCreateSchema } from "../schema/LogbookCreate.schema.js"
import { logbookUpdateSchema } from "../schema/LogbookUpdate.schema.js"

const router = Router()

// Require authentication for all logbook endpoints
router.use(authRequired)

function isValidObjectId(id) {
  return mongoose.Types.ObjectId.isValid(id)
}

//! GET /api/logbook - List all logbook entries
router.get("/", async (req, res, next) => {
  try {
    const logbookEntries = await Logbook.find().sort({ date: -1 }).lean()
    return res.json(logbookEntries)
  } catch (err) {
    return next(err)
  }
})

//! GET /api/logbook/:id - Get a logbook entry by ID
router.get("/:id", async (req, res, next) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: "Invalid logbook ID format" })
    }

    const item = await Logbook.findById(req.params.id).lean()

    if (!item) {
      return res.status(404).json({ error: "Logbook entry not found" })
    }

    return res.json(item)
  } catch (err) {
    return next(err)
  }
})

//! POST /api/logbook - Create a new logbook entry
router.post(
  "/",
  allowRoles(...STAFF_TEACHER),
  SchemaValidation(logbookCreateSchema),
  async (req, res, next) => {
    try {
      const {
        teacherName,
        classId,
        subjectId,
        date,
        topicCovered,
        homeworkGiven,
        remarks,
      } = req.body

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

      // Logbook entries cannot be dated in the past.
      const today = new Date().toISOString().slice(0, 10)
      if (date < today) {
        return res.status(400).json({
          error: "Logbook date cannot be in the past",
        })
      }

      const logbookEntry = await Logbook.create({
        teacherName,
        classId,
        subjectId,
        date,
        topicCovered,
        homeworkGiven,
        remarks,
      })

      return res.status(201).json(logbookEntry)
    } catch (err) {
      return next(err)
    }
  },
)

//! PUT /api/logbook/:id - Update logbook entry details

router.put(
  "/:id",
  allowRoles(...STAFF_TEACHER),
  SchemaValidation(logbookUpdateSchema),
  async (req, res, next) => {
    try {
      const { id } = req.params

      // Validate logbook ID
      if (!isValidObjectId(id)) {
        return res.status(400).json({
          error: "Invalid logbook ID format",
        })
      }

    const { date } = req.body
      const body = req.body

      if (Object.keys(body).length === 0) {
        return res.status(400).json({ error: "At least one field is required" })
      }

      if (date !== undefined) {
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

        // Logbook entries cannot be dated in the past.
        const today = new Date().toISOString().slice(0, 10)

        if (date < today) {
          return res.status(400).json({
            error: "Logbook date cannot be in the past",
          })
        }
      }

      const updated = await Logbook.findByIdAndUpdate(
        id,
        { $set: body },
        {
          returnDocument: "after",
          runValidators: true,
        },
      ).lean()

      if (!updated) {
        return res.status(404).json({
          error: "Logbook entry not found",
        })
      }

      return res.json(updated)
    } catch (err) {
      return next(err)
    }
  },
)

//! DELETE /api/logbook/:id - Delete logbook entry
router.delete("/:id", allowRoles(...STAFF_TEACHER), async (req, res, next) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: "Invalid logbook ID format" })
    }

    const deleted = await Logbook.findByIdAndDelete(req.params.id).lean()

    if (!deleted) {
      return res.status(404).json({ error: "Logbook entry not found" })
    }
    
    return res.json({ ok: true })
  } catch (err) {
    return next(err)
  }
})

export default router
