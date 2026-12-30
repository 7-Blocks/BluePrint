import fs from "node:fs";
import path from "node:path";
import ts from "typescript";
import { describe, expect, it } from "vitest";

const editorPath = path.resolve(process.cwd(), "app/projects/[projectId]/editor/page.tsx");

function compilePointerHandlers() {
  const source = fs.readFileSync(editorPath, "utf8");
  const sf = ts.createSourceFile("page.tsx", source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  let moveExpr: string | null = null;
  let leaveExpr: string | null = null;

  function visit(node: ts.Node) {
    if (
      ts.isJsxAttribute(node) &&
      ts.isIdentifier(node.name) &&
      node.initializer &&
      ts.isJsxExpression(node.initializer) &&
      node.initializer.expression
    ) {
      if (node.name.text === "onPointerMove") moveExpr = node.initializer.expression.getText(sf);
      if (node.name.text === "onPointerLeave") leaveExpr = node.initializer.expression.getText(sf);
    }
    ts.forEachChild(node, visit);
  }
  visit(sf);

  if (!moveExpr || !leaveExpr) {
    throw new Error("Could not locate pointer handlers in editor page");
  }

  const transpile = (expr: string) =>
    ts.transpileModule(`module.exports = (${expr});`, {
      compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS },
    }).outputText;

  return {
    moveCode: transpile(moveExpr),
    leaveCode: transpile(leaveExpr),
  };
}

function createHarness() {
  const { moveCode, leaveCode } = compilePointerHandlers();
  let nextId = 1;
  const queued = new Map<number, () => void>();
  const cancelled: number[] = [];
  const sent: Array<{ x: number; y: number } | null> = [];
  const cursorFrame: { current: number | null } = { current: null };
  const pendingCursor: { current: { x: number; y: number } | null } = { current: null };
  const collab = { setCursor: (value: { x: number; y: number } | null) => sent.push(value) };
  const screenToFlowPosition = (p: { x: number; y: number }) => ({ x: p.x, y: p.y });
  const requestAnimationFrame = (cb: () => void) => {
    const id = nextId++;
    queued.set(id, cb);
    return id;
  };
  const cancelAnimationFrame = (id: number) => {
    cancelled.push(id);
    queued.delete(id);
  };

  const instantiate = <T>(code: string): T => {
    const mod = { exports: null as unknown as T };
    new Function(
      "module",
      "cursorFrame",
      "pendingCursor",
      "collab",
      "screenToFlowPosition",
      "requestAnimationFrame",
      "cancelAnimationFrame",
      code,
    )(mod, cursorFrame, pendingCursor, collab, screenToFlowPosition, requestAnimationFrame, cancelAnimationFrame);
    return mod.exports;
  };

  return {
    onPointerMove: instantiate<(event: { clientX: number; clientY: number }) => void>(moveCode),
    onPointerLeave: instantiate<() => void>(leaveCode),
    cursorFrame,
    pendingCursor,
    sent,
    queued,
    cancelled,
    flush() {
      const pending = Array.from(queued.entries());
      queued.clear();
      for (const [, cb] of pending) cb();
    },
  };
}

describe("editor canvas collaborator cursor handlers", () => {
  it("cancels a queued animation frame and clears pending cursor on pointer leave", () => {
    const h = createHarness();
    h.onPointerMove({ clientX: 120, clientY: 240 });
    expect(h.queued.size).toBe(1);

    h.onPointerLeave();
    expect(h.cancelled).toEqual([1]);
    expect(h.cursorFrame.current).toBeNull();
    expect(h.pendingCursor.current).toBeNull();

    h.flush();
    expect(h.sent).toEqual([null]);
  });

  it("does not re-post stale coordinates even if a frame callback runs after leave", () => {
    const h = createHarness();
    h.onPointerMove({ clientX: 120, clientY: 240 });
    const captured = Array.from(h.queued.values())[0];

    h.onPointerLeave();
    captured();
    expect(h.sent).toEqual([null, null]);
  });

  it("posts the latest coordinates when the frame runs before leave, and resumes after re-entry", () => {
    const h = createHarness();
    h.onPointerMove({ clientX: 10, clientY: 20 });
    h.onPointerMove({ clientX: 30, clientY: 40 });
    expect(h.queued.size).toBe(1);

    h.flush();
    h.onPointerLeave();
    expect(h.sent).toEqual([{ x: 30, y: 40 }, null]);

    // Re-enter and move again after leave cancelled a pending frame.
    h.onPointerMove({ clientX: 50, clientY: 60 });
    h.onPointerLeave();
    h.onPointerMove({ clientX: 70, clientY: 80 });
    h.flush();
    expect(h.sent).toEqual([{ x: 30, y: 40 }, null, null, { x: 70, y: 80 }]);
  });
});
