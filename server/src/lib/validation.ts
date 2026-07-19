import { z } from "zod";

export const credentialsSchema = z.object({
  email: z.string().email("A valid email is required"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

const todayISO = () => new Date().toISOString().slice(0, 10);

const dueDateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Due date must be YYYY-MM-DD")
  .refine((d) => d >= todayISO(), "Due date cannot be in the past")
  .nullable()
  .optional();

export const createTaskSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(120, "Title too long"),
  dueDate: dueDateSchema,
});

export const updateTaskSchema = z
  .object({
    title: z.string().trim().min(1).max(120).optional(),
    dueDate: dueDateSchema,
    status: z.enum(["todo", "done"]).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
  });

export const listQuerySchema = z.object({
  status: z.enum(["all", "todo", "done"]).default("all"),
});
