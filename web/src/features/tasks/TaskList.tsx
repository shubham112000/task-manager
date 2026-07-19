import type { StatusFilter } from "../../types";
import { useTasks } from "./useTasks";
import { TaskItem } from "./TaskItem";

export function TaskList({ filter }: { filter: StatusFilter }) {
  const { data: tasks, isLoading, isError } = useTasks(filter);

  if (isLoading) {
    return <p className="py-10 text-center text-sm text-slate-500">Loading tasks…</p>;
  }

  if (isError) {
    return (
      <p className="py-10 text-center text-sm text-red-600">
        Could not load tasks. Please try again.
      </p>
    );
  }

  if (!tasks || tasks.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white py-12 text-center">
        <p className="text-sm font-medium text-slate-700">
          {filter === "all"
            ? "No tasks yet — add your first one above."
            : filter === "todo"
              ? "Nothing active. Nice work!"
              : "No completed tasks yet."}
        </p>
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  );
}
