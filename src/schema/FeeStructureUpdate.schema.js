import * as yup from "yup"

const feeClassSchema = yup.object({
  classId: yup
    .string()
    .matches(/^[0-9a-fA-F]{24}$/, "Must be a valid class ID")
    .required("Class ID is required"),
  amount: yup
    .number()
    .typeError("Amount must be a number")
    .integer("Amount must be a whole number")
    .min(0, "Amount cannot be negative")
    .required("Amount is required"),
})

export const feeStructureUpdateSchema = yup.object({
  name: yup.string().trim().required("Fee structure name is required"),
  category: yup
    .string()
    .oneOf(
      [
        "tuition",
        "transport",
        "exam",
        "admission",
        "lab",
        "activity",
        "other",
      ],
      "Invalid fee category",
    )
    .required("Category is required"),
  frequency: yup
    .string()
    .oneOf(
      ["one time", "monthly", "quarterly", "annually"],
      "Invalid frequency",
    )
    .required("Frequency is required"),
  classIds: yup
    .array()
    .of(feeClassSchema)
    .min(1, "At least one class is required")
    .required("At least one class is required"),
  status: yup
    .string()
    .oneOf(["active", "inactive"], "Invalid status")
    .required("Status is required"),
})
