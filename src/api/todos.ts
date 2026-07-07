import { apiRequest } from "./client";
import type {
  BulkDeleteResult,
  Page,
  Todo,
  TodoCreateInput,
  TodoFilters,
  TodoUpdateInput,
} from "./types";

export interface ListTodosParams extends TodoFilters {
  page?: number;
  page_size?: number;
}

export const todosApi = {
  list(params: ListTodosParams): Promise<Page<Todo>> {
    return apiRequest<Page<Todo>>("/todos", { query: { ...params } });
  },

  get(id: number): Promise<Todo> {
    return apiRequest<Todo>(`/todos/${id}`);
  },

  create(input: TodoCreateInput): Promise<Todo> {
    return apiRequest<Todo>("/todos", { method: "POST", body: input });
  },

  update(id: number, input: TodoUpdateInput): Promise<Todo> {
    return apiRequest<Todo>(`/todos/${id}`, { method: "PATCH", body: input });
  },

  /** Soft delete by default; pass hard=true to permanently remove. */
  remove(id: number, hard = false): Promise<void> {
    return apiRequest<void>(`/todos/${id}`, { method: "DELETE", query: { hard } });
  },

  bulkDelete(ids: number[]): Promise<BulkDeleteResult> {
    return apiRequest<BulkDeleteResult>("/todos/bulk-delete", { method: "POST", body: { ids } });
  },
};
