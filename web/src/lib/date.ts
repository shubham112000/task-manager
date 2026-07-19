const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

export function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

// Formats "YYYY-MM-DD" as "MMM D" without timezone drift.
export function formatDueDate(iso: string | null): string | null {
  if (!iso) return null;
  const [, month, day] = iso.split("-").map(Number);
  if (!month || !day) return null;
  return `${MONTHS[month - 1]} ${day}`;
}
