import { useState, type FormEvent } from "react";
import type { Task } from "../../types";
import { useDeleteTask, useUpdateTask } from "./useTasks";
import { formatDueDate, todayISO } from "../../lib/date";
import { ConfirmDialog } from "../../components/ConfirmDialog";

export function TaskItem({ task }: { task: Task }) {
  const updateTask = useUpdateTask();
  const deleteTask = useDeleteTask();
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [dueDate, setDueDate] = useState(task.dueDate ?? "");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isDone = task.status === "done";

  function toggle() {
    updateTask.mutate({ id: task.id, status: isDone ? "todo" : "done" });
  }

  function startEdit() {
    setTitle(task.title);
    setDueDate(task.dueDate ?? "");
    setError(null);
    setEditing(true);
  }

  function cancelEdit() {
    setEditing(false);
    setError(null);
  }

  async function saveEdit(e: FormEvent) {
    e.preventDefault();
    const trimmed = title.trim();
    if (trimmed.length < 1 || trimmed.length > 120) {
      setError("Title must be 1–120 characters.");
      return;
    }
    if (dueDate && dueDate < todayISO()) {
      setError("Due date cannot be in the past.");
      return;
    }
    await updateTask.mutateAsync({
      id: task.id,
      title: trimmed,
      dueDate: dueDate || null,
    });
    setEditing(false);
  }

  if (editing) {
    return (
      <li className="rounded-xl bg-white p-4 shadow-sm">
        <form onSubmit={saveEdit} className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <input
            type="text"
            aria-label="Edit title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            autoFocus
            onKeyDown={(e) => e.key === "Escape" && cancelEdit()}
          />
          <input
            type="date"
            aria-label="Edit due date"
            value={dueDate}
            min={todayISO()}
            onChange={(e) => setDueDate(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-600 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
          />
          <div className="flex gap-2">
            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            >
              Save
            </button>
            <button
              type="button"
              onClick={cancelEdit}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-300"
            >
              Cancel
            </button>
          </div>
        </form>
        {error && (
          <p className="mt-2 text-sm text-red-600" role="alert">
            {error}
          </p>
        )}
      </li>
    );
  }

  const due = formatDueDate(task.dueDate);

  return (
    <li
      className={
        "flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm " +
        (isDone ? "opacity-60" : "")
      }
    >
      <input
        type="checkbox"
        checked={isDone}
        onChange={toggle}
        aria-label={isDone ? "Mark as active" : "Mark as complete"}
        className="h-5 w-5 shrink-0 rounded border-slate-300 text-indigo-600 focus:ring-indigo-400"
      />
      <div className="min-w-0 flex-1">
        <p
          className={
            "truncate text-sm font-medium text-slate-900 " +
            (isDone ? "line-through" : "")
          }
        >
          {task.title}
        </p>
        {due && <p className="text-xs text-slate-500">Due {due}</p>}
      </div>
      <button
        type="button"
        onClick={startEdit}
        aria-label="Edit task"
        className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-300"
      >
        ✎
      </button>
      <button
        type="button"
        onClick={() => setConfirmOpen(true)}
        aria-label="Delete task"
        className="rounded-md p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600 focus:outline-none focus:ring-2 focus:ring-red-300"
      >
        🗑
      </button>

      <ConfirmDialog
        open={confirmOpen}
        title="Delete task?"
        message={`"${task.title}" will be permanently removed.`}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => {
          setConfirmOpen(false);
          deleteTask.mutate(task.id);
        }}
      />
    </li>
  );
}
