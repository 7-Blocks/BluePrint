import { z } from "zod";

export const ACCOUNT_TYPES = ["freelancer", "agency", "developer", "other"] as const;
export type AccountType = (typeof ACCOUNT_TYPES)[number];

export const PROJECT_TYPE_OPTIONS = [
  "website",
  "web-app",
  "mobile-app",
  "ecommerce",
  "saas",
  "other",
] as const;
export type DefaultProjectType = (typeof PROJECT_TYPE_OPTIONS)[number];

export const PROJECT_VISIBILITIES = ["private", "public"] as const;
export type DefaultVisibility = (typeof PROJECT_VISIBILITIES)[number];

export const THEME_MODES = ["dark", "oled"] as const;
export type ThemeMode = (typeof THEME_MODES)[number];

export interface UserProfileDetails {
  accountType: AccountType;
  roleTitle: string;
  organization: string;
  bio: string;
  location: string;
  website: string;
}

export interface WorkspaceSettings {
  name: string;
  slug: string;
  defaultProjectType: DefaultProjectType;
  defaultVisibility: DefaultVisibility;
}

export interface AppearanceSettings {
  theme: ThemeMode;
  compactDensity: boolean;
  customCursor: boolean;
  reducedMotion: boolean;
}

export interface NotificationSettings {
  emailComments: boolean;
  emailInvitations: boolean;
  inAppActivity: boolean;
  weeklyDigest: boolean;
}

export interface EditorSettings {
  snapToGrid: boolean;
  showMinimap: boolean;
  autoSave: boolean;
}

export interface UserSettings {
  workspace: WorkspaceSettings;
  appearance: AppearanceSettings;
  notifications: NotificationSettings;
  editor: EditorSettings;
}

export interface UserStats {
  ownedProjects: number;
  collaborations: number;
  revisions: number;
  unreadNotifications: number;
}

export interface RecentProjectSummary {
  id: string;
  name: string;
  status: string;
  projectType: string;
  updatedAt: string;
}

export const DEFAULT_PROFILE_DETAILS: UserProfileDetails = {
  accountType: "freelancer",
  roleTitle: "",
  organization: "",
  bio: "",
  location: "",
  website: "",
};

export const DEFAULT_USER_SETTINGS: UserSettings = {
  workspace: {
    name: "My Workspace",
    slug: "my-workspace",
    defaultProjectType: "web-app",
    defaultVisibility: "private",
  },
  appearance: {
    theme: "dark",
    compactDensity: false,
    customCursor: true,
    reducedMotion: false,
  },
  notifications: {
    emailComments: true,
    emailInvitations: true,
    inAppActivity: true,
    weeklyDigest: false,
  },
  editor: {
    snapToGrid: true,
    showMinimap: true,
    autoSave: true,
  },
};

export function isSafeHttpUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function slugifyWorkspace(input: string): string {
  const normalized = input
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
  return normalized || "workspace";
}

export function getInitials(name?: string | null, email?: string | null): string {
  const cleaned = (name ?? "").trim();
  if (cleaned) {
    const parts = cleaned.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
    }
    return cleaned.slice(0, 2).toUpperCase();
  }
  const emailChar = (email ?? "").trim()[0];
  return emailChar ? emailChar.toUpperCase() : "U";
}

const optionalSafeUrlSchema = z
  .string()
  .trim()
  .max(500, "URL must be 500 characters or fewer")
  .refine((val) => val === "" || isSafeHttpUrl(val), {
    message: "Must be a valid http:// or https:// URL",
  });

export const profileDetailsSchema = z.object({
  accountType: z.enum(ACCOUNT_TYPES).optional(),
  roleTitle: z.string().trim().max(80, "Role title must be 80 characters or fewer").optional(),
  organization: z.string().trim().max(80, "Organization must be 80 characters or fewer").optional(),
  bio: z.string().trim().max(300, "Bio must be 300 characters or fewer").optional(),
  location: z.string().trim().max(80, "Location must be 80 characters or fewer").optional(),
  website: optionalSafeUrlSchema.optional(),
});

