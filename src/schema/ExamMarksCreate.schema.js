import * as yup from "yup"

const markEntrySchema = yup.object({
  studentId: yup
    .string()
    .matches(/^[0-9a-fA-F]{24}$/, "Must be a valid student ID")
    .required("Student ID is required"),
  marks: yup
    .string()
    .matches(/^\d+(\.\d+)?$/, {
      message: "Marks must be a number",
      excludeEmptyString: true,
    })
    .nullable(),
})

export const examMarksCreateSchema = yup.object({
  classId: yup
    .string()
    .matches(/^[0-9a-fA-F]{24}$/, "Must be a valid class ID")
    .required("Class ID is required"),
  subjectId: yup
    .string()
    .matches(/^[0-9a-fA-F]{24}$/, "Must be a valid subject ID")
    .required("Subject ID is required"),
  entries: yup.array().of(markEntrySchema).default([]),
  action: yup
    .string()
    .oneOf(["draft", "submitted", "locked"], "Invalid marks action")
    .default("draft"),
})
