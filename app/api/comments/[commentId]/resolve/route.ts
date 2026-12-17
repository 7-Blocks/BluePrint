import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { requireAuth } from "@/lib/api/auth-helpers";

export async function POST(_: Request, { params }: { params: Promise<{ commentId: string }> }) {
  const { commentId } = await params;
  const auth = await requireAuth();
  if (auth.error) return auth.error;

  const comment = await prisma.comment.findUnique({ where: { id: commentId } });
  if (!comment) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const updated = await prisma.comment.update({ where: { id: commentId }, data: { resolved: !comment.resolved } });
  return NextResponse.json({ comment: updated });
}
