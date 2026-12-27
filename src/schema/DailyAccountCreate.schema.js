import * as yup from "yup"

export const dailyAccountCreateSchema = yup.object({
  date: yup
    .string()
    .matches(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format")
    .required("Date is required"),
  type: yup
    .string()
    .oneOf(["income", "expense"], "Invalid account type")
    .required("Type is required"),
  category: yup
    .string()
    .oneOf(["Donation", "Utilities", "Maintenance"], "Invalid category")
    .required("Category is required"),
  description: yup.string().trim().default(""),
  amount: yup
    .number()
    .typeError("Amount must be a number")
    .min(0, "Amount cannot be negative")
    .required("Amount is required"),
  mode: yup
    .string()
    .oneOf(["cash", "online", "check", "upi", "card"], "Invalid payment mode")
    .required("Payment mode is required"),
})
