import * as yup from "yup"

export const activityCreateSchema = yup.object({
  title: yup.string().trim().required("Activity title is required"),
  type: yup
    .string()
    .trim()
    .oneOf(
      ["Sports", "Cultural", "Academic", "Community", "Club"],
      "Invalid activity type",
    )
    .required("Activity type is required"),
  date: yup
    .string()
    .matches(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format")
    .required("Date is required"),
  classIds: yup
    .array()
    .of(yup.string().matches(/^[0-9a-fA-F]{24}$/, "Must be a valid class ID"))
    .min(1, "At least one class is required")
    .required("Class IDs are required"),
  inCharge: yup.string().trim().required("In-charge name is required"),
  status: yup
    .string()
    .oneOf(
      ["scheduled", "in_progress", "completed", "cancelled"],
      "Invalid activity status",
    )
    .required("Status is required"),
  description: yup.string().trim().default(""),
})
