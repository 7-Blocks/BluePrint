import { beforeEach, describe, expect, it, vi } from "vitest";
import * as Y from "yjs";
import type { CanvasEdge, CanvasNode } from "@/types";

type ProviderOptions = {
  name: string;
  document: Y.Doc;
  onSynced: () => void;
};

type Instance = {
  projectId: string;
  ydoc: Y.Doc;
  idbSynced: () => void;
  providerSynced: () => void;
  resolveSession: () => Promise<void>;
  cleanup: (() => void) | void;
};

const instances: Instance[] = [];
const hookState: {
  values: unknown[];
  refs: { current: unknown }[];
  effectCleanup?: (() => void) | void;
  effectDeps?: unknown[];
  pendingEffect?: () => (() => void) | void;
  stateIdx: number;
  refIdx: number;
} = {
  values: [],
  refs: [],
  stateIdx: 0,
  refIdx: 0,
};

function resetHarness() {
  instances.length = 0;
  hookState.values = [];
  hookState.refs = [];
  hookState.effectCleanup = undefined;
  hookState.effectDeps = undefined;
  hookState.pendingEffect = undefined;
  hookState.stateIdx = 0;
  hookState.refIdx = 0;
}

vi.mock("react", () => ({
  useState<T>(initial: T) {
    const idx = hookState.stateIdx++;
    if (!(idx in hookState.values)) {
      hookState.values[idx] = initial;
    }
    const setter = (value: T | ((prev: T) => T)) => {
      hookState.values[idx] =
        typeof value === "function" ? (value as (prev: T) => T)(hookState.values[idx] as T) : value;
    };
    return [hookState.values[idx] as T, setter] as const;
  },
  useRef<T>(initial: T) {
    const idx = hookState.refIdx++;
    if (!hookState.refs[idx]) {
      hookState.refs[idx] = { current: initial };
    }
    return hookState.refs[idx] as { current: T };
  },
  useCallback<T extends (...args: never[]) => unknown>(fn: T) {
    return fn;
  },
  useMemo<T>(fn: () => T) {
    return fn();
  },
  useEffect(fn: () => (() => void) | void, deps: unknown[]) {
    const prev = hookState.effectDeps;
    const changed = !prev || deps.length !== prev.length || deps.some((d, i) => !Object.is(d, prev[i]));
    if (changed) {
      hookState.effectDeps = deps;
      hookState.pendingEffect = fn;
    }
  },
}));

const sessionQueue: Array<(value: { data: { session: { access_token: string } } }) => void> = [];
let activeIdbCallbacks: Record<string, () => void> = {};

vi.mock("y-indexeddb", () => ({
  IndexeddbPersistence: class {
    constructor() {
      activeIdbCallbacks = {};
    }
    on(event: string, cb: () => void) {
      activeIdbCallbacks[event] = cb;
    }
    destroy() {}
  },
}));

vi.mock("@hocuspocus/provider", () => ({
  HocuspocusProvider: class {
    options: ProviderOptions;
    unsyncedChanges = 0;
    awareness = { getStates: () => new Map() };
    constructor(options: ProviderOptions) {
      this.options = options;
      const latest = instances[instances.length - 1];
      if (latest) {
        latest.providerSynced = options.onSynced;
      }
    }
    on() {}
    setAwarenessField() {}
    destroy() {}
  },
}));

vi.mock("@/lib/supabase/client", () => ({
  createClient: () => ({
    auth: {
      getSession: () =>
        new Promise<{ data: { session: { access_token: string } } }>((resolve) => {
          sessionQueue.push(resolve);
        }),
      getUser: async () => ({ data: { user: null } }),
    },
  }),
}));

import { useCollaboration as runCollaboration } from "../lib/collab/use-collaboration";

function renderHook(projectId: string) {
  hookState.stateIdx = 0;
  hookState.refIdx = 0;
  const result = runCollaboration(projectId);
  if (hookState.pendingEffect) {
    const effect = hookState.pendingEffect;
    hookState.pendingEffect = undefined;
    if (hookState.effectCleanup) hookState.effectCleanup();
    const resolveAt = sessionQueue.length;
    const cleanup = effect();
    const resolveSessionFn = async () => {
      const resolver = sessionQueue[resolveAt];
      if (resolver) resolver({ data: { session: { access_token: "test-token" } } });
      await Promise.resolve();
      await Promise.resolve();
    };
    const idbCb = activeIdbCallbacks["synced"] ?? (() => {});
    const ydoc = (hookState.refs[0]?.current ?? null) as Y.Doc;
    const instance: Instance = {
      projectId,
      ydoc,
      idbSynced: idbCb,
      providerSynced: () => {},
      resolveSession: resolveSessionFn,
      cleanup,
    };
    instances.push(instance);
    hookState.effectCleanup = cleanup;
  }
  return result;
}

const sampleNodeA: CanvasNode = {
  id: "a",
  type: "page",
  position: { x: 0, y: 0 },
  data: { label: "A" },
};
const sampleNodeB: CanvasNode = {
  id: "b",
  type: "page",
  position: { x: 100, y: 0 },
  data: { label: "B" },
};
const sampleEdgeAB: CanvasEdge = { id: "ab", source: "a", target: "b" };

