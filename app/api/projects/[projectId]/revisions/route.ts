import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { requireAuth, requireProjectAccess, canEdit } from "@/lib/api/auth-helpers";
import { z } from "zod";

const CreateSchema = z.object({
  description: z.string().optional().default(""),
  snapshot: z.any(),
});

export async function GET(_: Request, { params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params;
  const auth = await requireAuth();
  if (auth.error) return auth.error;
  const { user } = auth;

  const access = await requireProjectAccess(projectId, user.id);
  if (access.error) return access.error;

  const revisions = await prisma.projectRevision.findMany({
    where: { projectId },
    include: { createdBy: { select: { id: true, fullName: true, avatarUrl: true } } },
    orderBy: { revisionNumber: "desc" },
    take: 50,
  });

  return NextResponse.json({ revisions });
}

export async function POST(request: Request, { params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params;
  const auth = await requireAuth();
  if (auth.error) return auth.error;
  const { user } = auth;

  const access = await requireProjectAccess(projectId, user.id);
  if (access.error) return access.error;
  if (!canEdit(access.role!)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const body = await request.json();
  const parsed = CreateSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const last = await prisma.projectRevision.findFirst({
    where: { projectId },
    orderBy: { revisionNumber: "desc" },
  });

  const revision = await prisma.projectRevision.create({
    data: {
      projectId,
      revisionNumber: (last?.revisionNumber ?? 0) + 1,
      snapshot: parsed.data.snapshot,
      createdById: user.id,
      description: parsed.data.description,
    },
    include: { createdBy: { select: { id: true, fullName: true, avatarUrl: true } } },
  });

  await prisma.activityLog.create({
    data: { projectId, userId: user.id, action: "created_revision", entityType: "revision", entityId: revision.id, metadata: { revisionNumber: revision.revisionNumber } },
  });

  return NextResponse.json({ revision }, { status: 201 });
}
