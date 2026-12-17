export const PROJECT_ROLES = ["owner", "admin", "developer", "designer", "client", "viewer"] as const;
export type ProjectRole = (typeof PROJECT_ROLES)[number];

const EDIT_ROLES = new Set(["owner", "admin", "developer", "designer"]);

export function canEditGraph(role: string) {
  return EDIT_ROLES.has(role);
}

export function canEditNode(role: string, nodeType: string) {
  if (role === "owner" || role === "admin" || role === "developer") return true;
  if (role === "designer") return nodeType === "page";
  return false;
}

export function canEditEdge(role: string, sourceType: string, targetType: string) {
  if (role === "owner" || role === "admin" || role === "developer") return true;
  if (role === "designer") return sourceType === "page" && targetType === "page";
  return false;
}

export function canComment(role: string) {
  return role === "owner" || role === "admin" || role === "developer" || role === "designer" || role === "client";
}

export function canManageMembers(role: string) {
  return role === "owner" || role === "admin";
}

export function canRestore(role: string) {
  return role === "owner" || role === "admin";
}

export function canDeleteProject(role: string) {
  return role === "owner";
}

export function isReadOnlyRole(role: string) {
  return role === "viewer" || role === "client";
}
