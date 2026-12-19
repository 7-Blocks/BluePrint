import { NextResponse } from "next/server";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { prisma } from "@/lib/db/prisma";
import {
  extractProfileAndSettings,
  mergeUserMetadata,
  updateMeSchema,
  type RecentProjectSummary,
  type UserStats,
} from "@/lib/profile-settings";
import type { User } from "@prisma/client";

async function loadUserActivity(userId: string): Promise<{
  stats: UserStats;
  recentProjects: RecentProjectSummary[];
}> {
  const [ownedProjects, collaborations, revisions, unreadNotifications, projects] = await Promise.all([
    prisma.project.count({ where: { ownerId: userId } }),
    prisma.projectMember.count({ where: { userId } }),
    prisma.projectRevision.count({ where: { createdById: userId } }),
    prisma.notification.count({ where: { userId, read: false } }),
    prisma.project.findMany({
      where: {
        OR: [{ ownerId: userId }, { members: { some: { userId } } }],
      },
      select: {
        id: true,
        name: true,
        status: true,
        projectType: true,
        updatedAt: true,
      },
      orderBy: { updatedAt: "desc" },
      take: 4,
    }),
  ]);

  return {
    stats: {
      ownedProjects,
      collaborations,
      revisions,
      unreadNotifications,
    },
    recentProjects: projects.map((project) => ({
      ...project,
      updatedAt: project.updatedAt.toISOString(),
    })),
  };
}

function buildMePayload(
  dbUser: User,
  supaUser: {
    user_metadata?: Record<string, unknown>;
    app_metadata?: Record<string, unknown>;
    email_confirmed_at?: string | null;
  },
  activity: { stats: UserStats; recentProjects: RecentProjectSummary[] }
) {
  const { profile, settings } = extractProfileAndSettings(supaUser.user_metadata, dbUser.fullName);
  const provider =
    typeof supaUser.app_metadata?.provider === "string" ? supaUser.app_metadata.provider : "email";

  return {
    user: dbUser,
    profile,
    settings,
    stats: activity.stats,
    recentProjects: activity.recentProjects,
    authProvider: provider,
    emailConfirmedAt: supaUser.email_confirmed_at ?? null,
  };
}

export async function GET() {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Supabase is not configured" }, { status: 503 });
  }

  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();

  if (error || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const dbUser = await prisma.user.findUnique({ where: { supabaseId: user.id } });
  if (!dbUser) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  const activity = await loadUserActivity(dbUser.id);
  return NextResponse.json(buildMePayload(dbUser, user, activity));
}

export async function PATCH(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Supabase is not configured" }, { status: 503 });
  }

  const supabase = await createClient();
  const { data: { user: supaUser }, error: authError } = await supabase.auth.getUser();

  if (authError || !supaUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const dbUser = await prisma.user.findUnique({ where: { supabaseId: supaUser.id } });
  if (!dbUser) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = updateMeSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      { error: firstIssue?.message || "Invalid profile or settings payload", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const payload = parsed.data;
  const nextMetadata = mergeUserMetadata(supaUser.user_metadata, payload, dbUser.fullName);

  const { data: updatedAuth, error: updateAuthError } = await supabase.auth.updateUser({
    data: nextMetadata,
  });

  if (updateAuthError) {
    return NextResponse.json({ error: updateAuthError.message || "Failed to update account metadata" }, { status: 400 });
  }

  const prismaUpdateData: { fullName?: string; avatarUrl?: string | null } = {};
  if (payload.fullName !== undefined) {
    prismaUpdateData.fullName = payload.fullName;
  }
  if (payload.avatarUrl !== undefined) {
    prismaUpdateData.avatarUrl = payload.avatarUrl ? payload.avatarUrl : null;
  }

  const updatedDbUser =
    Object.keys(prismaUpdateData).length > 0
      ? await prisma.user.update({
          where: { id: dbUser.id },
          data: prismaUpdateData,
        })
      : dbUser;

  const activity = await loadUserActivity(updatedDbUser.id);
  return NextResponse.json(buildMePayload(updatedDbUser, updatedAuth.user ?? { ...supaUser, user_metadata: nextMetadata }, activity));
}
