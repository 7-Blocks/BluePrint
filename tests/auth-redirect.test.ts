import { describe, expect, it } from "vitest";
import { safeRedirectPath } from "../lib/auth/redirect";

describe("safeRedirectPath", () => {
  it("keeps an internal path and its query string", () => {
    expect(safeRedirectPath("/projects/abc?tab=members")).toBe("/projects/abc?tab=members");
  });

  it("uses the default for external and protocol-relative URLs", () => {
    expect(safeRedirectPath("https://attacker.example/path")).toBe("/projects");
    expect(safeRedirectPath("//attacker.example/path")).toBe("/projects");
  });

  it("rejects backslash-based URL parsing tricks", () => {
    expect(safeRedirectPath("/\\attacker.example/path")).toBe("/projects");
  });
});
