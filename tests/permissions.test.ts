import { describe, expect, it } from "vitest";
import { canEdit, canManageMembers } from "../lib/api/permissions";

describe("project role permissions", () => {
  it.each(["owner", "admin", "developer", "designer"])("allows %s to edit the graph", (role) => {
    expect(canEdit(role)).toBe(true);
  });

  it.each(["client", "viewer", "unknown"])("keeps %s read only", (role) => {
    expect(canEdit(role)).toBe(false);
  });

  it("restricts member management to project admins and owners", () => {
    expect(canManageMembers("admin")).toBe(true);
    expect(canManageMembers("owner")).toBe(true);
    expect(canManageMembers("developer")).toBe(false);
    expect(canManageMembers("client")).toBe(false);
    expect(canManageMembers("viewer")).toBe(false);
  });
});
