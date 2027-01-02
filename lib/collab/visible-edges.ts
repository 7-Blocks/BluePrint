// Keep unresolved edges in Yjs. Their endpoints can arrive in a later update.
export function getVisibleEdges<E extends { source: string; target: string }>(
  nodes: readonly { id: string }[],
  edges: E[],
): E[] {
  if (!edges.length) return edges;

  const ids = new Set(nodes.map((node) => node.id));
  const hasEndpoints = (edge: E) => ids.has(edge.source) && ids.has(edge.target);
  return edges.every(hasEndpoints) ? edges : edges.filter(hasEndpoints);
}
