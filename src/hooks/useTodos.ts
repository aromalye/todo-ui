import { useCallback, useEffect, useState } from "react";
import { todosApi } from "../api/todos";
import { ApiError } from "../api/client";
import type { Page, Todo, TodoCreateInput, TodoFilters, TodoUpdateInput } from "../api/types";

const DEFAULT_FILTERS: TodoFilters = {
  status: "",
  priority: "",
  tag: "",
  search: "",
  sort_by: "created_at",
  order: "desc",
  include_deleted: false,
};

interface UseTodosResult {
  page: Page<Todo> | null;
  isLoading: boolean;
  error: string | null;
  filters: TodoFilters;
  setFilters: (filters: Partial<TodoFilters>) => void;
  pageNumber: number;
  setPageNumber: (page: number) => void;
  refetch: () => void;
  createTodo: (input: TodoCreateInput) => Promise<Todo>;
  updateTodo: (id: number, input: TodoUpdateInput) => Promise<Todo>;
  deleteTodo: (id: number, hard?: boolean) => Promise<void>;
  bulkDelete: (ids: number[]) => Promise<void>;
}

const PAGE_SIZE = 15;

/**
 * Owns everything the Board page needs to render and mutate the todo list:
 * current filters, current page, loading/error state, and the mutation
 * functions -- each of which refetches on success so the list always
 * reflects the server's truth rather than an optimistic local guess.
 */
export function useTodos(): UseTodosResult {
  const [filtersState, setFiltersState] = useState<TodoFilters>(DEFAULT_FILTERS);
  const [pageNumber, setPageNumber] = useState(1);
  const [page, setPage] = useState<Page<Todo> | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refetchToken, setRefetchToken] = useState(0);

  const setFilters = useCallback((partial: Partial<TodoFilters>) => {
    setFiltersState((prev) => ({ ...prev, ...partial }));
    setPageNumber(1); // changing a filter always resets to page 1
  }, []);

  const refetch = useCallback(() => setRefetchToken((t) => t + 1), []);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    setError(null);

    todosApi
      .list({ ...filtersState, page: pageNumber, page_size: PAGE_SIZE })
      .then((result) => {
        if (!cancelled) setPage(result);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err instanceof ApiError ? err.message : "Couldn't load todos.");
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [filtersState, pageNumber, refetchToken]);

  const createTodo = useCallback(
    async (input: TodoCreateInput) => {
      const created = await todosApi.create(input);
      refetch();
      return created;
    },
    [refetch]
  );

  const updateTodo = useCallback(
    async (id: number, input: TodoUpdateInput) => {
      const updated = await todosApi.update(id, input);
      refetch();
      return updated;
    },
    [refetch]
  );

  const deleteTodo = useCallback(
    async (id: number, hard = false) => {
      await todosApi.remove(id, hard);
      refetch();
    },
    [refetch]
  );

  const bulkDelete = useCallback(
    async (ids: number[]) => {
      await todosApi.bulkDelete(ids);
      refetch();
    },
    [refetch]
  );

  return {
    page,
    isLoading,
    error,
    filters: filtersState,
    setFilters,
    pageNumber,
    setPageNumber,
    refetch,
    createTodo,
    updateTodo,
    deleteTodo,
    bulkDelete,
  };
}
