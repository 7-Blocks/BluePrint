import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { requireAuth } from "@/lib/api/auth-helpers";
import { z } from "zod";
import { Prisma } from "@prisma/client";

const CreateSchema = z.object({
  name: z.string().min(1).max(100),
  description: z.string().optional().default(""),
  projectType: z.string().optional().default("web-app"),
  nodes: z.array(z.any()).optional().default([]),
  edges: z.array(z.any()).optional().default([]),
});

export async function GET() {
  const auth = await requireAuth();
  if (auth.error) return auth.error;
  const { user } = auth;

  const projects = await prisma.project.findMany({
    where: {
      OR: [
        { ownerId: user.id },
        { members: { some: { userId: user.id } } },
      ],
    },
    include: {
      owner: { select: { id: true, fullName: true, avatarUrl: true } },
      members: { include: { user: { select: { id: true, fullName: true, avatarUrl: true } } } },
      _count: { select: { nodes: true, comments: true } },
    },
    orderBy: { updatedAt: "desc" },
  });

  return NextResponse.json({ projects });
}

export async function POST(request: Request) {
  const auth = await requireAuth();
  if (auth.error) return auth.error;
  const { user } = auth;

  const body = await request.json();
  const parsed = CreateSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const { name, description, projectType, nodes, edges } = parsed.data;

  const project = await prisma.$transaction(async (tx) => {
    const p = await tx.project.create({
      data: { name, description, projectType, ownerId: user.id },
    });

    if (nodes.length > 0) {
      await tx.projectNode.createMany({
        data: nodes.map((n: { id?: string; type?: string; position?: { x: number; y: number }; data?: Record<string, unknown> }) => ({
          ...(n.id ? { id: n.id } : {}),
          projectId: p.id,
          nodeType: n.type || "page",
          positionX: n.position?.x ?? 0,
          positionY: n.position?.y ?? 0,
          nodeData: (n.data ?? {}) as Prisma.InputJsonValue,
        })),
      });
    }

    if (edges.length > 0) {
      const nodeIds = new Set(nodes.map((n: { id?: string }) => n.id));
      const validEdges = edges.filter((e: { source?: string; target?: string }) => nodeIds.has(e.source) && nodeIds.has(e.target));
      if (validEdges.length > 0) {
        await tx.projectEdge.createMany({
          data: validEdges.map((e: { id?: string; source: string; target: string; label?: string }) => ({
            id: e.id,
            projectId: p.id,
            sourceNodeId: e.source,
            targetNodeId: e.target,
            edgeData: { label: e.label },
          })),
        });
      }
    }

    await tx.activityLog.create({
      data: { projectId: p.id, userId: user.id, action: "created_project", entityType: "project", entityId: p.id },
    });

    return p;
  });

  return NextResponse.json({ project }, { status: 201 });
}
