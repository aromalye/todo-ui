import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { apiRequest, ApiError, NetworkError, setApiKey } from "../../api/client";

function mockFetchOnce(response: Partial<Response> & { jsonBody?: unknown }) {
  const { jsonBody, ...rest } = response;
  globalThis.fetch = vi.fn().mockResolvedValue({
    ok: true,
    status: 200,
    headers: new Headers(),
    json: async () => jsonBody,
    ...rest,
  } as Response);
}

describe("apiRequest", () => {
  beforeEach(() => {
    setApiKey(null);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("attaches the X-API-Key header when one is set", async () => {
    setApiKey("secret-key");
    mockFetchOnce({ jsonBody: { ok: true } });

    await apiRequest("/todos");

    const [, init] = (globalThis.fetch as ReturnType<typeof vi.fn>).mock.calls[0];
    expect((init.headers as Record<string, string>)["X-API-Key"]).toBe("secret-key");
  });

  it("omits the auth header for skipAuth requests", async () => {
    setApiKey("secret-key");
    mockFetchOnce({ jsonBody: { ok: true } });

    await apiRequest("/users", { skipAuth: true });

    const [, init] = (globalThis.fetch as ReturnType<typeof vi.fn>).mock.calls[0];
    expect((init.headers as Record<string, string>)["X-API-Key"]).toBeUndefined();
  });

  it("serializes query params, skipping empty values", async () => {
    mockFetchOnce({ jsonBody: { items: [] } });

    await apiRequest("/todos", { query: { status: "pending", tag: "", page: 2 } });

    const [url] = (globalThis.fetch as ReturnType<typeof vi.fn>).mock.calls[0];
    const parsed = new URL(url as string);
    expect(parsed.searchParams.get("status")).toBe("pending");
    expect(parsed.searchParams.get("tag")).toBeNull();
    expect(parsed.searchParams.get("page")).toBe("2");
  });

  it("throws ApiError with the backend's error envelope on a non-2xx response", async () => {
    mockFetchOnce({
      ok: false,
      status: 404,
      jsonBody: { error: "not_found", message: "todo 5 not found", correlation_id: "abc-123" },
    });

    await expect(apiRequest("/todos/5")).rejects.toMatchObject({
      status: 404,
      code: "not_found",
      correlationId: "abc-123",
    });
  });

  it("throws NetworkError when fetch itself rejects", async () => {
    globalThis.fetch = vi.fn().mockRejectedValue(new TypeError("Failed to fetch"));

    await expect(apiRequest("/todos")).rejects.toBeInstanceOf(NetworkError);
  });

  it("returns undefined for 204 No Content responses", async () => {
    mockFetchOnce({ status: 204 });

    const result = await apiRequest("/todos/5");
    expect(result).toBeUndefined();
  });
});

describe("ApiError", () => {
  it("exposes status, code, correlationId and message", () => {
    const error = new ApiError(409, { error: "conflict", message: "already exists", correlation_id: "xyz" });
    expect(error.status).toBe(409);
    expect(error.code).toBe("conflict");
    expect(error.correlationId).toBe("xyz");
    expect(error.message).toBe("already exists");
  });
});
