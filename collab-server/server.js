import "dotenv/config";
import { Server } from "@hocuspocus/server";
import { Database } from "@hocuspocus/extension-database";
import { PrismaClient } from "@prisma/client";
import * as Y from "yjs";

const prisma = new PrismaClient();
const port = Number(process.env.PORT ?? process.env.COLLAB_PORT ?? 1234);
const CURSOR_COLORS = ["#f97316", "#3b82f6", "#a855f7", "#22c55e", "#ec4899", "#eab308", "#06b6d4", "#ef4444"];
const allowedOrigins = new Set((process.env.COLLAB_ALLOWED_ORIGINS ?? "http://localhost:3000").split(",").map((origin) => origin.trim()).filter(Boolean));

function colorForUser(id) {
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = id.charCodeAt(i) + ((hash << 5) - hash);
  return CURSOR_COLORS[Math.abs(hash) % CURSOR_COLORS.length];
}

const server = Server.configure({
  port,
  name: "blueprint-collab",

  async onRequest({ request, response }) {
    if (request.url === "/health") {
      response.writeHead(200, { "content-type": "application/json" });
      response.end(JSON.stringify({ status: "ok" }));
    }
  },

  async onUpgrade({ request, socket }) {
    const origin = request.headers.origin;
    if (origin && !allowedOrigins.has(origin)) {
      socket.write("HTTP/1.1 403 Forbidden\r\n\r\n");
      socket.destroy();
    }
  },

  async onAuthenticate({ token, documentName, connection }) {
    // documentName = projectId
    const projectId = documentName;

    // Verify JWT token from Supabase
    const res = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/auth/v1/user`, {
      headers: { Authorization: `Bearer ${token}`, apikey: process.env.SUPABASE_SERVICE_ROLE_KEY },
    });

    if (!res.ok) throw new Error("Unauthorized");

    const { id: supabaseId } = await res.json();

    const user = await prisma.user.findUnique({ where: { supabaseId } });
    if (!user) throw new Error("User not found");

    // Check project access
    const project = await prisma.project.findUnique({
      where: { id: projectId },
      include: { members: { where: { userId: user.id } } },
    });

    if (!project) throw new Error("Project not found");

    const isOwner = project.ownerId === user.id;
    const isMember = project.members.length > 0;

    if (!isOwner && !isMember) throw new Error("Forbidden");

    const role = isOwner ? "owner" : project.members[0].role;

    // Hocuspocus enforces this on the WebSocket connection itself.
    connection.readOnly = !["owner", "admin", "developer", "designer"].includes(role);

    return { user, role, projectId };
  },

  async onConnect({ documentName, context }) {
    console.log(`[collab] ${context.user?.fullName} connected to ${documentName}`);
  },

  beforeHandleAwareness({ context, states }) {
    if (!context?.user) return;
    for (const state of states.values()) {
      state.user = {
        id: context.user.id,
        name: context.user.fullName,
        avatarUrl: context.user.avatarUrl,
        role: context.role,
        color: colorForUser(context.user.id),
      };
    }
  },

  async onDisconnect({ documentName, context }) {
    console.log(`[collab] ${context.user?.fullName} disconnected from ${documentName}`);
  },

  extensions: [
    new Database({
      async fetch({ documentName }) {
        const doc = await prisma.collabDocument.findUnique({
          where: { projectId: documentName },
        });
        return doc?.documentState ?? null;
      },

      async store({ documentName, state, document }) {
        await prisma.collabDocument.upsert({
          where: { projectId: documentName },
          update: { documentState: Buffer.from(state), documentVersion: { increment: 1 } },
          create: { projectId: documentName, documentState: Buffer.from(state), documentVersion: 1 },
        });

        // Sync the indexed graph tables from the durable Yjs document.
        try {
          const ydoc = new Y.Doc();
          Y.applyUpdate(ydoc, state);
          const nodesMap = ydoc.getMap("nodes");
          const edgesMap = ydoc.getMap("edges");

          const nodes = Array.from(nodesMap.values());
          const edges = Array.from(edgesMap.values());

          await prisma.$transaction(async (tx) => {
            await tx.projectNode.deleteMany({ where: { projectId: documentName } });
            await tx.projectEdge.deleteMany({ where: { projectId: documentName } });

            if (nodes.length > 0) {
              await tx.projectNode.createMany({
                data: nodes.map((n) => ({
                  id: n.id,
                  projectId: documentName,
                  nodeType: n.type || "page",
                  positionX: n.position?.x ?? 0,
                  positionY: n.position?.y ?? 0,
                  nodeData: n.data ?? {},
                })),
              });
            }

            if (edges.length > 0) {
              const nodeIds = new Set(nodes.map((n) => n.id));
              const valid = edges.filter((e) => nodeIds.has(e.source) && nodeIds.has(e.target));
              if (valid.length > 0) {
                await tx.projectEdge.createMany({
                  data: valid.map((e) => ({
                    id: e.id,
                    projectId: documentName,
                    sourceNodeId: e.source,
                    targetNodeId: e.target,
                    edgeData: { label: e.label },
                  })),
                });
              }
            }

            await tx.project.update({
              where: { id: documentName },
              data: { updatedAt: new Date() },
            });
          });
        } catch (err) {
          console.error("[collab] graph projection failed:", err);
          throw err;
        }

        // A client may show Saved only after the database write has completed.
        document?.broadcastStateless(JSON.stringify({ type: "durable-save" }));
      },
    }),
  ],
});

server.listen().then(() => {
  console.log(`[collab] Hocuspocus server running on port ${port}`);
});
