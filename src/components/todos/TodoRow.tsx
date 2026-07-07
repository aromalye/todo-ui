import type { Todo } from "../../api/types";
import { formatRelative, isOverdue } from "../../utils/formatDate";
import { cn } from "../../utils/cn";
import { StatusLed } from "./StatusLed";
import { PriorityBadge } from "./PriorityBadge";
import { TagChip } from "./TagChip";

interface TodoRowProps {
  todo: Todo;
  isSelected: boolean;
  onToggleSelect: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export function TodoRow({ todo, isSelected, onToggleSelect, onEdit, onDelete }: TodoRowProps) {
  const overdue = isOverdue(todo.due_date, todo.status);

  return (
    <div
      className={cn(
        "grid grid-cols-[auto_auto_1fr_auto_auto_auto] items-center gap-4 border-b border-ink-border px-4 py-3 text-sm hover:bg-ink-raised/60 transition-colors",
        todo.is_deleted && "opacity-50"
      )}
    >
      <input
        type="checkbox"
        checked={isSelected}
        onChange={onToggleSelect}
        aria-label={`Select ${todo.title}`}
        className="accent-amber h-3.5 w-3.5"
      />

      <span className="font-mono text-xs text-muted w-10">#{todo.id}</span>

      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <button onClick={onEdit} className="truncate text-left font-medium text-paper hover:text-amber transition-colors">
            {todo.title}
          </button>
          {todo.is_deleted && (
            <span className="shrink-0 rounded bg-ink-raised px-1.5 py-0.5 font-mono text-[10px] text-muted">
              deleted
            </span>
          )}
        </div>
        {todo.tags.length > 0 && (
          <div className="mt-1 flex flex-wrap gap-1">
            {todo.tags.map((tag) => (
              <TagChip key={tag.id} name={tag.name} />
            ))}
          </div>
        )}
      </div>

      <PriorityBadge priority={todo.priority} />

      <StatusLed status={todo.status} />

      <div className="flex items-center gap-3 text-xs text-muted">
        <span className={cn(overdue && "text-signal-urgent font-medium")}>
          {todo.due_date ? formatRelative(todo.due_date) : "—"}
        </span>
        {!todo.is_deleted && (
          <button onClick={onDelete} aria-label={`Delete ${todo.title}`} className="hover:text-signal-urgent transition-colors">
            Delete
          </button>
        )}
      </div>
    </div>
  );
}
