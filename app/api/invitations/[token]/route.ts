import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";

export async function GET(_: Request, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;

  const invitation = await prisma.projectInvitation.findUnique({
    where: { invitationToken: token },
    include: {
      project: { select: { id: true, name: true, description: true } },
      invitedBy: { select: { fullName: true, avatarUrl: true } },
    },
  });

  if (!invitation) return NextResponse.json({ error: "Invitation not found" }, { status: 404 });
  if (invitation.acceptedAt) return NextResponse.json({ error: "Invitation already accepted" }, { status: 410 });
  if (invitation.expiresAt < new Date()) return NextResponse.json({ error: "Invitation expired" }, { status: 410 });

  return NextResponse.json({ invitation });
}