export const settingsPatchSchema = z.object({
  workspace: z
    .object({
      name: z.string().trim().min(1, "Workspace name is required").max(60).optional(),
      slug: z
        .string()
        .trim()
        .min(1, "Workspace URL is required")
        .max(48)
        .regex(/^[a-z0-9-]+$/, "Use lowercase letters, numbers, and hyphens only")
        .optional(),
      defaultProjectType: z.enum(PROJECT_TYPE_OPTIONS).optional(),
      defaultVisibility: z.enum(PROJECT_VISIBILITIES).optional(),
    })
    .optional(),
  appearance: z
    .object({
      theme: z.enum(THEME_MODES).optional(),
      compactDensity: z.boolean().optional(),
      customCursor: z.boolean().optional(),
      reducedMotion: z.boolean().optional(),
    })
    .optional(),
  notifications: z
    .object({
      emailComments: z.boolean().optional(),
      emailInvitations: z.boolean().optional(),
      inAppActivity: z.boolean().optional(),
      weeklyDigest: z.boolean().optional(),
    })
    .optional(),
  editor: z
    .object({
      snapToGrid: z.boolean().optional(),
      showMinimap: z.boolean().optional(),
      autoSave: z.boolean().optional(),
    })
    .optional(),
});

export const updateMeSchema = z.object({
  fullName: z.string().trim().min(1, "Full name is required").max(80, "Full name must be 80 characters or fewer").optional(),
  avatarUrl: z
    .union([
      z.literal(""),
      z.null(),
      z
        .string()
        .trim()
        .max(500, "Avatar URL must be 500 characters or fewer")
        .refine((val) => isSafeHttpUrl(val), {
          message: "Avatar URL must start with http:// or https://",
        }),
    ])
    .optional(),
  profile: profileDetailsSchema.optional(),
  settings: settingsPatchSchema.optional(),
});

