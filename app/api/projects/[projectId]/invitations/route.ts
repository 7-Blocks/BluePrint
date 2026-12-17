import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { requireAuth, requireProjectAccess, canManageMembers } from "@/lib/api/auth-helpers";
import { z } from "zod";
import { randomBytes } from "node:crypto";
import { sendInvitationEmail } from "@/lib/email/send-invitation";

const InviteSchema = z.object({
  email: z.string().email(),
  role: z.enum(["viewer", "client", "designer", "developer", "admin"]).default("viewer"),
});

export async function POST(request: Request, { params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params;
  const auth = await requireAuth();
  if (auth.error) return auth.error;
  const { user } = auth;

  const access = await requireProjectAccess(projectId, user.id);
  if (access.error) return access.error;
  if (!canManageMembers(access.role!)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const body = await request.json();
  const parsed = InviteSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const { email, role } = parsed.data;

  // Check if already a member
  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    const existingMember = await prisma.projectMember.findUnique({
      where: { projectId_userId: { projectId, userId: existingUser.id } },
    });
    if (existingMember) return NextResponse.json({ error: "User is already a member" }, { status: 409 });
  }

  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days

  const invitation = await prisma.projectInvitation.upsert({
    where: { projectId_invitedEmail: { projectId, invitedEmail: email } },
    update: { role, expiresAt, invitedById: user.id, acceptedAt: null, invitationToken: randomBytes(32).toString("base64url") },
    create: { projectId, invitedEmail: email, role, invitedById: user.id, expiresAt, invitationToken: randomBytes(32).toString("base64url") },
  });

  await prisma.activityLog.create({
    data: { projectId, userId: user.id, action: "invited_member", entityType: "invitation", entityId: invitation.id, metadata: { email, role } },
  });

  const inviteUrl = `${process.env.NEXT_PUBLIC_APP_URL}/invitations/${invitation.invitationToken}`;
  let emailSent = false;
  try {
    emailSent = await sendInvitationEmail({
      to: email,
      projectName: access.project.name,
      inviterName: user.fullName,
      role,
      inviteUrl,
    });
  } catch (error) {
    console.error("[invitations] email request failed", error);
  }

  return NextResponse.json({ invitation, inviteUrl, emailSent }, { status: 201 });
}

export async function GET(_: Request, { params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params;
  const auth = await requireAuth();
  if (auth.error) return auth.error;
  const { user } = auth;

  const access = await requireProjectAccess(projectId, user.id);
  if (access.error) return access.error;
  if (!canManageMembers(access.role!)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const invitations = await prisma.projectInvitation.findMany({
    where: { projectId, acceptedAt: null, expiresAt: { gt: new Date() } },
    include: { invitedBy: { select: { id: true, fullName: true } } },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ invitations });
}
