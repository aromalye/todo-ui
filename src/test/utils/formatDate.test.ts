import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { isOverdue, isoToLocalInput, localInputToIso } from "../../utils/formatDate";

describe("isOverdue", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-06-01T12:00:00Z"));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("is true for a past due date on an active todo", () => {
    expect(isOverdue("2026-05-01T00:00:00Z", "pending")).toBe(true);
  });

  it("is false for a future due date", () => {
    expect(isOverdue("2026-07-01T00:00:00Z", "pending")).toBe(false);
  });

  it("is false when there is no due date", () => {
    expect(isOverdue(null, "pending")).toBe(false);
  });

  it("is false for completed todos even if the due date has passed", () => {
    expect(isOverdue("2026-05-01T00:00:00Z", "completed")).toBe(false);
  });

  it("is false for cancelled todos even if the due date has passed", () => {
    expect(isOverdue("2026-05-01T00:00:00Z", "cancelled")).toBe(false);
  });
});

describe("localInputToIso / isoToLocalInput", () => {
  it("round-trips a datetime-local value", () => {
    const local = "2026-08-15T09:30";
    const iso = localInputToIso(local);
    expect(iso).not.toBeNull();
    expect(isoToLocalInput(iso)).toBe(local);
  });

  it("returns null for an empty input", () => {
    expect(localInputToIso("")).toBeNull();
  });

  it("returns an empty string for a null ISO value", () => {
    expect(isoToLocalInput(null)).toBe("");
  });
});
