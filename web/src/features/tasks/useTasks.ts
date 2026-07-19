import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { api } from "../../lib/apiClient";
import type { StatusFilter, Task, TaskStatus } from "../../types";

const key = (status: StatusFilter) => ["tasks", status] as const;

export function useTasks(status: StatusFilter) {
  return useQuery({
    queryKey: key(status),
    queryFn: () =>
      api<Task[]>(`/tasks${status === "all" ? "" : `?status=${status}`}`),
  });
}

export function useCreateTask(status: StatusFilter) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: { title: string; dueDate?: string | null }) =>
      api<Task>("/tasks", { method: "POST", body: input }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["tasks"] });
      void status;
    },
  });
}

export function useUpdateTask() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      ...input
    }: {
      id: string;
      title?: string;
      dueDate?: string | null;
      status?: TaskStatus;
    }) => api<Task>(`/tasks/${id}`, { method: "PATCH", body: input }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["tasks"] });
    },
  });
}

export function useDeleteTask() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => api<void>(`/tasks/${id}`, { method: "DELETE" }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["tasks"] });
    },
  });
}
