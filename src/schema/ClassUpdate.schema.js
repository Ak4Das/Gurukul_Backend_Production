import * as yup from "yup"

export const classUpdateSchema = yup.object({
  name: yup.string().trim().min(1, "Class name cannot be empty"),
  section: yup.string().trim().min(1, "Section cannot be empty"),
  academicYear: yup.string().trim().min(1, "Academic year cannot be empty"),
  status: yup.string().oneOf(["active", "archived"], "Invalid status"),
  capacity: yup
    .number()
    .typeError("Capacity must be a number")
    .integer("Capacity must be a whole number")
    .min(1, "Capacity must be at least 1"),
  room: yup.string().trim().min(1, "Room cannot be empty"),
})
