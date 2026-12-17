"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { DbUser } from "@/lib/api/client";

export type AuthUser = DbUser;

export function useUser() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const supabase = createClient();

    async function load() {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) { setLoading(false); return; }
      try {
        const res = await fetch("/api/auth/me");
        if (res.ok) {
          const { user: dbUser } = await res.json();
          setUser(dbUser);
        }
      } catch {}
      setLoading(false);
    }

    load();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event) => {
      if (event === "SIGNED_OUT") { setUser(null); return; }
      if (event === "SIGNED_IN" || event === "TOKEN_REFRESHED") {
        try {
          const res = await fetch("/api/auth/me");
          if (res.ok) {
            const { user: dbUser } = await res.json();
            setUser(dbUser);
          }
        } catch {}
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const logout = async () => {
    const supabase = createClient();
    await fetch("/api/auth/logout", { method: "POST" });
    await supabase.auth.signOut();
    setUser(null);
  };

  return { user, loading, logout };
}
