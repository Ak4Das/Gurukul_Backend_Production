import * as yup from "yup"

export const feeCreateSchema = yup.object({
  studentId: yup
    .string()
    .matches(/^[0-9a-fA-F]{24}$/, "Must be a valid student ID")
    .required("Student ID is required"),
  lateFee: yup
    .number()
    .typeError("Late fee must be a number")
    .min(0, "Late fee cannot be negative")
    .default(0),
  discount: yup
    .number()
    .typeError("Discount must be a number")
    .min(0, "Discount cannot be negative")
    .default(0),
  mode: yup
    .string()
    .oneOf(["cash", "online", "check", "upi", "card"], "Invalid payment mode")
    .default("cash"),
  remarks: yup.string().trim().default(""),
})