describe("useCollaboration graphReady lifecycle", () => {
  beforeEach(() => {
    resetHarness();
    sessionQueue.length = 0;
  });

  it("allows HTTP fallback while empty and unsynced, then blocks it once IndexedDB loads nodes", () => {
    renderHook("proj-1");
    const initial = renderHook("proj-1");
    expect(initial.graphReady).toBe(false);
    expect(initial.initFromSnapshot([sampleNodeA], [])).toBe(true);

    const inst = instances[0];
    inst.ydoc.getMap("nodes").set("a", sampleNodeA);
    inst.idbSynced();

    const afterIdb = renderHook("proj-1");
    expect(afterIdb.graphReady).toBe(true);
    expect(afterIdb.nodes.map((n) => n.id)).toEqual(["a"]);
    expect(afterIdb.initFromSnapshot([sampleNodeB], [])).toBe(false);
  });

  it("blocks stale HTTP fallback when IndexedDB only has dangling edges", async () => {
    renderHook("proj-1");
    const inst = instances[0];
    await inst.resolveSession();

    inst.ydoc.getMap("edges").set("ab", sampleEdgeAB);
    const beforeSync = renderHook("proj-1");
    expect(beforeSync.graphReady).toBe(false);
    expect(beforeSync.initFromSnapshot([sampleNodeA, sampleNodeB], [sampleEdgeAB])).toBe(false);

    inst.providerSynced();
    const afterSync = renderHook("proj-1");
    expect(afterSync.graphReady).toBe(true);
    expect(afterSync.nodes).toEqual([]);
    expect(afterSync.edges).toEqual([]);
    expect(inst.ydoc.getMap("nodes").size).toBe(0);
    expect(inst.ydoc.getMap("edges").size).toBe(1);
  });

  it("reports graphReady on an authoritative empty canvas after remote deletion with dangling edge, then restores edge when nodes return", async () => {
    renderHook("proj-1");
    const inst = instances[0];
    await inst.resolveSession();

    inst.ydoc.getMap("nodes").set("a", sampleNodeA);
    inst.ydoc.getMap("nodes").set("b", sampleNodeB);
    inst.providerSynced();

    const ready = renderHook("proj-1");
    expect(ready.graphReady).toBe(true);
    expect(ready.nodes.map((n) => n.id).sort()).toEqual(["a", "b"]);

    // Concurrent delete of all nodes while a dangling edge survives.
    inst.ydoc.getMap("nodes").delete("a");
    inst.ydoc.getMap("nodes").delete("b");
    inst.ydoc.getMap("edges").set("ab", sampleEdgeAB);

    const cleared = renderHook("proj-1");
    expect(cleared.graphReady).toBe(true);
    expect(cleared.nodes).toEqual([]);
    expect(cleared.edges).toEqual([]);

    // Restoring both endpoints brings the retained edge back into view.
    inst.ydoc.getMap("nodes").set("a", sampleNodeA);
    inst.ydoc.getMap("nodes").set("b", sampleNodeB);

    const restored = renderHook("proj-1");
    expect(restored.graphReady).toBe(true);
    expect(restored.edges.map((e) => e.id)).toEqual(["ab"]);
  });

  it("waits for a fresh document when returning before the next project syncs", async () => {
    renderHook("proj-1");
    await instances[0].resolveSession();
    instances[0].providerSynced();
    expect(renderHook("proj-1").graphReady).toBe(true);

    renderHook("proj-2");
    await instances[1].resolveSession();
    instances[1].ydoc.getMap("nodes").set("b", sampleNodeB);
    expect(renderHook("proj-1").graphReady).toBe(false);

    await instances[2].resolveSession();
    instances[2].providerSynced();
    const returned = renderHook("proj-1");
    expect(returned.graphReady).toBe(true);
    expect(returned.nodes).toEqual([]);
  });

  it("resets graphReady on project switch and ignores late callbacks from the previous project", async () => {
    renderHook("proj-1");
    const first = instances[0];
    await first.resolveSession();
    first.ydoc.getMap("nodes").set("a", sampleNodeA);
    first.providerSynced();

    const firstReady = renderHook("proj-1");
    expect(firstReady.graphReady).toBe(true);
    expect(firstReady.nodes.map((n) => n.id)).toEqual(["a"]);

    // Switch to proj-2 before proj-2 syncs.
    const switched = renderHook("proj-2");
    expect(switched.graphReady).toBe(false);

    const second = instances[1];
    // Late IndexedDB / sync callback from proj-1 must not mark proj-2 ready or overwrite nodes.
    first.ydoc.getMap("nodes").set("stale", sampleNodeB);
    first.idbSynced();
    first.providerSynced();

    const stillWaiting = renderHook("proj-2");
    expect(stillWaiting.graphReady).toBe(false);

    await second.resolveSession();
    second.providerSynced();

    const secondReady = renderHook("proj-2");
    expect(secondReady.graphReady).toBe(true);
    expect(secondReady.nodes).toEqual([]);
    expect(secondReady.edges).toEqual([]);

    // Late callback from proj-1 after proj-2 synced must not flip graphReady back to false.
    first.idbSynced();
    const stillReady = renderHook("proj-2");
    expect(stillReady.graphReady).toBe(true);
    expect(stillReady.nodes).toEqual([]);
  });
});
