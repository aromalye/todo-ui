import type { TodoPriority } from "../../api/types";
import { cn } from "../../utils/cn";

const PRIORITY_META: Record<TodoPriority, { classes: string; label: string }> = {
  low: { classes: "border-ink-border text-muted", label: "Low" },
  medium: { classes: "border-signal-progress/40 text-signal-progress", label: "Medium" },
  high: { classes: "border-amber/40 text-amber", label: "High" },
  urgent: { classes: "border-signal-urgent/50 text-signal-urgent bg-signal-urgent/10", label: "Urgent" },
};

export function PriorityBadge({ priority }: { priority: TodoPriority }) {
  const meta = PRIORITY_META[priority];
  return (
    <span
      className={cn(
        "inline-flex items-center rounded border px-1.5 py-0.5 font-mono text-[11px] uppercase tracking-wide",
        meta.classes
      )}
    >
      {meta.label}
    </span>
  );
}
