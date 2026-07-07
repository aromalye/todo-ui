import type { TodoStatus } from "../../api/types";
import { cn } from "../../utils/cn";

const STATUS_META: Record<TodoStatus, { color: string; label: string; pulse: boolean }> = {
  pending: { color: "text-amber", label: "Pending", pulse: true },
  in_progress: { color: "text-signal-progress", label: "In progress", pulse: false },
  completed: { color: "text-signal-done", label: "Completed", pulse: false },
  cancelled: { color: "text-signal-idle", label: "Cancelled", pulse: false },
};

/**
 * The signature element of this UI: every todo's status renders as an LED
 * rather than a colored text pill, echoing the "ops console" concept the
 * whole app is built around. Pending tasks pulse gently -- literally
 * "awaiting action" -- everything else holds steady.
 */
export function StatusLed({ status, showLabel = true }: { status: TodoStatus; showLabel?: boolean }) {
  const meta = STATUS_META[status];
  return (
    <span className={cn("inline-flex items-center gap-2", meta.color)}>
      <span
        className={cn("h-2 w-2 rounded-full bg-current shadow-led", meta.pulse && "animate-pulse-soft")}
        aria-hidden="true"
      />
      {showLabel && <span className="text-xs font-medium">{meta.label}</span>}
    </span>
  );
}
