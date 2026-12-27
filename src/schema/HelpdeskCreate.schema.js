import * as yup from "yup"

export const helpdeskCreateSchema = yup.object({
  subject: yup.string().trim().required("Subject is required"),
  description: yup.string().trim().required("Description is required"),
  category: yup
    .string()
    .oneOf(
      [
        "Academic",
        "Fees & Finance",
        "Transport",
        "IT & Portal",
        "Hostel",
        "General Query",
        "Other",
      ],
      "Invalid helpdesk category",
    )
    .default("General Query"),
  priority: yup
    .string()
    .oneOf(["low", "medium", "high", "urgent"], "Invalid helpdesk priority")
    .default("medium"),
})
