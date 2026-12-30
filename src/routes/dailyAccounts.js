// essential imports
import { Router } from "express"
import mongoose from "mongoose"
// model imports
import { DailyAccount } from "../models/DailyAccount.js"
// middleware imports
import { authRequired, allowRoles, STAFF } from "../middleware/auth.js"
import { SchemaValidation } from "../middleware/SchemaValidation.js"
import { dailyAccountCreateSchema } from "../schema/DailyAccountCreate.schema.js"
import { dailyAccountUpdateSchema } from "../schema/DailyAccountUpdate.schema.js"

const router = Router()

// Require authentication for all daily account endpoints
router.use(authRequired)

function isValidObjectId(id) {
  return mongoose.Types.ObjectId.isValid(id)
}

//! GET /api/daily-accounts - List all daily account entries
router.get("/", async (req, res, next) => {
  try {
    const dailyAccounts = await DailyAccount.find().sort({ date: -1 }).lean()

    return res.json(dailyAccounts)
  } catch (err) {
    return next(err)
  }
})

//! GET /api/daily-accounts/:id - Get a daily account record by ID
router.get("/:id", async (req, res, next) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: "Invalid daily account ID format" })
    }

    const item = await DailyAccount.findById(req.params.id).lean()

    if (!item) {
      return res.status(404).json({ error: "Daily account record not found" })
    }

    return res.json(item)
  } catch (err) {
    return next(err)
  }
})

//! POST /api/daily-accounts - Create a new daily account record
router.post(
  "/",
  allowRoles(...STAFF),
  SchemaValidation(dailyAccountCreateSchema),
  async (req, res, next) => {
    try {
      const { date, type, category, description, amount, mode } = req.body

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

      // Daily account entries cannot be dated in the past.
      const today = new Date().toISOString().slice(0, 10)

      if (date < today) {
        return res.status(400).json({
          error: "Daily account date cannot be in the past",
        })
      }

      // Make sure the selected category matches the income or expense type.
      if (category === "Donation" && type !== "income") {
        return res.status(400).json({
          error: "Donation category is only valid for income",
        })
      }

      if (["Utilities", "Maintenance"].includes(category) && type !== "expense") {
        return res.status(400).json({
          error: `${category} category is only valid for expense`,
        })
      }

      // Create only server-controlled fields
      const dailyAccount = await DailyAccount.create({
        date,
        type,
        category,
        description,
        amount,
        mode,
        recordedBy: req.user.username,
      })

      return res.status(201).json(dailyAccount)
    } catch (err) {
      return next(err)
    }
  },
)

//! PUT /api/daily-accounts/:id - Replace daily account details
router.put(
  "/:id",
  allowRoles(...STAFF),
  SchemaValidation(dailyAccountUpdateSchema),
  async (req, res, next) => {
    try {
      if (!isValidObjectId(req.params.id)) {
        return res.status(400).json({
          error: "Invalid daily account ID format",
        })
      }

      // Find the existing record
      const existing = await DailyAccount.findById(req.params.id).lean()

      if (!existing) {
        return res.status(404).json({
          error: "Daily account record not found",
        })
      }

      if (["Fees", "Salary"].includes(existing.category)) {
        return res.status(400).json({
          error: `${existing.category} records cannot be manually edited`,
        })
      }

      const { date, type, category, description, amount, mode } = req.body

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

      // Daily account entries cannot be dated in the past.
      const today = new Date().toISOString().slice(0, 10)

      if (date < today) {
        return res.status(400).json({
          error: "Daily account date cannot be in the past",
        })
      }

      // Make sure the selected category matches the income or expense type.
      if (category === "Donation" && type !== "income") {
        return res.status(400).json({
          error: "Donation category is only valid for income",
        })
      }

      if (["Utilities", "Maintenance"].includes(category) && type !== "expense") {
        return res.status(400).json({
          error: `${category} category is only valid for expense`,
        })
      }

      // Only allow fields that can be manually edited.
      const body = {
        date,
        type,
        category,
        description,
        amount,
        mode,
        recordedBy: req.user.username,
      }

      const updated = await DailyAccount.findByIdAndUpdate(
        req.params.id,
        { $set: body },
        {
          returnDocument: "after",
          runValidators: true,
        },
      ).lean()

      return res.json(updated)
    } catch (err) {
      return next(err)
    }
  },
)

//! DELETE /api/daily-accounts/:id - Delete daily account record
router.delete("/:id", allowRoles(...STAFF), async (req, res, next) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: "Invalid daily account ID format" })
    }

    const deleted = await DailyAccount.findByIdAndDelete(req.params.id).lean()

    if (!deleted) {
      return res.status(404).json({ error: "Daily account record not found" })
    }

    return res.json({ ok: true })
  } catch (err) {
    return next(err)
  }
})

export default router
