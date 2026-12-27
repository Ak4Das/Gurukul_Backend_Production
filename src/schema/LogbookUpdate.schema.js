import * as yup from "yup"

export const logbookUpdateSchema = yup.object({
  teacherName: yup.string().trim().min(1, "Teacher name cannot be empty"),
  classId: yup.string().matches(/^[0-9a-fA-F]{24}$/, "Must be a valid class ID"),
  subjectId: yup
    .string()
    .matches(/^[0-9a-fA-F]{24}$/, "Must be a valid subject ID"),
  date: yup
    .string()
    .matches(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format"),
  topicCovered: yup.string().trim().min(1, "Topic covered cannot be empty"),
  homeworkGiven: yup.string().trim(),
  remarks: yup.string().trim(),
})
