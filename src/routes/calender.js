// essential imports
import { Router } from "express"
import mongoose from "mongoose"
// model imports
import { Calendar } from "../models/Calendar.js"
// middleware imports
import { authRequired, allowRoles, STAFF } from "../middleware/auth.js"
import { SchemaValidation } from "../middleware/SchemaValidation.js"
import { calenderCreateSchema } from "../schema/CalenderCreate.schema.js"
import { calenderUpdateSchema } from "../schema/CalenderUpdate.schema.js"

const router = Router()

// Require authentication for all calendar endpoints
router.use(authRequired)

function isValidObjectId(id) {
  return mongoose.Types.ObjectId.isValid(id)
}

//! GET /api/calendar - List all calendar events/entries
router.get("/", async (req, res, next) => {
  try {
    const calendarEntries = await Calendar.find().sort({ date: 1 }).lean()

    return res.json(calendarEntries)
  } catch (err) {
    return next(err)
  }
})

//! GET /api/calendar/:id - Get calendar entry by ID
router.get("/:id", async (req, res, next) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: "Invalid calendar entry ID format" })
    }

    const item = await Calendar.findById(req.params.id).lean()

    if (!item) {
      return res.status(404).json({ error: "Calendar entry not found" })
    }

    return res.json(item)
  } catch (err) {
    return next(err)
  }
})

//! POST /api/calendar - Create a new calendar entry

router.post(
  "/",
  allowRoles(...STAFF),
  SchemaValidation(calenderCreateSchema),
  async (req, res, next) => {
    try {
      const { title, type, date, description } = req.body

      // Check that the date is a real calendar date.
      const [year, month, day] = date.split("-").map(Number)
      const parsedDate = new Date(year, month - 1, day)

      if (
        parsedDate.getFullYear() !== year ||
        parsedDate.getMonth() !== month - 1 ||
        parsedDate.getDate() !== day
      ) {
        return res.status(400).json({ error: "Invalid calendar date" })
      }

      // Calendar entries cannot be dated in the past.
      const today = new Date().toISOString().slice(0, 10)

      if (date < today) {
        return res.status(400).json({
          error: "Calendar date cannot be in the past",
        })
      }

      const calendarEntry = await Calendar.create({
        title,
        type,
        date,
        description,
      })

      return res.status(201).json(calendarEntry)
    } catch (err) {
      return next(err)
    }
  },
)

//! PUT /api/calendar/:id - Update calendar entry details
router.put(
  "/:id",
  allowRoles(...STAFF),
  SchemaValidation(calenderUpdateSchema),
  async (req, res, next) => {
    try {
      if (!isValidObjectId(req.params.id)) {
        return res.status(400).json({
          error: "Invalid calendar entry ID format",
        })
      }

      const body = req.body

      const updated = await Calendar.findByIdAndUpdate(
        req.params.id,
        { $set: body },
        {
          returnDocument: "after",
          runValidators: true,
        },
      ).lean()

      if (!updated) {
        return res.status(404).json({
          error: "Calendar entry not found",
        })
      }

      return res.json(updated)
    } catch (err) {
      return next(err)
    }
  },
)

//! DELETE /api/calendar/:id - Delete calendar entry
router.delete("/:id", allowRoles(...STAFF), async (req, res, next) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: "Invalid calendar entry ID format" })
    }

    const deleted = await Calendar.findByIdAndDelete(req.params.id).lean()

    if (!deleted) {
      return res.status(404).json({ error: "Calendar entry not found" })
    }
    
    return res.json({ ok: true })
  } catch (err) {
    return next(err)
  }
})

export default router
