import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { requireAuth, requireProjectAccess, canEdit } from "@/lib/api/auth-helpers";
import { z } from "zod";
import { Prisma } from "@prisma/client";

const UpdateSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  description: z.string().optional(),
  status: z.enum(["draft", "in-review", "approved"]).optional(),
  visibility: z.enum(["private", "public"]).optional(),
  nodes: z.array(z.any()).optional(),
  edges: z.array(z.any()).optional(),
});

export async function GET(_: Request, { params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params;
  const auth = await requireAuth();
  if (auth.error) return auth.error;
  const { user } = auth;

  const access = await requireProjectAccess(projectId, user.id);
  if (access.error) return access.error;

  const project = await prisma.project.findUnique({
    where: { id: projectId },
    include: {
      owner: { select: { id: true, fullName: true, avatarUrl: true, email: true } },
      members: { include: { user: { select: { id: true, fullName: true, avatarUrl: true, email: true } } } },
      nodes: true,
      edges: true,
      comments: { include: { author: { select: { id: true, fullName: true, avatarUrl: true } }, replies: { include: { author: { select: { id: true, fullName: true, avatarUrl: true } } } } }, orderBy: { createdAt: "desc" } },
      revisions: { orderBy: { revisionNumber: "desc" }, take: 20, include: { createdBy: { select: { id: true, fullName: true } } } },
    },
  });

  return NextResponse.json({ project });
}

export async function PATCH(request: Request, { params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params;
  const auth = await requireAuth();
  if (auth.error) return auth.error;
  const { user } = auth;

  const access = await requireProjectAccess(projectId, user.id);
  if (access.error) return access.error;
  if (!canEdit(access.role!)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const body = await request.json();
  const parsed = UpdateSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const { nodes, edges, ...projectData } = parsed.data;

  const updated = await prisma.$transaction(async (tx) => {
    const p = await tx.project.update({
      where: { id: projectId },
      data: { ...projectData, lastModifiedBy: user.id },
    });

    if (nodes !== undefined) {
      await tx.projectNode.deleteMany({ where: { projectId } });
      if (nodes.length > 0) {
        await tx.projectNode.createMany({
          data: nodes.map((n: { id?: string; type?: string; position?: { x: number; y: number }; data?: Record<string, unknown> }) => ({
            ...(n.id ? { id: n.id } : {}),
            projectId,
            nodeType: n.type || "page",
            positionX: n.position?.x ?? 0,
            positionY: n.position?.y ?? 0,
            nodeData: (n.data ?? {}) as Prisma.InputJsonValue,
          })),
        });
      }
    }

    if (edges !== undefined) {
      await tx.projectEdge.deleteMany({ where: { projectId } });
      if (edges.length > 0) {
        const nodeIds = nodes
          ? new Set(nodes.map((n: { id?: string }) => n.id))
          : new Set((await tx.projectNode.findMany({ where: { projectId }, select: { id: true } })).map((n) => n.id));
        const validEdges = edges.filter((e: { source?: string; target?: string }) => nodeIds.has(e.source) && nodeIds.has(e.target));
        if (validEdges.length > 0) {
          await tx.projectEdge.createMany({
            data: validEdges.map((e: { id?: string; source: string; target: string; label?: string }) => ({
              id: e.id,
              projectId,
              sourceNodeId: e.source,
              targetNodeId: e.target,
              edgeData: { label: e.label },
            })),
          });
        }
      }
    }

    await tx.activityLog.create({
      data: { projectId, userId: user.id, action: "updated_project", entityType: "project", entityId: projectId },
    });

    return p;
  });

  return NextResponse.json({ project: updated });
}

export async function DELETE(_: Request, { params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params;
  const auth = await requireAuth();
  if (auth.error) return auth.error;
  const { user } = auth;

  const access = await requireProjectAccess(projectId, user.id, ["owner"]);
  if (access.error) return access.error;

  await prisma.project.delete({ where: { id: projectId } });
  return NextResponse.json({ success: true });
}
