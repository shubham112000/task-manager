import { useRef, useState, type FormEvent } from "react";
import { useCreateTask } from "./useTasks";
import { todayISO } from "../../lib/date";
import type { StatusFilter } from "../../types";
import { ApiError } from "../../lib/apiClient";

export function AddTaskForm({ filter }: { filter: StatusFilter }) {
  const createTask = useCreateTask(filter);
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [error, setError] = useState<string | null>(null);
  const titleRef = useRef<HTMLInputElement>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    const trimmed = title.trim();
    if (trimmed.length < 1 || trimmed.length > 120) {
      setError("Title must be between 1 and 120 characters.");
      return;
    }
    if (dueDate && dueDate < todayISO()) {
      setError("Due date cannot be in the past.");
      return;
    }

    try {
      await createTask.mutateAsync({
        title: trimmed,
        dueDate: dueDate || null,
      });
      setTitle("");
      setDueDate("");
      titleRef.current?.focus();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Could not add task.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-xl bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          ref={titleRef}
          type="text"
          aria-label="Task title"
          placeholder="Add a task…"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
        />
        <input
          type="date"
          aria-label="Due date (optional)"
          value={dueDate}
          min={todayISO()}
          onChange={(e) => setDueDate(e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-600 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
        />
        <button
          type="submit"
          disabled={createTask.isPending}
          className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 disabled:opacity-60"
        >
          Add
        </button>
      </div>
      {error && (
        <p className="mt-2 text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
