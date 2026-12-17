import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { requireAuth, requireProjectAccess } from "@/lib/api/auth-helpers";
import { z } from "zod";

const CreateSchema = z.object({
  content: z.string().min(1).max(2000),
  nodeId: z.string().optional(),
});

export async function GET(_: Request, { params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params;
  const auth = await requireAuth();
  if (auth.error) return auth.error;
  const { user } = auth;

  const access = await requireProjectAccess(projectId, user.id);
  if (access.error) return access.error;

  const comments = await prisma.comment.findMany({
    where: { projectId },
    include: {
      author: { select: { id: true, fullName: true, avatarUrl: true } },
      replies: { include: { author: { select: { id: true, fullName: true, avatarUrl: true } } }, orderBy: { createdAt: "asc" } },
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ comments });
}

export async function POST(request: Request, { params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params;
  const auth = await requireAuth();
  if (auth.error) return auth.error;
  const { user } = auth;

  const access = await requireProjectAccess(projectId, user.id);
  if (access.error) return access.error;

  const body = await request.json();
  const parsed = CreateSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const comment = await prisma.comment.create({
    data: { projectId, authorId: user.id, content: parsed.data.content, nodeId: parsed.data.nodeId },
    include: { author: { select: { id: true, fullName: true, avatarUrl: true } }, replies: true },
  });

  await prisma.activityLog.create({
    data: { projectId, userId: user.id, action: "added_comment", entityType: "comment", entityId: comment.id },
  });

  return NextResponse.json({ comment }, { status: 201 });
}
