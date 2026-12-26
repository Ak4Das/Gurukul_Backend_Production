import * as yup from "yup"

const attendanceRecordSchema = yup.object({
  studentId: yup
    .string()
    .matches(/^[0-9a-fA-F]{24}$/, "Must be a valid student ID")
    .required("Student ID is required"),
  status: yup
    .string()
    .oneOf(
      ["present", "absent", "late", "halfday", "leave"],
      "Invalid attendance status",
    )
    .default("present"),
})

export const attendanceCreateSchema = yup.object({
  classId: yup
    .string()
    .matches(/^[0-9a-fA-F]{24}$/, "Must be a valid class ID")
    .required("Class ID is required"),
  date: yup
    .string()
    .matches(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format")
    .required("Date is required"),
  records: yup.array().of(attendanceRecordSchema).required("Records are required"),
})
