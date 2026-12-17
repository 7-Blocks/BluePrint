import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { requireAuth } from "@/lib/api/auth-helpers";

export async function PATCH(_: Request, { params }: { params: Promise<{ notificationId: string }> }) {
  const { notificationId } = await params;
  const auth = await requireAuth();
  if (auth.error) return auth.error;
  const { user } = auth;

  const notification = await prisma.notification.findUnique({ where: { id: notificationId } });
  if (!notification || notification.userId !== user.id) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const updated = await prisma.notification.update({ where: { id: notificationId }, data: { read: true } });
  return NextResponse.json({ notification: updated });
}
