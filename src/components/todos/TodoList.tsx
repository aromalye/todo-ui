import type { Todo } from "../../api/types";
import { EmptyState, Spinner } from "../common/Feedback";
import { TodoRow } from "./TodoRow";

interface TodoListProps {
  todos: Todo[];
  isLoading: boolean;
  selectedIds: Set<number>;
  onToggleSelect: (id: number) => void;
  onEdit: (todo: Todo) => void;
  onDelete: (todo: Todo) => void;
  onCreateClick: () => void;
}

export function TodoList({ todos, isLoading, selectedIds, onToggleSelect, onEdit, onDelete, onCreateClick }: TodoListProps) {
  if (isLoading) return <Spinner label="Loading manifest…" />;

  if (todos.length === 0) {
    return (
      <EmptyState
        title="No tasks match this view"
        description="Adjust your filters, or log a new task to get the board moving."
        action={
          <button onClick={onCreateClick} className="text-sm text-amber hover:underline">
            + Log a task
          </button>
        }
      />
    );
  }

  return (
    <div className="console-panel overflow-hidden">
      <div className="grid grid-cols-[auto_auto_1fr_auto_auto_auto] gap-4 border-b border-ink-border bg-ink-raised/40 px-4 py-2 font-mono text-[11px] uppercase tracking-wide text-muted">
        <span />
        <span>ID</span>
        <span>Task</span>
        <span>Priority</span>
        <span>Status</span>
        <span>Due</span>
      </div>
      {todos.map((todo) => (
        <TodoRow
          key={todo.id}
          todo={todo}
          isSelected={selectedIds.has(todo.id)}
          onToggleSelect={() => onToggleSelect(todo.id)}
          onEdit={() => onEdit(todo)}
          onDelete={() => onDelete(todo)}
        />
      ))}
    </div>
  );
}
