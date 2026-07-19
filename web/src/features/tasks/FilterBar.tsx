import type { StatusFilter } from "../../types";

const OPTIONS: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "todo", label: "Active" },
  { value: "done", label: "Completed" },
];

interface FilterBarProps {
  value: StatusFilter;
  onChange: (value: StatusFilter) => void;
}

export function FilterBar({ value, onChange }: FilterBarProps) {
  return (
    <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1">
      {OPTIONS.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={
              "rounded-md px-4 py-1.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 " +
              (active
                ? "bg-indigo-600 text-white"
                : "text-slate-600 hover:text-slate-900")
            }
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
