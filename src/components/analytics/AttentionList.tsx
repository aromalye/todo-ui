import type { AttentionRow } from "../../api/types";
import { cn } from "../../utils/cn";

export function AttentionList({ rows }: { rows: AttentionRow[] }) {
  return (
    <div className="console-panel p-5">
      <h3 className="font-display text-sm font-semibold mb-1">Needs attention</h3>
      <p className="text-xs text-muted mb-4">
        Combines overdue and urgent tasks via a SQL <code className="font-mono">UNION</code>.
      </p>
      {rows.length === 0 ? (
        <p className="text-sm text-muted">Nothing needs attention right now.</p>
      ) : (
        <ul className="flex flex-col divide-y divide-ink-border">
          {rows.map((row) => (
            <li key={`${row.id}-${row.reason}`} className="flex items-center justify-between py-2 text-sm">
              <span className="truncate">{row.title}</span>
              <span
                className={cn(
                  "font-mono text-[11px] uppercase tracking-wide",
                  row.reason === "overdue" ? "text-signal-urgent" : "text-amber"
                )}
              >
                {row.reason}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
