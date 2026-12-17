import * as Y from "yjs";

const JSON_PREFIX = "\u0000json:";

export function encodeField(value) {
  if (value == null) return "";
  if (typeof value === "object") return JSON_PREFIX + JSON.stringify(value);
  return value;
}

export function decodeField(value) {
  if (typeof value === "string" && value.startsWith(JSON_PREFIX)) {
    try {
      return JSON.parse(value.slice(JSON_PREFIX.length));
    } catch {
      return value;
    }
  }
  return value;
}

function readDataMap(data) {
  const result = {};
  if (data instanceof Y.Map) {
    data.forEach((value, key) => {
      result[key] = decodeField(value);
    });
    return result;
  }
  if (data && typeof data === "object") return { ...data };
  return result;
}

export function readNode(id, value) {
  if (value instanceof Y.Map) {
    return {
      id,
      type: value.get("type") || "page",
      position: { x: Number(value.get("x") ?? 0), y: Number(value.get("y") ?? 0) },
      data: readDataMap(value.get("data")),
    };
  }
  return {
    id: value?.id || id,
    type: value?.type || "page",
    position: value?.position || { x: 0, y: 0 },
    data: value?.data || {},
  };
}

export function readEdge(id, value) {
  if (value instanceof Y.Map) {
    const label = value.get("label");
    return {
      id,
      source: value.get("source"),
      target: value.get("target"),
      label: typeof label === "string" && label.length > 0 ? label : undefined,
    };
  }
  return {
    id: value?.id || id,
    source: value?.source,
    target: value?.target,
    label: value?.label,
  };
}

export function readGraph(doc) {
  const nodes = [];
  const edges = [];
  doc.getMap("nodes").forEach((value, id) => nodes.push(readNode(id, value)));
  doc.getMap("edges").forEach((value, id) => edges.push(readEdge(id, value)));
  return { nodes, edges };
}

function writeData(map, data) {
  let dataMap = map.get("data");
  if (!(dataMap instanceof Y.Map)) {
    dataMap = new Y.Map();
    map.set("data", dataMap);
  }
  const next = data || {};
  const keys = new Set(Object.keys(next));
  const stale = [];
  dataMap.forEach((_, key) => {
    if (!keys.has(key)) stale.push(key);
  });
  stale.forEach((key) => dataMap.delete(key));
  for (const [key, value] of Object.entries(next)) {
    const encoded = encodeField(value);
    if (dataMap.get(key) !== encoded) dataMap.set(key, encoded);
  }
}

export function upsertNode(doc, node) {
  const nodes = doc.getMap("nodes");
  doc.transact(() => {
    let map = nodes.get(node.id);
    if (!(map instanceof Y.Map)) {
      map = new Y.Map();
      nodes.set(node.id, map);
    }
    map.set("type", node.type || "page");
    map.set("x", node.position?.x ?? 0);
    map.set("y", node.position?.y ?? 0);
    writeData(map, node.data);
  });
}

export function patchNodeData(doc, id, partial) {
  const map = doc.getMap("nodes").get(id);
  if (!(map instanceof Y.Map)) return false;
  doc.transact(() => {
    let dataMap = map.get("data");
    if (!(dataMap instanceof Y.Map)) {
      dataMap = new Y.Map();
      map.set("data", dataMap);
    }
    for (const [key, value] of Object.entries(partial)) {
      dataMap.set(key, encodeField(value));
    }
  });
  return true;
}

export function moveNode(doc, id, position) {
  const map = doc.getMap("nodes").get(id);
  if (!(map instanceof Y.Map)) return false;
  doc.transact(() => {
    map.set("x", position.x);
    map.set("y", position.y);
  });
  return true;
}

export function deleteNode(doc, id) {
  doc.transact(() => {
    doc.getMap("nodes").delete(id);
    const edges = doc.getMap("edges");
    const remove = [];
    edges.forEach((edge, key) => {
      const parsed = readEdge(key, edge);
      if (parsed.source === id || parsed.target === id) remove.push(key);
    });
    remove.forEach((key) => edges.delete(key));
  });
}

export function upsertEdge(doc, edge) {
  const edges = doc.getMap("edges");
  doc.transact(() => {
    let map = edges.get(edge.id);
    if (!(map instanceof Y.Map)) {
      map = new Y.Map();
      edges.set(edge.id, map);
    }
    map.set("source", edge.source);
    map.set("target", edge.target);
    if (edge.label) map.set("label", String(edge.label));
    else map.delete("label");
  });
}

export function deleteEdge(doc, id) {
  doc.transact(() => {
    doc.getMap("edges").delete(id);
  });
}

export function replaceGraph(doc, nodes, edges) {
  doc.transact(() => {
    const nodesMap = doc.getMap("nodes");
    const edgesMap = doc.getMap("edges");
    const nodeIds = new Set(nodes.map((node) => node.id));
    const edgeIds = new Set(edges.map((edge) => edge.id));
    Array.from(nodesMap.keys()).forEach((id) => {
      if (!nodeIds.has(id)) nodesMap.delete(id);
    });
    Array.from(edgesMap.keys()).forEach((id) => {
      if (!edgeIds.has(id)) edgesMap.delete(id);
    });
    nodes.forEach((node) => upsertNode(doc, node));
    edges.forEach((edge) => upsertEdge(doc, edge));
  });
}

export function seedIfEmpty(doc, nodes, edges) {
  if (doc.getMap("nodes").size > 0 || doc.getMap("edges").size > 0) return false;
  if (!nodes?.length && !edges?.length) return false;
  replaceGraph(doc, nodes || [], edges || []);
  return true;
}

