import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { requireAuth, requireProjectAccess } from "@/lib/api/auth-helpers";
import { Prisma } from "@prisma/client";

export async function POST(_: Request, { params }: { params: Promise<{ projectId: string; revisionId: string }> }) {
  const { projectId, revisionId } = await params;
  const auth = await requireAuth();
  if (auth.error) return auth.error;
  const { user } = auth;

  const access = await requireProjectAccess(projectId, user.id, ["admin", "owner"]);
  if (access.error) return access.error;

  const revision = await prisma.projectRevision.findUnique({ where: { id: revisionId, projectId } });
  if (!revision) return NextResponse.json({ error: "Revision not found" }, { status: 404 });

  const snapshot = revision.snapshot as { nodes?: unknown[]; edges?: unknown[] };
  const nodes = snapshot.nodes ?? [];
  const edges = snapshot.edges ?? [];

  await prisma.$transaction(async (tx) => {
    await tx.projectNode.deleteMany({ where: { projectId } });
    await tx.projectEdge.deleteMany({ where: { projectId } });

    if (nodes.length > 0) {
      await tx.projectNode.createMany({
        data: (nodes as Array<{ id?: string; type?: string; position?: { x: number; y: number }; data?: Record<string, unknown> }>).map((n) => ({
          ...(n.id ? { id: n.id } : {}),
          projectId,
          nodeType: n.type || "page",
          positionX: n.position?.x ?? 0,
          positionY: n.position?.y ?? 0,
          nodeData: (n.data ?? {}) as Prisma.InputJsonValue,
        })),
      });
    }

    if (edges.length > 0) {
      const nodeIds = new Set((nodes as Array<{ id?: string }>).map((n) => n.id));
      const valid = (edges as Array<{ id?: string; source: string; target: string; label?: string }>).filter((e) => nodeIds.has(e.source) && nodeIds.has(e.target));
      if (valid.length > 0) {
        await tx.projectEdge.createMany({
          data: valid.map((e) => ({
            id: e.id,
            projectId,
            sourceNodeId: e.source,
            targetNodeId: e.target,
            edgeData: { label: e.label },
          })),
        });
      }
    }

    await tx.project.update({ where: { id: projectId }, data: { lastModifiedBy: user.id } });

    await tx.activityLog.create({
      data: { projectId, userId: user.id, action: "restored_revision", entityType: "revision", entityId: revisionId, metadata: { revisionNumber: revision.revisionNumber } },
    });
  });

  return NextResponse.json({ success: true, revisionNumber: revision.revisionNumber });
}
