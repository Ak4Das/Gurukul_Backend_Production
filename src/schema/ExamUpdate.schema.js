import * as yup from "yup"

export const examUpdateSchema = yup.object({
  name: yup.string().trim().min(1, "Exam name cannot be empty"),
  type: yup
    .string()
    .oneOf(
      ["Quarterly", "Half Yearly", "Annual", "Mock Test"],
      "Invalid exam type",
    ),
  startDate: yup
    .string()
    .matches(/^\d{4}-\d{2}-\d{2}$/, "Start date must be in YYYY-MM-DD format"),
  endDate: yup
    .string()
    .matches(/^\d{4}-\d{2}-\d{2}$/, "End date must be in YYYY-MM-DD format"),
  classIds: yup
    .array()
    .of(yup.string().matches(/^[0-9a-fA-F]{24}$/, "Must be a valid class ID"))
    .min(1, "At least one class is required"),
  academicYear: yup.string().trim(),
})
