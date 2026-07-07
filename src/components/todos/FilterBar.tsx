import { useEffect, useState } from "react";
import type { TodoFilters } from "../../api/types";
import { TODO_PRIORITIES, TODO_STATUSES } from "../../api/types";
import { Input } from "../common/Input";
import { Select } from "../common/Select";
import { useDebounce } from "../../hooks/useDebounce";

interface FilterBarProps {
  filters: TodoFilters;
  onChange: (filters: Partial<TodoFilters>) => void;
}

export function FilterBar({ filters, onChange }: FilterBarProps) {
  const [searchInput, setSearchInput] = useState(filters.search ?? "");
  const debouncedSearch = useDebounce(searchInput, 350);

  useEffect(() => {
    if (debouncedSearch !== filters.search) {
      onChange({ search: debouncedSearch });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch]);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Input
        value={searchInput}
        onChange={(e) => setSearchInput(e.target.value)}
        placeholder="Search title or description…"
        aria-label="Search tasks"
        className="max-w-xs"
      />

      <Select
        value={filters.status ?? ""}
        onChange={(e) => onChange({ status: e.target.value as TodoFilters["status"] })}
        aria-label="Filter by status"
      >
        <option value="">All statuses</option>
        {TODO_STATUSES.map((s) => (
          <option key={s} value={s}>
            {s.replace("_", " ")}
          </option>
        ))}
      </Select>

      <Select
        value={filters.priority ?? ""}
        onChange={(e) => onChange({ priority: e.target.value as TodoFilters["priority"] })}
        aria-label="Filter by priority"
      >
        <option value="">All priorities</option>
        {TODO_PRIORITIES.map((p) => (
          <option key={p} value={p}>
            {p}
          </option>
        ))}
      </Select>

      <Input
        value={filters.tag ?? ""}
        onChange={(e) => onChange({ tag: e.target.value })}
        placeholder="Tag"
        aria-label="Filter by tag"
        className="max-w-[120px]"
      />

      <Select
        value={filters.sort_by}
        onChange={(e) => onChange({ sort_by: e.target.value as TodoFilters["sort_by"] })}
        aria-label="Sort field"
      >
        <option value="created_at">Sort: created</option>
        <option value="updated_at">Sort: updated</option>
        <option value="due_date">Sort: due date</option>
        <option value="priority">Sort: priority</option>
        <option value="title">Sort: title</option>
      </Select>

      <button
        onClick={() => onChange({ order: filters.order === "asc" ? "desc" : "asc" })}
        aria-label="Toggle sort order"
        className="rounded-md border border-ink-border px-2.5 py-2 text-xs text-muted hover:text-paper hover:border-muted transition-colors"
        title={filters.order === "asc" ? "Ascending" : "Descending"}
      >
        {filters.order === "asc" ? "↑" : "↓"}
      </button>

      <label className="flex items-center gap-1.5 text-xs text-muted ml-1">
        <input
          type="checkbox"
          checked={filters.include_deleted ?? false}
          onChange={(e) => onChange({ include_deleted: e.target.checked })}
          className="accent-amber"
        />
        Show deleted
      </label>
    </div>
  );
}