function sameData(a, b) {
  return JSON.stringify(a || {}) === JSON.stringify(b || {});
}

export function enforceDesigner(doc, previous) {
  const prevNodes = new Map((previous?.nodes || []).map((node) => [node.id, node]));
  const prevEdges = new Map((previous?.edges || []).map((edge) => [edge.id, edge]));
  let changed = false;

  doc.transact(() => {
    const current = readGraph(doc);
    for (const node of current.nodes) {
      if (node.type === "page") continue;
      const prev = prevNodes.get(node.id);
      if (!prev) {
        doc.getMap("nodes").delete(node.id);
        changed = true;
      } else if (!sameData(prev.data, node.data) || prev.type !== node.type || prev.position.x !== node.position.x || prev.position.y !== node.position.y) {
        upsertNode(doc, prev);
        changed = true;
      }
    }

    for (const prev of prevNodes.values()) {
      if (prev.type === "page") continue;
      if (!doc.getMap("nodes").has(prev.id)) {
        upsertNode(doc, prev);
        changed = true;
      }
    }

    const pageIds = new Set();
    doc.getMap("nodes").forEach((value, id) => {
      const node = readNode(id, value);
      if (node.type === "page") pageIds.add(id);
    });

    const edgesNow = [];
    doc.getMap("edges").forEach((value, id) => edgesNow.push(readEdge(id, value)));
    for (const edge of edgesNow) {
      if (pageIds.has(edge.source) && pageIds.has(edge.target)) continue;
      const prev = prevEdges.get(edge.id);
      if (prev) upsertEdge(doc, prev);
      else doc.getMap("edges").delete(edge.id);
      changed = true;
    }

    for (const prev of prevEdges.values()) {
      const source = prevNodes.get(prev.source);
      const target = prevNodes.get(prev.target);
      const pageEdge = source?.type === "page" && target?.type === "page";
      if (pageEdge) continue;
      if (!doc.getMap("edges").has(prev.id)) {
        upsertEdge(doc, prev);
        changed = true;
      }
    }
  });

  return changed;
}

export function graphChangedMeaningfully(previous, next) {
  const prevNodes = new Map((previous?.nodes || []).map((node) => [node.id, node]));
  const nextNodes = new Map((next?.nodes || []).map((node) => [node.id, node]));
  for (const [id, node] of nextNodes) {
    const prev = prevNodes.get(id);
    if (!prev) return true;
    if (prev.type !== node.type || !sameData(prev.data, node.data)) return true;
  }
  for (const id of prevNodes.keys()) {
    if (!nextNodes.has(id)) return true;
  }
  const edgeKey = (edge) => `${edge.id}|${edge.source}|${edge.target}|${edge.label || ""}`;
  const prevEdges = new Set((previous?.edges || []).map(edgeKey));
  const nextEdges = new Set((next?.edges || []).map(edgeKey));
  if (prevEdges.size !== nextEdges.size) return true;
  for (const key of nextEdges) {
    if (!prevEdges.has(key)) return true;
  }
  return false;
}

export function describeGraphChanges(previous, next, actorName) {
  const prevNodes = new Map((previous?.nodes || []).map((node) => [node.id, node]));
  const nextNodes = new Map((next?.nodes || []).map((node) => [node.id, node]));
  const logs = [];
  const labelOf = (node) => String(node?.data?.label || node?.id || "block");

  for (const [id, node] of nextNodes) {
    const prev = prevNodes.get(id);
    if (!prev) {
      logs.push({ action: "created_node", entityType: "node", entityId: id, metadata: { label: labelOf(node), nodeType: node.type, summary: `${actorName} created ${labelOf(node)}` } });
    } else if (prev.type !== node.type || !sameData(prev.data, node.data)) {
      logs.push({ action: "updated_node", entityType: "node", entityId: id, metadata: { label: labelOf(node), nodeType: node.type, summary: `${actorName} updated ${labelOf(node)}` } });
    }
  }
  for (const [id, node] of prevNodes) {
    if (!nextNodes.has(id)) {
      logs.push({ action: "deleted_node", entityType: "node", entityId: id, metadata: { label: labelOf(node), summary: `${actorName} deleted ${labelOf(node)}` } });
    }
  }

  const prevEdges = new Map((previous?.edges || []).map((edge) => [edge.id, edge]));
  const nextEdges = new Map((next?.edges || []).map((edge) => [edge.id, edge]));
  for (const [id, edge] of nextEdges) {
    const prev = prevEdges.get(id);
    const source = labelOf(nextNodes.get(edge.source));
    const target = labelOf(nextNodes.get(edge.target));
    if (!prev) {
      logs.push({ action: "connected_nodes", entityType: "edge", entityId: id, metadata: { summary: `${actorName} connected ${source} to ${target}` } });
    } else if (prev.label !== edge.label || prev.source !== edge.source || prev.target !== edge.target) {
      logs.push({ action: "updated_edge", entityType: "edge", entityId: id, metadata: { summary: `${actorName} updated the connection from ${source} to ${target}` } });
    }
  }
  for (const [id, edge] of prevEdges) {
    if (!nextEdges.has(id)) {
      const source = labelOf(prevNodes.get(edge.source));
      const target = labelOf(prevNodes.get(edge.target));
      logs.push({ action: "disconnected_nodes", entityType: "edge", entityId: id, metadata: { summary: `${actorName} disconnected ${source} from ${target}` } });
    }
  }
  return logs.slice(0, 20);
}