export type UpdateMeInput = z.infer<typeof updateMeSchema>;

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function asString(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

function asBoolean(value: unknown, fallback: boolean): boolean {
  return typeof value === "boolean" ? value : fallback;
}

export function extractProfileAndSettings(
  metadata: Record<string, unknown> | null | undefined,
  fullName?: string
): { profile: UserProfileDetails; settings: UserSettings } {
  const meta = asRecord(metadata);
  const storedProfile = asRecord(meta.blueprint_profile);
  const storedSettings = asRecord(meta.blueprint_settings);
  const storedWorkspace = asRecord(storedSettings.workspace);
  const storedAppearance = asRecord(storedSettings.appearance);
  const storedNotifications = asRecord(storedSettings.notifications);
  const storedEditor = asRecord(storedSettings.editor);

  const rawAccountType = storedProfile.accountType ?? meta.account_type;
  const accountType: AccountType = ACCOUNT_TYPES.includes(rawAccountType as AccountType)
    ? (rawAccountType as AccountType)
    : DEFAULT_PROFILE_DETAILS.accountType;

  const firstName = (fullName ?? asString(meta.full_name)).trim().split(/\s+/)[0];
  const defaultWorkspaceName = firstName ? `${firstName}'s Workspace` : DEFAULT_USER_SETTINGS.workspace.name;

  const workspaceName = asString(storedWorkspace.name, defaultWorkspaceName).trim() || defaultWorkspaceName;
  const workspaceSlug = slugifyWorkspace(asString(storedWorkspace.slug, workspaceName));

  const rawProjectType = storedWorkspace.defaultProjectType;
  const defaultProjectType: DefaultProjectType = PROJECT_TYPE_OPTIONS.includes(rawProjectType as DefaultProjectType)
    ? (rawProjectType as DefaultProjectType)
    : DEFAULT_USER_SETTINGS.workspace.defaultProjectType;

  const rawVisibility = storedWorkspace.defaultVisibility;
  const defaultVisibility: DefaultVisibility = PROJECT_VISIBILITIES.includes(rawVisibility as DefaultVisibility)
    ? (rawVisibility as DefaultVisibility)
    : DEFAULT_USER_SETTINGS.workspace.defaultVisibility;

  const rawTheme = storedAppearance.theme;
  const theme: ThemeMode = THEME_MODES.includes(rawTheme as ThemeMode)
    ? (rawTheme as ThemeMode)
    : DEFAULT_USER_SETTINGS.appearance.theme;

  return {
    profile: {
      accountType,
      roleTitle: asString(storedProfile.roleTitle, DEFAULT_PROFILE_DETAILS.roleTitle),
      organization: asString(storedProfile.organization, DEFAULT_PROFILE_DETAILS.organization),
      bio: asString(storedProfile.bio, DEFAULT_PROFILE_DETAILS.bio),
      location: asString(storedProfile.location, DEFAULT_PROFILE_DETAILS.location),
      website: asString(storedProfile.website, DEFAULT_PROFILE_DETAILS.website),
    },
    settings: {
      workspace: {
        name: workspaceName,
        slug: workspaceSlug,
        defaultProjectType,
        defaultVisibility,
      },
      appearance: {
        theme,
        compactDensity: asBoolean(storedAppearance.compactDensity, DEFAULT_USER_SETTINGS.appearance.compactDensity),
        customCursor: asBoolean(storedAppearance.customCursor, DEFAULT_USER_SETTINGS.appearance.customCursor),
        reducedMotion: asBoolean(storedAppearance.reducedMotion, DEFAULT_USER_SETTINGS.appearance.reducedMotion),
      },
      notifications: {
        emailComments: asBoolean(storedNotifications.emailComments, DEFAULT_USER_SETTINGS.notifications.emailComments),
        emailInvitations: asBoolean(storedNotifications.emailInvitations, DEFAULT_USER_SETTINGS.notifications.emailInvitations),
        inAppActivity: asBoolean(storedNotifications.inAppActivity, DEFAULT_USER_SETTINGS.notifications.inAppActivity),
        weeklyDigest: asBoolean(storedNotifications.weeklyDigest, DEFAULT_USER_SETTINGS.notifications.weeklyDigest),
      },
      editor: {
        snapToGrid: asBoolean(storedEditor.snapToGrid, DEFAULT_USER_SETTINGS.editor.snapToGrid),
        showMinimap: asBoolean(storedEditor.showMinimap, DEFAULT_USER_SETTINGS.editor.showMinimap),
        autoSave: asBoolean(storedEditor.autoSave, DEFAULT_USER_SETTINGS.editor.autoSave),
      },
    },
  };
}

export function mergeUserMetadata(
  existing: Record<string, unknown> | null | undefined,
  patch: UpdateMeInput,
  currentFullName?: string
): Record<string, unknown> {
  const base = asRecord(existing);
  const { profile, settings } = extractProfileAndSettings(base, patch.fullName ?? currentFullName);

  const nextProfile: UserProfileDetails = {
    ...profile,
    ...(patch.profile ?? {}),
  };

  const nextSettings: UserSettings = {
    workspace: {
      ...settings.workspace,
      ...(patch.settings?.workspace ?? {}),
    },
    appearance: {
      ...settings.appearance,
      ...(patch.settings?.appearance ?? {}),
    },
    notifications: {
      ...settings.notifications,
      ...(patch.settings?.notifications ?? {}),
    },
    editor: {
      ...settings.editor,
      ...(patch.settings?.editor ?? {}),
    },
  };

  const nextMeta: Record<string, unknown> = {
    ...base,
    account_type: nextProfile.accountType,
    blueprint_profile: nextProfile,
    blueprint_settings: nextSettings,
  };

  if (patch.fullName !== undefined) {
    nextMeta.full_name = patch.fullName;
  }

  if (patch.avatarUrl !== undefined) {
    nextMeta.avatar_url = patch.avatarUrl ? patch.avatarUrl : null;
  }

  return nextMeta;
}

const LOCAL_SETTINGS_KEY = "blueprint_user_settings";

export function loadLocalSettings(): UserSettings | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(LOCAL_SETTINGS_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<UserSettings>;
    return {
      workspace: { ...DEFAULT_USER_SETTINGS.workspace, ...(parsed.workspace ?? {}) },
      appearance: { ...DEFAULT_USER_SETTINGS.appearance, ...(parsed.appearance ?? {}) },
      notifications: { ...DEFAULT_USER_SETTINGS.notifications, ...(parsed.notifications ?? {}) },
      editor: { ...DEFAULT_USER_SETTINGS.editor, ...(parsed.editor ?? {}) },
    };
  } catch {
    return null;
  }
}

export function saveLocalSettings(settings: UserSettings): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(LOCAL_SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage quota or privacy mode errors.
  }
}

export function clearLocalSettings(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(LOCAL_SETTINGS_KEY);
  } catch {
    // Ignore storage errors.
  }
}

