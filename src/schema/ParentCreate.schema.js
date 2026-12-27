import * as yup from "yup"

export const parentCreateSchema = yup
  .object({
    name: yup
      .string()
      .trim()
      .required("Parent name is required")
      .matches(/^[A-Z]/, "Parent name must start with a capital letter"),

    relation: yup
      .string()
      .oneOf(
        ["Father", "Mother", "Guardian"],
        "Relation must be Father, Mother, or Guardian",
      )
      .default("Guardian"),

    mobile: yup
      .string()
      .trim()
      .required("Mobile number is required")
      .matches(
        /^\+[1-9]\d{0,2} \d{5} \d{5}$/,
        "Mobile number must follow the format +91 12345 12345",
      ),

    email: yup
      .string()
      .trim()
      .email("Please enter a valid email address")
      .default(""),

    occupation: yup.string().trim().required("Parent occupation is required"),

    address: yup.string().trim().required("Parent address is required"),

    status: yup
      .string()
      .oneOf(["active", "inactive"], "Status must be active or inactive")
      .default("active"),
  })
  .required()
