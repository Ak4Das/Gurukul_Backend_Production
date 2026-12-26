import * as yup from "yup"

export const activityUpdateSchema = yup.object({
  title: yup.string().trim().min(1, "Activity title cannot be empty"),
  type: yup
    .string()
    .trim()
    .oneOf(
      ["Sports", "Cultural", "Academic", "Community", "Club"],
      "Invalid activity type",
    ),
  date: yup
    .string()
    .matches(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format"),
  classIds: yup
    .array()
    .of(yup.string().matches(/^[0-9a-fA-F]{24}$/, "Must be a valid class ID"))
    .min(1, "At least one class is required"),
  inCharge: yup.string().trim().min(1, "In-charge name cannot be empty"),
  status: yup
    .string()
    .oneOf(
      ["scheduled", "in_progress", "completed", "cancelled"],
      "Invalid activity status",
    ),
  description: yup.string().trim(),
})
