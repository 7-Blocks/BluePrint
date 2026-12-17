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
    await prisma.user.upsert({
      where: { supabaseId: data.user.id },
      update: profile,
      create: { supabaseId: data.user.id, ...profile },
    });
  } catch {
    console.error("[auth/callback] Authenticated user profile sync failed");
    await supabase.auth.signOut();
    return loginError("profile_sync_failed");
  }

  return NextResponse.redirect(new URL(next, origin));
}
