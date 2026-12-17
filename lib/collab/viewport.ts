export type Point = { x: number; y: number };
export type Viewport = { x: number; y: number; zoom: number };

export function flowToScreen(flow: Point, viewport: Viewport): Point {
  const zoom = viewport.zoom || 1;
  return {
    x: flow.x * zoom + viewport.x,
    y: flow.y * zoom + viewport.y,
  };
}

export function screenToFlow(screen: Point, viewport: Viewport): Point {
  const zoom = viewport.zoom || 1;
  return {
    x: (screen.x - viewport.x) / zoom,
    y: (screen.y - viewport.y) / zoom,
  };
}
