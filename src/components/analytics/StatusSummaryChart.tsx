import type { StatusSummaryRow } from "../../api/types";
import { StatusLed } from "../todos/StatusLed";

const BAR_COLOR: Record<StatusSummaryRow["status"], string> = {
  pending: "bg-amber",
  in_progress: "bg-signal-progress",
  completed: "bg-signal-done",
  cancelled: "bg-signal-idle",
};

/**
 * A small hand-rolled bar chart. Pulling in a charting library for four
 * bars would be overkill -- plain divs sized by percentage keep this
 * dependency-free and easy to restyle.
 */
export function StatusSummaryChart({ rows }: { rows: StatusSummaryRow[] }) {
  const max = Math.max(...rows.map((r) => r.total), 1);

  return (
    <div className="console-panel p-5">
      <h3 className="font-display text-sm font-semibold mb-4">Status summary</h3>
      {rows.length === 0 ? (
        <p className="text-sm text-muted">No active tasks yet.</p>
      ) : (
        <div className="flex flex-col gap-3">
          {rows.map((row) => (
            <div key={row.status} className="flex items-center gap-3">
              <div className="w-32 shrink-0">
                <StatusLed status={row.status} />
              </div>
              <div className="flex-1 h-2 rounded-full bg-ink-raised overflow-hidden">
                <div
                  className={`h-full rounded-full ${BAR_COLOR[row.status]}`}
                  style={{ width: `${(row.total / max) * 100}%` }}
                />
              </div>
              <span className="w-6 text-right font-mono text-xs text-muted">{row.total}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
