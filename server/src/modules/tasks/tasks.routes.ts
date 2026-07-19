import { Router } from "express";
import { requireAuth, type AuthedRequest } from "../../middleware/auth.js";
import { asyncHandler } from "../../lib/asyncHandler.js";
import {
  createTaskSchema,
  listQuerySchema,
  updateTaskSchema,
} from "../../lib/validation.js";
import * as taskService from "./tasks.service.js";

export const tasksRouter = Router();

tasksRouter.use(requireAuth);

tasksRouter.get(
  "/",
  asyncHandler(async (req: AuthedRequest, res) => {
    const { status } = listQuerySchema.parse(req.query);
    const tasks = await taskService.listTasks(req.userId!, status);
    res.json({ data: tasks });
  })
);

tasksRouter.post(
  "/",
  asyncHandler(async (req: AuthedRequest, res) => {
    const input = createTaskSchema.parse(req.body);
    const task = await taskService.createTask(req.userId!, input);
    res.status(201).json({ data: task });
  })
);

tasksRouter.patch(
  "/:id",
  asyncHandler(async (req: AuthedRequest, res) => {
    const input = updateTaskSchema.parse(req.body);
    const task = await taskService.updateTask(req.userId!, req.params.id, input);
    res.json({ data: task });
  })
);

tasksRouter.delete(
  "/:id",
  asyncHandler(async (req: AuthedRequest, res) => {
    await taskService.deleteTask(req.userId!, req.params.id);
    res.status(204).end();
  })
);
