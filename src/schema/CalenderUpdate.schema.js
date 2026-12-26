import * as yup from "yup"

export const calenderUpdateSchema = yup.object({
  title: yup.string().trim().required("Event title is required"),
  type: yup
    .string()
    .oneOf(
      ["holiday", "event", "exam", "meeting", "other"],
      "Invalid event type",
    )
    .required("Event type is required"),
  date: yup
    .string()
    .matches(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format")
    .required("Date is required"),
  description: yup.string().trim().default(""),
})
