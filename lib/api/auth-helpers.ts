import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/db/prisma";
import { NextResponse } from "next/server";
import type { User } from "@prisma/client";
export { canEdit, canManageMembers } from "@/lib/api/permissions";

export async function requireAuth(): Promise<{ user: User; error?: never } | { user?: never; error: NextResponse }> {
  const supabase = await createClient();
  const { data: { user: supaUser }, error } = await supabase.auth.getUser();
  if (error || !supaUser) return { error: NextResponse.json({ error: "Unauthorized" }, { status: 401 }) };
  const user = await prisma.user.findUnique({ where: { supabaseId: supaUser.id } });
  if (!user) return { error: NextResponse.json({ error: "User not found" }, { status: 404 }) };
  return { user };
}

export async function requireProjectAccess(projectId: string, userId: string, minRoles?: string[]) {
  const project = await prisma.project.findUnique({
    where: { id: projectId },
    include: { members: { where: { userId } } },
  });
  if (!project) return { error: NextResponse.json({ error: "Project not found" }, { status: 404 }) };
  const isOwner = project.ownerId === userId;
  const member = project.members[0];
  if (!isOwner && !member) return { error: NextResponse.json({ error: "Forbidden" }, { status: 403 }) };
  const role = isOwner ? "owner" : member.role;
  if (minRoles && !minRoles.includes(role)) return { error: NextResponse.json({ error: "Insufficient permissions" }, { status: 403 }) };
  return { project, role };
}
