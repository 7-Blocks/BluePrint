import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/db/prisma";
import { safeRedirectPath } from "@/lib/auth/redirect";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = safeRedirectPath(searchParams.get("next"));
  const loginError = (reason: string) => {
    const destination = new URL("/login", origin);
    destination.searchParams.set("error", reason);
    return NextResponse.redirect(destination);
  };

  if (!code) return loginError("auth_callback_failed");

  const supabase = await createClient();
  const { data, error } = await supabase.auth.exchangeCodeForSession(code);
  if (error || !data.user?.email) return loginError("auth_callback_failed");

  const email = data.user.email;
  const metadata = data.user.user_metadata;
  const profile = {
    email,
    fullName: metadata?.full_name || metadata?.name || email.split("@")[0],
    avatarUrl: metadata?.avatar_url || metadata?.picture || null,
  };

  try {
        const rawEmail =
      user.email?.trim().toLowerCase() ||
      (typeof user.user_metadata?.email === "string"
        ? user.user_metadata.email.trim().toLowerCase()
        : "");

    if (!rawEmail) {
      throw new Error("Authenticated Google user is missing an email address");
    }

    const fullName =
      (typeof user.user_metadata?.full_name === "string" &&
        user.user_metadata.full_name.trim()) ||
      (typeof user.user_metadata?.name === "string" &&
        user.user_metadata.name.trim()) ||
      rawEmail.split("@")[0];

    const avatarUrl =
      (typeof user.user_metadata?.avatar_url === "string" &&
        user.user_metadata.avatar_url) ||
      (typeof user.user_metadata?.picture === "string" &&
        user.user_metadata.picture) ||
      null;

    // 1. Try lookup by supabaseId
    const existingBySupaId = await prisma.user.findUnique({
      where: { supabaseId: user.id },
    });

    if (existingBySupaId) {
      await prisma.user.update({
        where: { id: existingBySupaId.id },
        data: { fullName, email: rawEmail, avatarUrl },
      });
    } else {
      // 2. Fallback lookup by email to prevent P2002 unique constraint crash
      const existingByEmail = await prisma.user.findUnique({
        where: { email: rawEmail },
      });

      if (existingByEmail) {
        await prisma.user.update({
          where: { id: existingByEmail.id },
          data: { supabaseId: user.id, fullName, avatarUrl },
        });
      } else {
        await prisma.user.create({
          data: {
            supabaseId: user.id,
            fullName,
            email: rawEmail,
            avatarUrl,
          },
        });
      }
    }
  } catch (syncError) {\n    console.error("[auth/callback] Authenticated user profile sync failed:", syncError instanceof Error ? syncError.message : syncError);
    await supabase.auth.signOut();
    return loginError("profile_sync_failed");
  }

  return NextResponse.redirect(new URL(next, origin));
}

