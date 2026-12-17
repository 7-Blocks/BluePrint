import type * as Y from "yjs";

export type GraphNode = {
  id: string;
  type: string;
  position: { x: number; y: number };
  data: Record<string, unknown>;
};

export type GraphEdge = {
  id: string;
  source: string;
  target: string;
  label?: string;
};

export type Graph = { nodes: GraphNode[]; edges: GraphEdge[] };

export type ActivityDraft = {
  action: string;
  entityType: string;
  entityId: string;
  metadata: Record<string, unknown>;
};

export function encodeField(value: unknown): unknown;
export function decodeField(value: unknown): unknown;
export function readGraph(doc: Y.Doc): Graph;
export function upsertNode(doc: Y.Doc, node: GraphNode): void;
export function patchNodeData(doc: Y.Doc, id: string, partial: Record<string, unknown>): boolean;
export function moveNode(doc: Y.Doc, id: string, position: { x: number; y: number }): boolean;
export function deleteNode(doc: Y.Doc, id: string): void;
export function upsertEdge(doc: Y.Doc, edge: GraphEdge): void;
export function deleteEdge(doc: Y.Doc, id: string): void;
export function replaceGraph(doc: Y.Doc, nodes: GraphNode[], edges: GraphEdge[]): void;
export function seedIfEmpty(doc: Y.Doc, nodes: GraphNode[], edges: GraphEdge[]): boolean;
export function enforceDesigner(doc: Y.Doc, previous: Graph | null): boolean;
export function graphChangedMeaningfully(previous: Graph | null, next: Graph): boolean;
export function describeGraphChanges(previous: Graph | null, next: Graph, actorName: string): ActivityDraft[];
