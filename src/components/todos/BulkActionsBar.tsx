import { Button } from "../common/Button";

interface BulkActionsBarProps {
  count: number;
  onDelete: () => void;
  onClear: () => void;
}

export function BulkActionsBar({ count, onDelete, onClear }: BulkActionsBarProps) {
  if (count === 0) return null;

  return (
    <div className="console-panel flex items-center justify-between px-4 py-2.5 text-sm">
      <span className="text-muted">
        <span className="font-mono text-paper">{count}</span> selected
      </span>
      <div className="flex gap-2">
        <Button size="sm" variant="ghost" onClick={onClear}>
          Clear
        </Button>
        <Button size="sm" variant="danger" onClick={onDelete}>
          Delete selected
        </Button>
      </div>
    </div>
  );
}
