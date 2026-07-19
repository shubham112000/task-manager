export type TaskStatus = "todo" | "done";

export interface Task {
  id: string;
  title: string;
  dueDate: string | null;
  status: TaskStatus;
  createdAt: string;
  updatedAt: string;
}

export interface AuthUser {
  id: string;
  email: string;
}

export type StatusFilter = "all" | "todo" | "done";
