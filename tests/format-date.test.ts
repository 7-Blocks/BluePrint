import { afterEach, describe, expect, it, vi } from "vitest";
import { formatDate } from "../lib/utils";

describe("formatDate", () => {
  afterEach(() => vi.useRealTimers());

  it("counts local date changes even when less than a day has elapsed", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 0, 1, 0, 10));

    expect(formatDate(new Date(2025, 11, 31, 23, 55).toISOString())).toBe("Yesterday");
    expect(formatDate(new Date(2025, 11, 30, 23, 55).toISOString())).toBe("2 days ago");
    expect(formatDate(new Date(2026, 0, 1, 0, 11).toISOString())).toBe("Today");
  });

  it("uses absolute dates outside the last seven calendar days", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 2, 9, 0, 10));

    expect(formatDate("2026-03-08T00:10:00")).toBe("Yesterday");
    expect(formatDate("2026-03-03T23:55:00")).toBe("6 days ago");
    expect(formatDate("2026-03-02T23:55:00")).toBe("Mar 2, 2026");
    expect(formatDate("2026-03-10T00:10:00")).toBe("Mar 10, 2026");
  });
});
