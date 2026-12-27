import * as yup from "yup"

export const noticeUpdateSchema = yup.object({
  title: yup.string().trim().required("Title is required"),
  content: yup.string().trim().required("Content is required"),
  date: yup
    .string()
    .matches(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format")
    .required("Date is required"),
  status: yup
    .string()
    .oneOf(["draft", "published", "archived"], "Invalid status")
    .required("Status is required"),
  audience: yup
    .string()
    .oneOf(
      ["all", "students", "teachers", "parents", "staff"],
      "Invalid audience",
    )
    .required("Audience is required"),
})
