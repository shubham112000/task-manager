import { useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { AddTaskForm } from "./AddTaskForm";
import { FilterBar } from "./FilterBar";
import { TaskList } from "./TaskList";
import type { StatusFilter } from "../../types";

export function TaskListPage() {
  const { user, logout } = useAuth();
  const [filter, setFilter] = useState<StatusFilter>("all");

  return (
    <div className="min-h-screen">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-4">
          <h1 className="text-lg font-bold text-slate-900">TaskFlow</h1>
          <div className="flex items-center gap-3 text-sm">
            <span className="hidden text-slate-500 sm:inline">{user?.email}</span>
            <button
              type="button"
              onClick={logout}
              className="rounded-lg border border-slate-300 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-300"
            >
              Log out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-2xl space-y-6 px-4 py-8">
        <AddTaskForm filter={filter} />
        <FilterBar value={filter} onChange={setFilter} />
        <TaskList filter={filter} />
      </main>
    </div>
  );
}
