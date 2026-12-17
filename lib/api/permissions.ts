export function canEdit(role: string): boolean {
  return ["developer", "designer", "admin", "owner"].includes(role);
}

export function canManageMembers(role: string): boolean {
  return ["admin", "owner"].includes(role);
}
