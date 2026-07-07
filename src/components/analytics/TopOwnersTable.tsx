import type { TopOwnerRow } from "../../api/types";

export function TopOwnersTable({ rows }: { rows: TopOwnerRow[] }) {
  return (
    <div className="console-panel p-5">
      <h3 className="font-display text-sm font-semibold mb-4">Top owners</h3>
      {rows.length === 0 ? (
        <p className="text-sm text-muted">No data yet.</p>
      ) : (
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wide text-muted border-b border-ink-border">
              <th className="pb-2 font-medium">User</th>
              <th className="pb-2 font-medium text-right">Active tasks</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.user_id} className="border-b border-ink-border last:border-0">
                <td className="py-2 font-mono text-xs">{row.username}</td>
                <td className="py-2 text-right">{row.todo_count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
