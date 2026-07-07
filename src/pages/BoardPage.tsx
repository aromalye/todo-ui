import { useState } from "react";
import { useTodos } from "../hooks/useTodos";
import { AppShell } from "../components/layout/AppShell";
import { FilterBar } from "../components/todos/FilterBar";
import { TodoList } from "../components/todos/TodoList";
import { Pagination } from "../components/todos/Pagination";
import { BulkActionsBar } from "../components/todos/BulkActionsBar";
import { TodoFormModal } from "../components/todos/TodoFormModal";
import { TagManagerModal } from "../components/tags/TagManagerModal";
import { Button } from "../components/common/Button";
import { ErrorBanner } from "../components/common/Feedback";
import { useToast } from "../components/common/Toast";
import type { Todo } from "../api/types";

export function BoardPage() {
  const {
    page,
    isLoading,
    error,
    filters,
    setFilters,
    setPageNumber,
    createTodo,
    updateTodo,
    deleteTodo,
    bulkDelete,
  } = useTodos();

  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [isManagingTags, setIsManagingTags] = useState(false);
  const { notify } = useToast();

  const toggleSelect = (id: number) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const handleDeleteOne = async (todo: Todo) => {
    try {
      await deleteTodo(todo.id);
      notify(`Deleted "${todo.title}"`);
    } catch (err) {
      notify(err instanceof Error ? err.message : "Couldn't delete that task.", "error");
    }
  };

  const handleBulkDelete = async () => {
    const ids = Array.from(selectedIds);
    try {
      await bulkDelete(ids);
      notify(`Deleted ${ids.length} task${ids.length === 1 ? "" : "s"}`);
      setSelectedIds(new Set());
    } catch (err) {
      notify(err instanceof Error ? err.message : "Bulk delete failed.", "error");
    }
  };

  return (
    <AppShell>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-xl font-semibold">Board</h1>
          <p className="text-sm text-muted mt-0.5">Everything you're tracking, in one manifest.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" onClick={() => setIsManagingTags(true)}>
            Manage tags
          </Button>
          <Button variant="primary" onClick={() => setIsCreating(true)}>
            + Log task
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <FilterBar filters={filters} onChange={setFilters} />

        <BulkActionsBar count={selectedIds.size} onDelete={handleBulkDelete} onClear={() => setSelectedIds(new Set())} />

        {error && <ErrorBanner message={error} />}

        <TodoList
          todos={page?.items ?? []}
          isLoading={isLoading}
          selectedIds={selectedIds}
          onToggleSelect={toggleSelect}
          onEdit={setEditingTodo}
          onDelete={handleDeleteOne}
          onCreateClick={() => setIsCreating(true)}
        />

        {page && <Pagination page={page.page} pages={page.pages} total={page.total} onChange={setPageNumber} />}
      </div>

      {isCreating && (
        <TodoFormModal
          onClose={() => setIsCreating(false)}
          onSubmit={async (input) => {
            await createTodo(input);
            notify(`Logged "${input.title}"`);
          }}
        />
      )}

      {editingTodo && (
        <TodoFormModal
          todo={editingTodo}
          onClose={() => setEditingTodo(null)}
          onSubmit={async (input) => {
            await updateTodo(editingTodo.id, input);
            notify(`Updated "${input.title}"`);
          }}
        />
      )}

      {isManagingTags && <TagManagerModal onClose={() => setIsManagingTags(false)} />}
    </AppShell>
  );
}
