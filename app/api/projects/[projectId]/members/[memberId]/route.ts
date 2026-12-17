import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { requireAuth, requireProjectAccess, canManageMembers } from "@/lib/api/auth-helpers";
import { z } from "zod";

const UpdateSchema = z.object({ role: z.enum(["viewer", "client", "designer", "developer", "admin"]) });

export async function PATCH(request: Request, { params }: { params: Promise<{ projectId: string; memberId: string }> }) {
  const { projectId, memberId } = await params;
  const auth = await requireAuth();
  if (auth.error) return auth.error;
  const { user } = auth;

  const access = await requireProjectAccess(projectId, user.id);
  if (access.error) return access.error;
  if (!canManageMembers(access.role!)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const body = await request.json();
  const parsed = UpdateSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const member = await prisma.projectMember.update({
    where: { id: memberId, projectId },
    data: { role: parsed.data.role },
  });

  await prisma.activityLog.create({
    data: { projectId, userId: user.id, action: "updated_member_role", entityType: "member", entityId: memberId, metadata: { role: parsed.data.role } },
  });

  return NextResponse.json({ member });
}

export async function DELETE(_: Request, { params }: { params: Promise<{ projectId: string; memberId: string }> }) {
  const { projectId, memberId } = await params;
  const auth = await requireAuth();
  if (auth.error) return auth.error;
  const { user } = auth;

  const access = await requireProjectAccess(projectId, user.id);
  if (access.error) return access.error;
  if (!canManageMembers(access.role!)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  await prisma.projectMember.delete({ where: { id: memberId, projectId } });
  return NextResponse.json({ success: true });
}
