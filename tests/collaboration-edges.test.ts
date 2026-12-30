import { describe, expect, it } from "vitest";
import * as Y from "yjs";
import { getVisibleEdges } from "../lib/collab/visible-edges";

const link = { id: "ab", source: "a", target: "b" };
const keep = { id: "ac", source: "a", target: "c" };

function replica(update: Uint8Array) {
  const doc = new Y.Doc();
  Y.applyUpdate(doc, update);
  return doc;
}

describe("getVisibleEdges", () => {
  it("requires both endpoints and preserves valid edges in order", () => {
    const nodes = [{ id: "a" }, { id: "c" }];
    const loop = { id: "aa", source: "a", target: "a" };
    const valid = [loop, keep];
    expect(getVisibleEdges(nodes, valid)).toBe(valid);
    expect(getVisibleEdges([], valid)).toEqual([]);
    expect(getVisibleEdges(nodes, [loop, link, { source: "b", target: "a", id: "ba" }, keep])).toEqual(valid);
  });

  it.each(["delete first", "connect first"])("handles concurrent edits (%s)", (order) => {
    const base = new Y.Doc();
    for (const id of ["a", "b", "c"]) base.getMap("nodes").set(id, { id });
    base.getMap("edges").set(keep.id, keep);

    const seed = Y.encodeStateAsUpdate(base);
    const vector = Y.encodeStateVector(base);
    const deleting = replica(seed);
    const connecting = replica(seed);
    deleting.getMap("nodes").delete("b");
    connecting.getMap("edges").set(link.id, link);

    const remove = Y.encodeStateAsUpdate(deleting, vector);
    const add = Y.encodeStateAsUpdate(connecting, vector);
    const nodes = base.getMap<{ id: string }>("nodes");
    const edges = base.getMap<typeof link>("edges");
    const visible = () => getVisibleEdges(Array.from(nodes.values()), Array.from(edges.values()));

    Y.applyUpdate(base, order === "delete first" ? remove : add);
    expect(visible()).toEqual(order === "delete first" ? [keep] : [keep, link]);
    Y.applyUpdate(base, order === "delete first" ? add : remove);
    expect(visible()).toEqual([keep]);
    expect(edges.get(link.id)).toEqual(link);

    nodes.set("b", { id: "b" });
    expect(visible()).toEqual([keep, link]);
  });

  it("hides an unresolved edge when all nodes are deleted concurrently", () => {
    const base = new Y.Doc();
    for (const id of ["a", "b"]) base.getMap("nodes").set(id, { id });

    const seed = Y.encodeStateAsUpdate(base);
    const vector = Y.encodeStateVector(base);
    const deleting = replica(seed);
    const connecting = replica(seed);
    deleting.getMap("nodes").delete("a");
    deleting.getMap("nodes").delete("b");
    connecting.getMap("edges").set(link.id, link);

    Y.applyUpdate(base, Y.encodeStateAsUpdate(deleting, vector));
    Y.applyUpdate(base, Y.encodeStateAsUpdate(connecting, vector));

    const nodes = Array.from(base.getMap<{ id: string }>("nodes").values());
    const edges = Array.from(base.getMap<typeof link>("edges").values());
    expect(nodes).toEqual([]);
    expect(edges).toEqual([link]);
    expect(getVisibleEdges(nodes, edges)).toEqual([]);
  });
});
