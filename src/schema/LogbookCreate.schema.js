import * as yup from "yup"

const objectIdMessage = "Must be a valid ID"

export const logbookCreateSchema = yup.object({
  teacherName: yup.string().trim().required("Teacher name is required"),
  classId: yup
    .string()
    .matches(/^[0-9a-fA-F]{24}$/, objectIdMessage)
    .required("Class ID is required"),
  subjectId: yup
    .string()
    .matches(/^[0-9a-fA-F]{24}$/, objectIdMessage)
    .required("Subject ID is required"),
  date: yup
    .string()
    .matches(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format")
    .required("Date is required"),
  topicCovered: yup.string().trim().required("Topic covered is required"),
  homeworkGiven: yup.string().trim().default(""),
  remarks: yup.string().trim().default(""),
})
