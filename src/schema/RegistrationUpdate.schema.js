import * as yup from "yup"

export const registrationUpdateSchema = yup.object({
  firstName: yup.string().trim().min(1, "First name cannot be empty"),
  lastName: yup.string().trim(),
  gender: yup.string().oneOf(["Male", "Female", "Other"], "Invalid gender"),
  dob: yup
    .string()
    .matches(
      /^\d{4}-\d{2}-\d{2}$/,
      "Date of birth must be in YYYY-MM-DD format",
    ),
  nationality: yup.string().trim(),
  curriculum: yup.string().oneOf(["CBSE"], "Invalid curriculum"),
  classAppliedFor: yup
    .string()
    .trim()
    .min(1, "Class applied for cannot be empty"),
  academicYear: yup
    .string()
    .trim()
    .matches(/^\d{4}-\d{4}$/, "Academic year must look like 2026-2027"),
  address: yup.string().trim().min(1, "Address cannot be empty"),
  allergies: yup.string().trim(),
  medicalNotes: yup.string().trim(),
  parentName: yup.string().trim().min(1, "Guardian name cannot be empty"),
  parentRelation: yup
    .string()
    .oneOf(["Father", "Mother", "Guardian"], "Invalid parent relation"),
  parentMobile: yup
    .string()
    .trim()
    .matches(
      /^\+[1-9]\d{0,2} \d{5} \d{5}$/,
      "Mobile number must follow the format +91 12345 12345",
    ),
  parentEmail: yup.string().trim().email("Please enter a valid email address"),
  parentOccupation: yup.string().trim(),
})
