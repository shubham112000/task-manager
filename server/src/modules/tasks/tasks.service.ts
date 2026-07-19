import { prisma } from "../../lib/db.js";
import { AppError } from "../../lib/AppError.js";

type Status = "todo" | "done";

interface TaskDTO {
  id: string;
  title: string;
  dueDate: string | null;
  status: Status;
  createdAt: string;
  updatedAt: string;
}

function toDTO(task: {
  id: string;
  title: string;
  dueDate: Date | null;
  status: string;
  createdAt: Date;
  updatedAt: Date;
}): TaskDTO {
  return {
    id: task.id,
    title: task.title,
    dueDate: task.dueDate ? task.dueDate.toISOString().slice(0, 10) : null,
    status: task.status === "done" ? "done" : "todo",
    createdAt: task.createdAt.toISOString(),
    updatedAt: task.updatedAt.toISOString(),
  };
}

export async function listTasks(userId: string, status: "all" | Status) {
  const tasks = await prisma.task.findMany({
    where: { userId, ...(status === "all" ? {} : { status }) },
    orderBy: { createdAt: "desc" },
  });
  return tasks.map(toDTO);
}

export async function createTask(
  userId: string,
  input: { title: string; dueDate?: string | null }
) {
  const task = await prisma.task.create({
    data: {
      userId,
      title: input.title,
      dueDate: input.dueDate ? new Date(input.dueDate) : null,
      status: "todo",
    },
  });
  return toDTO(task);
}

async function ownedTaskOrThrow(userId: string, id: string) {
  const task = await prisma.task.findUnique({ where: { id } });
  if (!task || task.userId !== userId) {
    throw new AppError(404, "not_found", "Task not found");
  }
  return task;
}

export async function updateTask(
  userId: string,
  id: string,
  input: { title?: string; dueDate?: string | null; status?: Status }
) {
  await ownedTaskOrThrow(userId, id);
  const task = await prisma.task.update({
    where: { id },
    data: {
      ...(input.title !== undefined ? { title: input.title } : {}),
      ...(input.dueDate !== undefined
        ? { dueDate: input.dueDate ? new Date(input.dueDate) : null }
        : {}),
      ...(input.status !== undefined ? { status: input.status } : {}),
    },
  });
  return toDTO(task);
}

export async function deleteTask(userId: string, id: string) {
  await ownedTaskOrThrow(userId, id);
  await prisma.task.delete({ where: { id } });
}
