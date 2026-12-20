import { afterEach, describe, expect, it, vi } from "vitest";
import { EDUFLOW_PROJECT } from "../lib/mock-data/projects";
import { getProjectByShareId } from "../lib/storage";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("public EduFlow sample project lookup", () => {
  it("resolves the EduFlow sample project by its public shareId", () => {
    const project = getProjectByShareId(EDUFLOW_PROJECT.shareId!);
    expect(project?.id).toBe("proj-eduflow");
    expect(project?.name).toBe("EduFlow");
    expect(project?.nodes.length).toBeGreaterThan(0);
  });

  it("falls back to sample projects when localStorage lacks EduFlow", () => {
    vi.stubGlobal("window", {});
    vi.stubGlobal("localStorage", {
      getItem: () => JSON.stringify([{ id: "proj-custom", shareId: "share-custom" }]),
      setItem: () => {},
      removeItem: () => {},
    });

    const project = getProjectByShareId("share-eduflow-demo");
    expect(project?.id).toBe("proj-eduflow");
  });

  it("returns undefined for an unknown shareId", () => {
    expect(getProjectByShareId("share-does-not-exist")).toBeUndefined();
  });
});
