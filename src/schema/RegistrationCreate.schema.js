import * as yup from "yup"

export const registrationCreateSchema = yup.object({
  firstName: yup.string().trim().required("First name is required"),
  lastName: yup.string().trim().default(""),
  gender: yup
    .string()
    .oneOf(["Male", "Female", "Other"], "Invalid gender")
    .required("Gender is required"),
  dob: yup
    .string()
    .matches(
      /^\d{4}-\d{2}-\d{2}$/,
      "Date of birth must be in YYYY-MM-DD format",
    )
    .required("Date of birth is required"),
  nationality: yup.string().trim().default("Indian"),
  curriculum: yup
    .string()
    .oneOf(["CBSE"], "Invalid curriculum")
    .required("Curriculum is required"),
  classAppliedFor: yup
    .string()
    .trim()
    .required("Class applied for is required"),
  academicYear: yup
    .string()
    .trim()
    .matches(/^\d{4}-\d{4}$/, "Academic year must look like 2026-2027")
    .required("Academic year is required"),
  address: yup.string().trim().required("Address is required"),
  allergies: yup.string().trim().default(""),
  medicalNotes: yup.string().trim().default(""),
  parentName: yup.string().trim().required("Guardian name is required"),
  parentRelation: yup
    .string()
    .oneOf(["Father", "Mother", "Guardian"], "Invalid parent relation")
    .default("Guardian"),
  parentMobile: yup
    .string()
    .trim()
    .matches(
      /^\+[1-9]\d{0,2} \d{5} \d{5}$/,
      "Mobile number must follow the format +91 12345 12345",
    )
    .required("Guardian mobile number is required"),
  parentEmail: yup
    .string()
    .trim()
    .email("Please enter a valid email address")
    .default(""),
  parentOccupation: yup
    .string()
    .trim()
    .required("Guardian occupation is required"),
})
