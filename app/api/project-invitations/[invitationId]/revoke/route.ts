import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { requireAuth, requireProjectAccess, canManageMembers } from "@/lib/api/auth-helpers";

export async function POST(_: Request, { params }: { params: Promise<{ invitationId: string }> }) {
  const { invitationId } = await params;
  const auth = await requireAuth();
  if (auth.error) return auth.error;
  const { user } = auth;

  const invitation = await prisma.projectInvitation.findUnique({ where: { id: invitationId } });
  if (!invitation) return NextResponse.json({ error: "Invitation not found" }, { status: 404 });

  const access = await requireProjectAccess(invitation.projectId, user.id);
  if (access.error) return access.error;
  if (!canManageMembers(access.role!)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  await prisma.projectInvitation.delete({ where: { id: invitationId } });
  return NextResponse.json({ success: true });
}
