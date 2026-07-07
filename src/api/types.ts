/**
 * Types mirroring `app/schemas.py` and `app/models.py` on the backend.
 * Keeping these hand-in-sync (rather than auto-generating from OpenAPI) is
 * a deliberate tradeoff for this learning project: it keeps the frontend
 * readable without a codegen step, at the cost of needing to update both
 * sides when a field changes.
 */

export type TodoStatus = "pending" | "in_progress" | "completed" | "cancelled";
export type TodoPriority = "low" | "medium" | "high" | "urgent";

export const TODO_STATUSES: TodoStatus[] = ["pending", "in_progress", "completed", "cancelled"];
export const TODO_PRIORITIES: TodoPriority[] = ["low", "medium", "high", "urgent"];

export interface UserProfile {
  bio: string | null;
  avatar_url: string | null;
}

export interface User {
  id: number;
  username: string;
  email: string;
  is_active: boolean;
  created_at: string;
  profile: UserProfile | null;
}

export interface UserWithApiKey extends User {
  api_key: string;
}

export interface Tag {
  id: number;
  name: string;
}

export interface OwnerBrief {
  id: number;
  username: string;
}

export interface Todo {
  id: number;
  title: string;
  description: string | null;
  status: TodoStatus;
  priority: TodoPriority;
  due_date: string | null;
  is_deleted: boolean;
  created_at: string;
  updated_at: string;
  owner: OwnerBrief;
  tags: Tag[];
}

export interface Page<T> {
  items: T[];
  total: number;
  page: number;
  page_size: number;
  pages: number;
}

export interface TodoCreateInput {
  title: string;
  description?: string | null;
  status?: TodoStatus;
  priority?: TodoPriority;
  due_date?: string | null;
  tags?: string[];
}

export type TodoUpdateInput = Partial<TodoCreateInput>;

export interface BulkDeleteResult {
  requested: number;
  deleted: number;
  not_found: number[];
}

export interface RegisterInput {
  username: string;
  email: string;
  password: string;
  profile?: { bio?: string; avatar_url?: string };
}

export interface TodoFilters {
  status?: TodoStatus | "";
  priority?: TodoPriority | "";
  tag?: string;
  search?: string;
  sort_by?: "created_at" | "updated_at" | "due_date" | "priority" | "title";
  order?: "asc" | "desc";
  include_deleted?: boolean;
}

/** Shape of every error response, matching `app/exceptions.py` + the
 * global exception handlers in `app/main.py`. */
export interface ApiErrorBody {
  error: string;
  message: string;
  correlation_id: string;
}

export interface StatusSummaryRow {
  status: TodoStatus;
  total: number;
}

export interface TopOwnerRow {
  user_id: number;
  username: string;
  todo_count: number;
}

export interface PriorityRankingRow {
  id: number;
  title: string;
  status: TodoStatus;
  priority: TodoPriority;
  priority_rank: number;
}

export interface AttentionRow {
  id: number;
  title: string;
  reason: "overdue" | "urgent";
}
