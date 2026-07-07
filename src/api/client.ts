import type { ApiErrorBody } from "./types";

const BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

/**
 * Thrown for every non-2xx response. Carries the same fields the backend's
 * global exception handlers put in the JSON body (see `app/exceptions.py`
 * and `app/main.py`), plus the HTTP status, so callers can branch on
 * `error.status` (e.g. 409 -> "already exists") without string-matching
 * the message.
 */
export class ApiError extends Error {
  status: number;
  code: string;
  correlationId: string;

  constructor(status: number, body: ApiErrorBody) {
    super(body.message);
    this.name = "ApiError";
    this.status = status;
    this.code = body.error;
    this.correlationId = body.correlation_id;
  }
}

/** Network failure / backend unreachable -- distinct from a handled ApiError. */
export class NetworkError extends Error {
  cause?: unknown;

  constructor(cause: unknown) {
    super("Could not reach the API. Is the backend running?");
    this.name = "NetworkError";
    this.cause = cause;
  }
}

let apiKey: string | null = null;

/** Called by AuthContext whenever the current API key changes (login/logout). */
export function setApiKey(key: string | null): void {
  apiKey = key;
}

/** Last correlation ID seen from the backend -- surfaced in the status bar. */
let lastCorrelationId: string | null = null;
const correlationSubscribers = new Set<(id: string | null) => void>();

export function getLastCorrelationId(): string | null {
  return lastCorrelationId;
}

/** Subscribe to correlation ID changes; returns an unsubscribe function. */
export function onCorrelationIdChange(callback: (id: string | null) => void): () => void {
  correlationSubscribers.add(callback);
  return () => correlationSubscribers.delete(callback);
}

function setCorrelationId(id: string | null): void {
  lastCorrelationId = id;
  correlationSubscribers.forEach((cb) => cb(id));
}

export interface RequestOptions {
  method?: "GET" | "POST" | "PATCH" | "DELETE";
  body?: unknown;
  query?: Record<string, string | number | boolean | undefined | null>;
  /** Skip attaching X-API-Key, for endpoints that don't require auth. */
  skipAuth?: boolean;
}

function buildUrl(path: string, query?: RequestOptions["query"]): string {
  const url = new URL(path, BASE_URL);
  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined && value !== null && value !== "") {
        url.searchParams.set(key, String(value));
      }
    }
  }
  return url.toString();
}

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { method = "GET", body, query, skipAuth } = options;

  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (!skipAuth && apiKey) {
    headers["X-API-Key"] = apiKey;
  }

  let response: Response;
  try {
    response = await fetch(buildUrl(path, query), {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch (cause) {
    throw new NetworkError(cause);
  }

  setCorrelationId(response.headers.get("X-Request-ID"));

  if (response.status === 204) {
    return undefined as T;
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const errorBody: ApiErrorBody = data ?? {
      error: "unknown_error",
      message: `Request failed with status ${response.status}`,
      correlation_id: lastCorrelationId ?? "-",
    };
    throw new ApiError(response.status, errorBody);
  }

  return data as T;
}
