// essential imports
import { Router } from "express"
import mongoose from "mongoose"
// model imports
import { FeeStructure } from "../models/FeeStructure.js"
// middleware imports
import { authRequired, allowRoles, STAFF } from "../middleware/auth.js"
import { SchemaValidation } from "../middleware/SchemaValidation.js"
import { feeStructureCreateSchema } from "../schema/FeeStructureCreate.schema.js"
import { feeStructureUpdateSchema } from "../schema/FeeStructureUpdate.schema.js"

const router = Router()

// Require authentication for all fee structure endpoints
router.use(authRequired)

function isValidObjectId(id) {
  return mongoose.Types.ObjectId.isValid(id)
}

//! GET /api/fee-structures - List all fee structures
router.get("/", async (req, res, next) => {
  try {
    const feeStructures = await FeeStructure.find().sort({ name: 1 }).lean()

    return res.json(feeStructures)
  } catch (err) {
    return next(err)
  }
})

//! GET /api/fee-structures/:id - Get fee structure by ID
router.get("/:id", async (req, res, next) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: "Invalid fee structure ID format" })
    }
    const item = await FeeStructure.findById(req.params.id).lean()
    if (!item) {
      return res.status(404).json({ error: "Fee structure not found" })
    }
    return res.json(item)
  } catch (err) {
    return next(err)
  }
})

//! POST /api/fee-structures - Create a new fee structure
router.post(
  "/",
  allowRoles(...STAFF),
  SchemaValidation(feeStructureCreateSchema),
  async (req, res, next) => {
    try {
      const { name, category, frequency, classIds, status } = req.body

      // Do not allow the same class to appear twice.
      const classIdsSet = new Set()

      for (const item of classIds) {
        if (classIdsSet.has(item.classId)) {
          return res.status(400).json({
            error: "Each class can only be added once",
          })
        }

        classIdsSet.add(item.classId)
      }

      const feeStructure = await FeeStructure.create({
        name,
        category,
        frequency,
        classIds,
        status,
      })

      return res.status(201).json(feeStructure)
    } catch (err) {
      return next(err)
    }
  },
)

//! PUT /api/fee-structures/:id - Replace fee structure details

router.put(
  "/:id",
  allowRoles(...STAFF),
  SchemaValidation(feeStructureUpdateSchema),
  async (req, res, next) => {
    try {
      if (!isValidObjectId(req.params.id)) {
        return res.status(400).json({
          error: "Invalid fee structure ID format",
        })
      }

      const { name, category, frequency, classIds, status } = req.body

      // Do not allow the same class to appear twice.

      const classIdsSet = new Set()

      for (const item of classIds) {
        if (classIdsSet.has(item.classId)) {
          return res.status(400).json({
            error: "Each class can only be added once",
          })
        }

        classIdsSet.add(item.classId)
      }

      const body = {
        name,
        category,
        frequency,
        classIds,
        status,
      }

      const updated = await FeeStructure.findByIdAndUpdate(
        req.params.id,
        { $set: body },
        {
          returnDocument: "after",
          runValidators: true,
        },
      ).lean()

      if (!updated) {
        return res.status(404).json({
          error: "Fee structure not found",
        })
      }

      return res.json(updated)
    } catch (err) {
      return next(err)
    }
  },
)

//! DELETE /api/fee-structures/:id - Delete fee structure
router.delete("/:id", allowRoles(...STAFF), async (req, res, next) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: "Invalid fee structure ID format" })
    }

    const deleted = await FeeStructure.findByIdAndDelete(req.params.id).lean()

    if (!deleted) {
      return res.status(404).json({ error: "Fee structure not found" })
    }
    
    return res.json({ ok: true })
  } catch (err) {
    return next(err)
  }
})

export default router
