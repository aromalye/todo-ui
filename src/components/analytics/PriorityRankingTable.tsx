import type { PriorityRankingRow } from "../../api/types";
import { PriorityBadge } from "../todos/PriorityBadge";
import { StatusLed } from "../todos/StatusLed";

export function PriorityRankingTable({ rows }: { rows: PriorityRankingRow[] }) {
  return (
    <div className="console-panel p-5">
      <h3 className="font-display text-sm font-semibold mb-1">Priority ranking</h3>
      <p className="text-xs text-muted mb-4">
        Ranked within each status via a SQL window function (see <code className="font-mono">/analytics/priority-ranking</code>).
      </p>
      {rows.length === 0 ? (
        <p className="text-sm text-muted">No active tasks yet.</p>
      ) : (
        <div className="flex flex-col divide-y divide-ink-border">
          {rows.map((row) => (
            <div key={row.id} className="flex items-center gap-3 py-2 text-sm">
              <span className="font-mono text-xs text-muted w-6">#{row.priority_rank}</span>
              <span className="flex-1 truncate">{row.title}</span>
              <PriorityBadge priority={row.priority} />
              <StatusLed status={row.status} showLabel={false} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
