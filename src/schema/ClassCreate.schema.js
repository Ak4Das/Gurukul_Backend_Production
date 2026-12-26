import * as yup from "yup"

export const classCreateSchema = yup.object({
  name: yup.string().trim().required("Class name is required"),
  section: yup.string().trim().required("Section is required"),
  academicYear: yup.string().trim().required("Academic year is required"),
  status: yup.string().oneOf(["active", "archived"], "Invalid status"),
  capacity: yup
    .number()
    .typeError("Capacity must be a number")
    .integer("Capacity must be a whole number")
    .min(1, "Capacity must be at least 1"),
  room: yup.string().trim().required("Room is required"),
})