export interface LocalPreviewSnapshot {
  user: {
    id: string;
    supabaseId: string;
    fullName: string;
    email: string;
    avatarUrl: string | null;
    createdAt: string;
    updatedAt: string;
  };
  profile: UserProfileDetails;
  settings: UserSettings;
  stats: UserStats;
  recentProjects: RecentProjectSummary[];
  authProvider: string;
  emailConfirmedAt: string | null;
}

const LOCAL_PREVIEW_ME_KEY = "blueprint_local_preview_me";

export function createDefaultLocalPreviewSnapshot(): LocalPreviewSnapshot {
  const now = new Date().toISOString();
  return {
    user: {
      id: "preview-user-1",
      supabaseId: "preview-supabase-1",
      fullName: "Alex Rivera",
      email: "alex@blueprint.dev",
      avatarUrl: null,
      createdAt: "2026-10-12T09:00:00.000Z",
      updatedAt: now,
    },
    profile: {
      accountType: "freelancer",
      roleTitle: "Product Architect",
      organization: "Rivera Studio",
      bio: "Designing clear visual architecture specs, user journeys, and collaborative project scopes.",
      location: "San Francisco, CA",
      website: "https://blueprint.7block.in",
    },
    settings: {
      ...DEFAULT_USER_SETTINGS,
      workspace: {
        name: "Rivera Studio",
        slug: "rivera-studio",
        defaultProjectType: "web-app",
        defaultVisibility: "private",
      },
    },
    stats: {
      ownedProjects: 3,
      collaborations: 2,
      revisions: 14,
      unreadNotifications: 2,
    },
    recentProjects: [
      {
        id: "proj-1",
        name: "EduFlow Learning Platform",
        status: "in-review",
        projectType: "web-app",
        updatedAt: now,
      },
      {
        id: "proj-2",
        name: "MarketHub Service Booking",
        status: "approved",
        projectType: "ecommerce",
        updatedAt: "2026-12-10T14:30:00.000Z",
      },
      {
        id: "proj-3",
        name: "Pulse Client Portal",
        status: "draft",
        projectType: "saas",
        updatedAt: "2026-12-04T11:15:00.000Z",
      },
    ],
    authProvider: "email",
    emailConfirmedAt: "2026-10-12T09:05:00.000Z",
  };
}

export function loadLocalPreviewSnapshot(): LocalPreviewSnapshot {
  const fallback = createDefaultLocalPreviewSnapshot();
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(LOCAL_PREVIEW_ME_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<LocalPreviewSnapshot>;
    return {
      ...fallback,
      ...parsed,
      user: { ...fallback.user, ...(parsed.user ?? {}) },
      profile: { ...fallback.profile, ...(parsed.profile ?? {}) },
      settings: {
        workspace: { ...fallback.settings.workspace, ...(parsed.settings?.workspace ?? {}) },
        appearance: { ...fallback.settings.appearance, ...(parsed.settings?.appearance ?? {}) },
        notifications: { ...fallback.settings.notifications, ...(parsed.settings?.notifications ?? {}) },
        editor: { ...fallback.settings.editor, ...(parsed.settings?.editor ?? {}) },
      },
      stats: { ...fallback.stats, ...(parsed.stats ?? {}) },
      recentProjects: Array.isArray(parsed.recentProjects) ? parsed.recentProjects : fallback.recentProjects,
    };
  } catch {
    return fallback;
  }
}

export function updateLocalPreviewSnapshot(patch: UpdateMeInput): LocalPreviewSnapshot {
  const current = loadLocalPreviewSnapshot();
  const next: LocalPreviewSnapshot = {
    ...current,
    user: {
      ...current.user,
      ...(patch.fullName !== undefined ? { fullName: patch.fullName } : {}),
      ...(patch.avatarUrl !== undefined ? { avatarUrl: patch.avatarUrl || null } : {}),
      updatedAt: new Date().toISOString(),
    },
    profile: {
      ...current.profile,
      ...(patch.profile ?? {}),
    },
    settings: {
      workspace: { ...current.settings.workspace, ...(patch.settings?.workspace ?? {}) },
      appearance: { ...current.settings.appearance, ...(patch.settings?.appearance ?? {}) },
      notifications: { ...current.settings.notifications, ...(patch.settings?.notifications ?? {}) },
      editor: { ...current.settings.editor, ...(patch.settings?.editor ?? {}) },
    },
  };
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(LOCAL_PREVIEW_ME_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors.
    }
  }
  saveLocalSettings(next.settings);
  return next;
}
