import * as yup from "yup"

export const parentUpdateSchema = yup
  .object({
    name: yup
      .string()
      .trim()
      .matches(/^[A-Z]/, "Parent name must start with a capital letter")
      .optional(),

    relation: yup
      .string()
      .oneOf(
        ["Father", "Mother", "Guardian"],
        "Relation must be Father, Mother, or Guardian",
      )
      .optional(),

    mobile: yup
      .string()
      .trim()
      .matches(
        /^\+[1-9]\d{0,2} \d{5} \d{5}$/,
        "Mobile number must follow the format +91 12345 12345",
      )
      .optional(),

    email: yup
      .string()
      .trim()
      .lowercase()
      .email("Please enter a valid email address")
      .optional(),

    occupation: yup
      .string()
      .trim()
      .min(1, "Parent occupation cannot be empty")
      .optional(),

    address: yup
      .string()
      .trim()
      .min(1, "Parent address cannot be empty")
      .optional(),

    status: yup
      .string()
      .oneOf(["active", "inactive"], "Status must be active or inactive")
      .optional(),
  })
  .test(
    "at-least-one-field",
    "At least one parent field must be provided",
    (value) => Object.keys(value || {}).length > 0,
  )
