import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { requireAuth } from "@/lib/api/auth-helpers";

export async function POST(_: Request, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const auth = await requireAuth();
  if (auth.error) return auth.error;
  const { user } = auth;

  const invitation = await prisma.projectInvitation.findUnique({
    where: { invitationToken: token },
  });

  if (!invitation) return NextResponse.json({ error: "Invitation not found" }, { status: 404 });
  if (invitation.acceptedAt) return NextResponse.json({ error: "Already accepted" }, { status: 410 });
  if (invitation.expiresAt < new Date()) return NextResponse.json({ error: "Invitation expired" }, { status: 410 });
  if (invitation.invitedEmail !== user.email) return NextResponse.json({ error: "This invitation is for a different email" }, { status: 403 });

  await prisma.$transaction([
    prisma.projectInvitation.update({
      where: { invitationToken: token },
      data: { acceptedAt: new Date() },
    }),
    prisma.projectMember.upsert({
      where: { projectId_userId: { projectId: invitation.projectId, userId: user.id } },
      update: { role: invitation.role },
      create: { projectId: invitation.projectId, userId: user.id, role: invitation.role, invitedBy: invitation.invitedById },
    }),
    prisma.activityLog.create({
      data: { projectId: invitation.projectId, userId: user.id, action: "accepted_invitation", entityType: "invitation", entityId: invitation.id },
    }),
  ]);

  return NextResponse.json({ projectId: invitation.projectId });
}
