import * as yup from "yup"

export const enrollSchema = yup.object({
  classId: yup
    .string()
    .matches(/^[0-9a-fA-F]{24}$/, "Please select a valid class")
    .required("Class is required"),
  admissionDate: yup
    .string()
    .matches(
      /^\d{4}-\d{2}-\d{2}$/,
      "Admission date must be in YYYY-MM-DD format",
    )
    .required("Admission date is required"),
  transportRequired: yup
    .string()
    .oneOf(["yes", "no"], "Invalid transport option")
    .required("Please select a transport option"),
  transportRoute: yup.string().trim().default(""),
  studentPassword: yup
    .string()
    .min(6, "Student password must be at least 6 characters")
    .required("Student password is required"),
  parentPassword: yup
    .string()
    .min(6, "Parent password must be at least 6 characters"),
})
