import * as yup from "yup"

export const examCreateSchema = yup.object({
  name: yup.string().trim().required("Exam name is required"),
  type: yup
    .string()
    .oneOf(
      ["Quarterly", "Half Yearly", "Annual", "Mock Test"],
      "Invalid exam type",
    )
    .required("Exam type is required"),
  startDate: yup
    .string()
    .matches(/^\d{4}-\d{2}-\d{2}$/, "Start date must be in YYYY-MM-DD format")
    .required("Start date is required"),
  endDate: yup
    .string()
    .matches(/^\d{4}-\d{2}-\d{2}$/, "End date must be in YYYY-MM-DD format")
    .required("End date is required"),
  classIds: yup
    .array()
    .of(yup.string().matches(/^[0-9a-fA-F]{24}$/, "Must be a valid class ID"))
    .min(1, "At least one class is required")
    .required("At least one class is required"),
  academicYear: yup.string().trim().required("Academic year is required"),
})
