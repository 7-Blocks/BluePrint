"use client";
import { useCallback, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { DbUser, MeResponse } from "@/lib/api/client";
import {
  DEFAULT_PROFILE_DETAILS,
  DEFAULT_USER_SETTINGS,
  loadLocalSettings,
  saveLocalSettings,
  type RecentProjectSummary,
  type UserProfileDetails,
  type UserSettings,
  type UserStats,
} from "@/lib/profile-settings";

export type AuthUser = DbUser;

const USER_UPDATED_EVENT = "blueprint:user-updated";

export function notifyUserUpdated(payload?: MeResponse) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<MeResponse | undefined>(USER_UPDATED_EVENT, { detail: payload }));
}

export function useUser() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [profile, setProfile] = useState<UserProfileDetails>(DEFAULT_PROFILE_DETAILS);
  const [settings, setSettings] = useState<UserSettings>(DEFAULT_USER_SETTINGS);
  const [stats, setStats] = useState<UserStats>({
    ownedProjects: 0,
    collaborations: 0,
    revisions: 0,
    unreadNotifications: 0,
  });
  const [recentProjects, setRecentProjects] = useState<RecentProjectSummary[]>([]);
  const [authProvider, setAuthProvider] = useState<string>("email");
  const [emailConfirmedAt, setEmailConfirmedAt] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const applyMeResponse = useCallback((data: Partial<MeResponse>) => {
    if (data.user) setUser(data.user);
    if (data.profile) setProfile(data.profile);
    if (data.settings) {
      setSettings(data.settings);
      saveLocalSettings(data.settings);
    }
    if (data.stats) setStats(data.stats);
    if (data.recentProjects) setRecentProjects(data.recentProjects);
    if (data.authProvider) setAuthProvider(data.authProvider);
    if (data.emailConfirmedAt !== undefined) setEmailConfirmedAt(data.emailConfirmedAt);
  }, []);

  const fetchMe = useCallback(async () => {
    setError(null);
    try {
      const res = await fetch("/api/auth/me");
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        setError(body.error ?? "Unable to load account details");
        return null;
      }
      const data = (await res.json()) as MeResponse;
      applyMeResponse(data);
      return data;
    } catch {
      setError("Network error while loading account details");
      return null;
    }
  }, [applyMeResponse]);

  useEffect(() => {
    const supabase = createClient();

    async function load() {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        const cachedSettings = loadLocalSettings();
        if (cachedSettings) {
          setSettings(cachedSettings);
        }
        if (!session) {
          setLoading(false);
          return;
        }
        await fetchMe();
      } catch {
        setError("Unable to verify active session");
      } finally {
        setLoading(false);
      }
    }

    load();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event) => {
      if (event === "SIGNED_OUT") {
        setUser(null);
        setProfile(DEFAULT_PROFILE_DETAILS);
        setStats({ ownedProjects: 0, collaborations: 0, revisions: 0, unreadNotifications: 0 });
        setRecentProjects([]);
        setEmailConfirmedAt(null);
        return;
      }
      if (event === "SIGNED_IN" || event === "TOKEN_REFRESHED" || event === "USER_UPDATED") {
        await fetchMe();
      }
    });

    const handleUserUpdated = (event: Event) => {
      const custom = event as CustomEvent<MeResponse | undefined>;
      if (custom.detail) {
        applyMeResponse(custom.detail);
      } else {
        void fetchMe();
      }
    };

    window.addEventListener(USER_UPDATED_EVENT, handleUserUpdated);

    return () => {
      subscription.unsubscribe();
      window.removeEventListener(USER_UPDATED_EVENT, handleUserUpdated);
    };
  }, [applyMeResponse, fetchMe]);

  const logout = async () => {
    const supabase = createClient();
    await fetch("/api/auth/logout", { method: "POST" });
    await supabase.auth.signOut();
    setUser(null);
  };

  return {
    user,
    profile,
    settings,
    stats,
    recentProjects,
    authProvider,
    emailConfirmedAt,
    loading,
    error,
    refresh: fetchMe,
    logout,
  };
}
