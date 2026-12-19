"use client";
import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Bell,
  Briefcase,
  Check,
  Eye,
  EyeOff,
  Lock,
  LogOut,
  Monitor,
  Palette,
  RotateCcw,
  Shield,
  User,
} from "lucide-react";
import { AppNav } from "@/components/navigation/app-nav";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { UserAvatar } from "@/components/ui/user-avatar";
import {
  notificationsApi,
  type ApiNotification,
  type DbUser,
} from "@/lib/api/client";
import { useUser } from "@/lib/api/use-user";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import {
  ACCOUNT_TYPES,
  DEFAULT_USER_SETTINGS,
  PROJECT_TYPE_OPTIONS,
  PROJECT_VISIBILITIES,
  clearLocalSettings,
  saveLocalSettings,
  slugifyWorkspace,
  type AccountType,
  type AppearanceSettings,
  type DefaultProjectType,
  type DefaultVisibility,
  type EditorSettings,
  type NotificationSettings,
  type UpdateMeInput,
  type UserProfileDetails,
  type UserSettings,
  type UserStats,
} from "@/lib/profile-settings";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const SECTIONS = [
  { id: "account", label: "Account", icon: User },
  { id: "workspace", label: "Workspace", icon: Briefcase },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Shield },
] as const;

type SectionId = (typeof SECTIONS)[number]["id"];

const ACCOUNT_TYPE_LABELS: Record<AccountType, string> = {
  freelancer: "Freelancer",
  agency: "Agency",
  developer: "Developer",
  other: "Other",
};

const PROJECT_TYPE_LABELS: Record<DefaultProjectType, string> = {
  website: "Website",
  "web-app": "Web App",
  "mobile-app": "Mobile App",
  ecommerce: "E-commerce",
  saas: "SaaS Product",
  other: "Other",
};

function isValidSection(value: string | null): value is SectionId {
  return SECTIONS.some((s) => s.id === value);
}

function ToggleSwitch({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4 px-5 py-4">
      <div className="min-w-0">
        <p className="text-[14px] font-medium text-white">{label}</p>
        <p className="text-[12px] text-[#555] mt-0.5">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={cn(
          "w-10 h-6 rounded-full transition-colors relative flex-shrink-0 cursor-pointer",
          checked ? "bg-[#0099ff]" : "bg-[#262626]"
        )}
      >
        <span
          className={cn(
            "block w-4 h-4 rounded-full bg-white transition-transform",
            checked ? "translate-x-5" : "translate-x-1"
          )}
        />
      </button>
    </div>
  );
}

function SettingsSkeleton() {
  return (
    <div className="min-h-screen bg-[#090909]">
      <AppNav />
      <main className="max-w-[960px] mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <div className="h-8 w-40 bg-[#141414] rounded-[10px] animate-pulse mb-8" />
        <div className="flex flex-col md:flex-row gap-8">
          <div className="w-full md:w-52 h-48 bg-[#141414] border border-[#262626] rounded-[20px] animate-pulse" />
          <div className="flex-1 h-80 bg-[#141414] border border-[#262626] rounded-[20px] animate-pulse" />
        </div>
      </main>
    </div>
  );
}

interface SettingsWorkspaceBodyProps {
  section: SectionId;
  onSwitchSection: (next: SectionId) => void;
  user: DbUser;
  profile: UserProfileDetails;
  settings: UserSettings;
  stats: UserStats;
  authProvider: string;
  emailConfirmedAt: string | null;
  isLocalPreview: boolean;
  onUpdateAccount: (patch: UpdateMeInput) => Promise<unknown>;
  onRefresh: () => Promise<unknown>;
  onLogout: () => Promise<void>;
}

function SettingsWorkspaceBody({
  section,
  onSwitchSection,
  user,
  profile,
  settings,
  stats,
  authProvider,
  emailConfirmedAt,
  isLocalPreview,
  onUpdateAccount,
  onRefresh,
  onLogout,
}: SettingsWorkspaceBodyProps) {
  const router = useRouter();

  // Account state initialized directly from current user/profile props
  const [fullName, setFullName] = useState(user.fullName || "");
  const [accountType, setAccountType] = useState<AccountType>(profile.accountType);
  const [organization, setOrganization] = useState(profile.organization);
  const [emailInput, setEmailInput] = useState(user.email || "");
  const [savingAccount, setSavingAccount] = useState(false);
  const [savingEmail, setSavingEmail] = useState(false);

  // Workspace state
  const [workspaceName, setWorkspaceName] = useState(settings.workspace.name);
  const [workspaceSlug, setWorkspaceSlug] = useState(settings.workspace.slug);
  const [slugEdited, setSlugEdited] = useState(false);
  const [defaultProjectType, setDefaultProjectType] = useState<DefaultProjectType>(
    settings.workspace.defaultProjectType
  );
  const [defaultVisibility, setDefaultVisibility] = useState<DefaultVisibility>(
    settings.workspace.defaultVisibility
  );
  const [savingWorkspace, setSavingWorkspace] = useState(false);

  // Appearance & Editor state
  const [appearance, setAppearance] = useState<AppearanceSettings>(settings.appearance);
  const [editor, setEditor] = useState<EditorSettings>(settings.editor);
  const [savingAppearance, setSavingAppearance] = useState(false);

  // Notifications state
  const [notifications, setNotifications] = useState<NotificationSettings>(settings.notifications);
  const [savingNotifications, setSavingNotifications] = useState(false);
  const [recentNotifications, setRecentNotifications] = useState<ApiNotification[]>([]);
  const [inboxLoaded, setInboxLoaded] = useState(false);

  // Security state
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);
  const [resetModalOpen, setResetModalOpen] = useState(false);
  const [resettingPrefs, setResettingPrefs] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.blueprintTheme = appearance.theme;
    document.documentElement.dataset.blueprintDensity = appearance.compactDensity ? "compact" : "comfortable";
  }, [appearance.theme, appearance.compactDensity]);

  useEffect(() => {
    if (section !== "notifications") return;
    let cancelled = false;
    if (isLocalPreview) {
      Promise.resolve().then(() => {
        if (cancelled) return;
        setRecentNotifications([
          {
            id: "preview-notif-1",
            userId: user.id,
            projectId: "proj-1",
            type: "comment",
            title: "New feedback on EduFlow Learning Platform",
            body: "Maya left a comment on the Course Checkout workflow node.",
            read: false,
            metadata: {},
            createdAt: new Date().toISOString(),
          },
          {
            id: "preview-notif-2",
            userId: user.id,
            projectId: "proj-2",
            type: "approval",
            title: "MarketHub scope approved",
            body: "All client stakeholders approved revision v1.4.",
            read: true,
            metadata: {},
            createdAt: new Date().toISOString(),
          },
        ]);
        setInboxLoaded(true);
      });
      return () => {
        cancelled = true;
      };
    }

    notificationsApi
      .list()
      .then(({ notifications: items }) => {
        if (!cancelled) {
          setRecentNotifications(items.slice(0, 6));
          setInboxLoaded(true);
        }
      })
      .catch(() => {
        if (!cancelled) setInboxLoaded(true);
      });
    return () => {
      cancelled = true;
    };
  }, [section, isLocalPreview, user.id]);

  const handleSaveAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      toast.error("Full name is required");
      return;
    }
    setSavingAccount(true);
    try {
      await onUpdateAccount({
        fullName: fullName.trim(),
        profile: {
          accountType,
          organization: organization.trim(),
        },
      });
      toast.success("Account details updated");
    } catch (cause) {
      toast.error(cause instanceof Error ? cause.message : "Failed to update account");
    } finally {
      setSavingAccount(false);
    }
  };

  const handleUpdateEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = emailInput.trim();
    if (!trimmed || !/\S+@\S+\.\S+/.test(trimmed)) {
      toast.error("Enter a valid email address");
      return;
    }
    if (trimmed === user.email) {
      toast.info("This is already your current email address");
      return;
    }
    if (!isSupabaseConfigured()) {
      toast.info("Configure Supabase in .env.local to change your account email.");
      return;
    }
    setSavingEmail(true);
    try {
      const supabase = createClient();
      const { error: updateErr } = await supabase.auth.updateUser({ email: trimmed });
      if (updateErr) {
        toast.error(updateErr.message);
        return;
      }
      toast.success("Confirmation links sent to verify your new email address");
    } catch {
      toast.error("Unable to update email address");
    } finally {
      setSavingEmail(false);
    }
  };

  const handleSaveWorkspace = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = workspaceName.trim();
    const cleanSlug = slugifyWorkspace(workspaceSlug);
    if (!trimmedName) {
      toast.error("Workspace name is required");
      return;
    }
    setSavingWorkspace(true);
    try {
      await onUpdateAccount({
        settings: {
          workspace: {
            name: trimmedName,
            slug: cleanSlug,
            defaultProjectType,
            defaultVisibility,
          },
        },
      });
      setWorkspaceSlug(cleanSlug);
      setSlugEdited(false);
      toast.success("Workspace preferences saved");
    } catch (cause) {
      toast.error(cause instanceof Error ? cause.message : "Failed to save workspace settings");
    } finally {
      setSavingWorkspace(false);
    }
  };

  const handleSaveAppearance = async () => {
    setSavingAppearance(true);
    try {
      await onUpdateAccount({
        settings: { appearance, editor },
      });
      saveLocalSettings({ ...settings, appearance, editor });
      toast.success("Appearance and editor preferences saved");
    } catch (cause) {
      toast.error(cause instanceof Error ? cause.message : "Failed to save appearance settings");
    } finally {
      setSavingAppearance(false);
    }
  };

  const handleSaveNotifications = async () => {
    setSavingNotifications(true);
    try {
      await onUpdateAccount({
        settings: { notifications },
      });
      toast.success("Notification preferences saved");
    } catch (cause) {
      toast.error(cause instanceof Error ? cause.message : "Failed to save notification preferences");
    } finally {
      setSavingNotifications(false);
    }
  };

  const handleMarkNotificationRead = async (id: string) => {
    if (isLocalPreview) {
      setRecentNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
      toast.success("Notification marked as read");
      return;
    }
    try {
      await notificationsApi.markRead(id);
      setRecentNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
      void onRefresh();
    } catch {
      toast.error("Could not update notification");
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    if (!isSupabaseConfigured()) {
      toast.info("Configure Supabase in .env.local to update your password.");
      return;
    }
    setSavingPassword(true);
    try {
      const supabase = createClient();
      const { error: pwErr } = await supabase.auth.updateUser({ password: newPassword });
      if (pwErr) {
        toast.error(pwErr.message);
        return;
      }
      setNewPassword("");
      setConfirmPassword("");
      toast.success("Password updated");
    } catch {
      toast.error("Unable to update password");
    } finally {
      setSavingPassword(false);
    }
  };

  const handleResetPreferences = async () => {
    setResettingPrefs(true);
    try {
      clearLocalSettings();
      await onUpdateAccount({ settings: DEFAULT_USER_SETTINGS });
      setResetModalOpen(false);
      toast.success("Preferences reset to defaults");
    } catch (cause) {
      toast.error(cause instanceof Error ? cause.message : "Failed to reset preferences");
    } finally {
      setResettingPrefs(false);
    }
  };

  const handleSignOut = async () => {
    await onLogout();
    router.push("/login");
    router.refresh();
  };

  return (
    <>
      <div className="flex flex-col md:flex-row gap-6 md:gap-8">
        {/* Mobile horizontal tabs */}
        <div className="md:hidden overflow-x-auto pb-1 -mx-1 px-1">
          <nav className="flex items-center gap-1.5 min-w-max" aria-label="Settings sections">
            {SECTIONS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => onSwitchSection(id)}
                className={cn(
                  "inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-[13px] font-medium transition-colors cursor-pointer",
                  section === id
                    ? "bg-[#1c1c1c] text-white border border-[#262626]"
                    : "bg-[#141414] text-[#999] border border-transparent hover:text-white"
                )}
              >
                <Icon size={14} />
                {label}
                {id === "notifications" && stats.unreadNotifications > 0 && (
                  <span className="px-1.5 py-0.2 rounded-full bg-[#0099ff]/20 text-[#0099ff] text-[11px]">
                    {stats.unreadNotifications}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>

        {/* Desktop sidebar */}
        <aside className="hidden md:block w-52 flex-shrink-0">
          <nav className="space-y-1 sticky top-20" aria-label="Settings sections">
            {SECTIONS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => onSwitchSection(id)}
                className={cn(
                  "w-full flex items-center justify-between px-3.5 py-2.5 rounded-[10px] text-[13px] font-medium transition-colors cursor-pointer",
                  section === id
                    ? "bg-[#141414] text-white border border-[#262626]"
                    : "text-[#999] border border-transparent hover:text-white hover:bg-[#141414]"
                )}
              >
                <span className="inline-flex items-center gap-2.5">
                  <Icon size={15} className={section === id ? "text-[#0099ff]" : "text-[#555]"} />
                  {label}
                </span>
                {id === "notifications" && stats.unreadNotifications > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-[#0099ff]/15 text-[#0099ff] text-[11px] leading-none">
                    {stats.unreadNotifications}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </aside>

        {/* Section content */}
        <div className="flex-1 min-w-0">
          {section === "account" && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h2 className="text-[17px] font-semibold text-white">Account</h2>
                <p className="text-[13px] text-[#555] mt-0.5">
                  Manage your core identity details and sign-in email.
                </p>
              </div>

              <form
                onSubmit={handleSaveAccount}
                className="bg-[#141414] border border-[#262626] rounded-[20px] p-6 space-y-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#1a1a1a]">
                  <div className="flex items-center gap-4">
                    <UserAvatar
                      name={fullName || user.fullName}
                      email={user.email}
                      avatarUrl={user.avatarUrl}
                      size="lg"
                    />
                    <div className="min-w-0">
                      <p className="text-[15px] font-medium text-white truncate">
                        {fullName || user.fullName}
                      </p>
                      <p className="text-[13px] text-[#555] truncate">{user.email}</p>
                    </div>
                  </div>
                  <Link href="/profile" className="text-[13px] text-[#0099ff] hover:underline">
                    Edit avatar &amp; bio
                  </Link>
                </div>

                <Input
                  label="Full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your full name"
                  required
                />

                <div>
                  <p className="text-[13px] font-medium text-[#999] mb-2">Account type</p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {ACCOUNT_TYPES.map((typeId) => (
                      <button
                        key={typeId}
                        type="button"
                        onClick={() => setAccountType(typeId)}
                        className={cn(
                          "flex items-center justify-between px-3 py-2.5 rounded-[10px] border text-[13px] font-medium transition-all cursor-pointer",
                          accountType === typeId
                            ? "bg-[#1c1c1c] border-[#0099ff]/40 text-white ring-1 ring-[#0099ff]/20"
                            : "bg-[#090909] border-[#262626] text-[#999] hover:text-white"
                        )}
                      >
                        {ACCOUNT_TYPE_LABELS[typeId]}
                        {accountType === typeId && <Check size={12} className="text-[#0099ff]" />}
                      </button>
                    ))}
                  </div>
                </div>

                <Input
                  label="Organization"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="Your company, agency, or studio"
                />

                <div className="flex justify-end">
                  <Button type="submit" variant="primary" size="md" loading={savingAccount}>
                    Save account
                  </Button>
                </div>
              </form>

              <form
                onSubmit={handleUpdateEmail}
                className="bg-[#141414] border border-[#262626] rounded-[20px] p-6 space-y-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-[15px] font-semibold text-white">Email address</h3>
                    <p className="text-[12px] text-[#555] mt-0.5">
                      Used for sign-in, project invitations, and notifications.
                    </p>
                  </div>
                  <Badge
                    className={
                      emailConfirmedAt
                        ? "bg-[#22c55e]/10 text-[#22c55e] border border-[#22c55e]/20"
                        : "bg-[#ff7a3d]/10 text-[#fb923c] border border-[#ff7a3d]/20"
                    }
                  >
                    {emailConfirmedAt ? "Verified" : "Unverified"}
                  </Badge>
                </div>
                <Input
                  label="Email"
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  hint="Changing your email sends confirmation links to verify the new address."
                />
                <div className="flex justify-end">
                  <Button type="submit" variant="secondary" size="md" loading={savingEmail}>
                    Update email
                  </Button>
                </div>
              </form>
            </div>
          )}

          {section === "workspace" && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h2 className="text-[17px] font-semibold text-white">Workspace</h2>
                <p className="text-[13px] text-[#555] mt-0.5">
                  Customize your workspace identity and defaults for new projects.
                </p>
              </div>

              <form
                onSubmit={handleSaveWorkspace}
                className="bg-[#141414] border border-[#262626] rounded-[20px] p-6 space-y-5"
              >
                <Input
                  label="Workspace name"
                  value={workspaceName}
                  onChange={(e) => {
                    const val = e.target.value;
                    setWorkspaceName(val);
                    if (!slugEdited) {
                      setWorkspaceSlug(slugifyWorkspace(val));
                    }
                  }}
                  placeholder="Rivera Studio"
                />

                <Input
                  label="Workspace URL slug"
                  value={workspaceSlug}
                  onChange={(e) => {
                    setSlugEdited(true);
                    setWorkspaceSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""));
                  }}
                  hint={`blueprint.7block.in/w/${slugifyWorkspace(workspaceSlug)}`}
                />

                <div>
                  <p className="text-[13px] font-medium text-[#999] mb-2">Default project type</p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {PROJECT_TYPE_OPTIONS.map((typeId) => (
                      <button
                        key={typeId}
                        type="button"
                        onClick={() => setDefaultProjectType(typeId)}
                        className={cn(
                          "flex items-center justify-between px-3 py-2.5 rounded-[10px] border text-[13px] font-medium transition-all cursor-pointer",
                          defaultProjectType === typeId
                            ? "bg-[#1c1c1c] border-[#0099ff]/40 text-white ring-1 ring-[#0099ff]/20"
                            : "bg-[#090909] border-[#262626] text-[#999] hover:text-white"
                        )}
                      >
                        {PROJECT_TYPE_LABELS[typeId]}
                        {defaultProjectType === typeId && <Check size={12} className="text-[#0099ff]" />}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-[13px] font-medium text-[#999] mb-2">Default project visibility</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {PROJECT_VISIBILITIES.map((vis) => (
                      <button
                        key={vis}
                        type="button"
                        onClick={() => setDefaultVisibility(vis)}
                        className={cn(
                          "flex flex-col items-start p-3.5 rounded-[12px] border text-left transition-all cursor-pointer",
                          defaultVisibility === vis
                            ? "bg-[#1c1c1c] border-[#0099ff]/40 ring-1 ring-[#0099ff]/20"
                            : "bg-[#090909] border-[#262626] hover:border-[#333]"
                        )}
                      >
                        <div className="flex items-center justify-between w-full mb-1">
                          <span className="text-[13px] font-medium text-white capitalize">{vis}</span>
                          {defaultVisibility === vis && <Check size={12} className="text-[#0099ff]" />}
                        </div>
                        <span className="text-[12px] text-[#555]">
                          {vis === "private"
                            ? "Only invited collaborators can open the project."
                            : "Anyone with the share link can view the project."}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button type="submit" variant="primary" size="md" loading={savingWorkspace}>
                    Save workspace
                  </Button>
                </div>
              </form>
            </div>
          )}

          {section === "appearance" && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h2 className="text-[17px] font-semibold text-white">Appearance &amp; Editor</h2>
                <p className="text-[13px] text-[#555] mt-0.5">
                  Customize visual density, cursor behavior, and canvas defaults.
                </p>
              </div>

              <div className="bg-[#141414] border border-[#262626] rounded-[20px] p-6 space-y-5">
                <div>
                  <p className="text-[13px] font-medium text-[#999] mb-3">Surface theme</p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <button
                      type="button"
                      onClick={() => setAppearance((a) => ({ ...a, theme: "dark" }))}
                      className={cn(
                        "flex flex-col items-start p-3.5 rounded-[14px] border text-left transition-all cursor-pointer",
                        appearance.theme === "dark"
                          ? "bg-[#1c1c1c] border-[#0099ff]/50 ring-1 ring-[#0099ff]/20"
                          : "bg-[#090909] border-[#262626] hover:border-[#333]"
                      )}
                    >
                      <div className="w-full h-10 rounded-[8px] bg-[#090909] border border-[#262626] mb-2.5 flex items-center px-2.5 gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#6a4cf5]" />
                        <span className="w-8 h-1.5 rounded-full bg-[#262626]" />
                      </div>
                      <div className="flex items-center justify-between w-full">
                        <span className="text-[13px] font-medium text-white">Dark</span>
                        {appearance.theme === "dark" && <Check size={12} className="text-[#0099ff]" />}
                      </div>
                      <span className="text-[11px] text-[#555]">Default #090909 canvas</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setAppearance((a) => ({ ...a, theme: "oled" }))}
                      className={cn(
                        "flex flex-col items-start p-3.5 rounded-[14px] border text-left transition-all cursor-pointer",
                        appearance.theme === "oled"
                          ? "bg-[#1c1c1c] border-[#0099ff]/50 ring-1 ring-[#0099ff]/20"
                          : "bg-[#090909] border-[#262626] hover:border-[#333]"
                      )}
                    >
                      <div className="w-full h-10 rounded-[8px] bg-black border border-[#1a1a1a] mb-2.5 flex items-center px-2.5 gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#0099ff]" />
                        <span className="w-8 h-1.5 rounded-full bg-[#1a1a1a]" />
                      </div>
                      <div className="flex items-center justify-between w-full">
                        <span className="text-[13px] font-medium text-white">OLED Black</span>
                        {appearance.theme === "oled" && <Check size={12} className="text-[#0099ff]" />}
                      </div>
                      <span className="text-[11px] text-[#555]">Pure #000000 contrast</span>
                    </button>

                    <div className="flex flex-col items-start p-3.5 rounded-[14px] border border-[#1a1a1a] bg-[#090909]/60 opacity-60">
                      <div className="w-full h-10 rounded-[8px] bg-[#e5e5e5] border border-[#d4d4d4] mb-2.5 flex items-center px-2.5 gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#6a4cf5]" />
                        <span className="w-8 h-1.5 rounded-full bg-[#a3a3a3]" />
                      </div>
                      <div className="flex items-center justify-between w-full">
                        <span className="text-[13px] font-medium text-[#999]">Light</span>
                        <span className="text-[10px] text-[#555] uppercase tracking-wider">Soon</span>
                      </div>
                      <span className="text-[11px] text-[#555]">Coming in a future release</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#141414] border border-[#262626] rounded-[20px] divide-y divide-[#1a1a1a]">
                <ToggleSwitch
                  checked={appearance.compactDensity}
                  onChange={(val) => setAppearance((a) => ({ ...a, compactDensity: val }))}
                  label="Compact interface density"
                  description="Use tighter vertical spacing in project lists and panels."
                />
                <ToggleSwitch
                  checked={appearance.customCursor}
                  onChange={(val) => setAppearance((a) => ({ ...a, customCursor: val }))}
                  label="Smooth custom cursor"
                  description="Display BluePrint's motion-smoothed pointer across pages."
                />
                <ToggleSwitch
                  checked={appearance.reducedMotion}
                  onChange={(val) => setAppearance((a) => ({ ...a, reducedMotion: val }))}
                  label="Reduce motion"
                  description="Minimize transitions and animated spotlight effects."
                />
              </div>

              <div className="bg-[#141414] border border-[#262626] rounded-[20px] divide-y divide-[#1a1a1a]">
                <div className="px-5 py-3.5">
                  <p className="text-[13px] font-medium text-white">Canvas &amp; Editor defaults</p>
                </div>
                <ToggleSwitch
                  checked={editor.snapToGrid}
                  onChange={(val) => setEditor((ed) => ({ ...ed, snapToGrid: val }))}
                  label="Snap nodes to grid"
                  description="Align pages, features, and workflow cards automatically."
                />
                <ToggleSwitch
                  checked={editor.showMinimap}
                  onChange={(val) => setEditor((ed) => ({ ...ed, showMinimap: val }))}
                  label="Show canvas minimap"
                  description="Keep an overview minimap visible in the visual editor."
                />
                <ToggleSwitch
                  checked={editor.autoSave}
                  onChange={(val) => setEditor((ed) => ({ ...ed, autoSave: val }))}
                  label="Auto-save changes"
                  description="Automatically persist canvas edits as you work."
                />
              </div>

              <div className="flex justify-end">
                <Button variant="primary" size="md" loading={savingAppearance} onClick={handleSaveAppearance}>
                  Save preferences
                </Button>
              </div>
            </div>
          )}

          {section === "notifications" && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h2 className="text-[17px] font-semibold text-white">Notifications</h2>
                <p className="text-[13px] text-[#555] mt-0.5">
                  Control how BluePrint alerts you about comments, invites, and updates.
                </p>
              </div>

              <div className="bg-[#141414] border border-[#262626] rounded-[20px] divide-y divide-[#1a1a1a]">
                <ToggleSwitch
                  checked={notifications.emailComments}
                  onChange={(val) => setNotifications((n) => ({ ...n, emailComments: val }))}
                  label="Comments & replies"
                  description="Get notified by email when collaborators leave feedback on a node."
                />
                <ToggleSwitch
                  checked={notifications.emailInvitations}
                  onChange={(val) => setNotifications((n) => ({ ...n, emailInvitations: val }))}
                  label="Project invitations"
                  description="Receive emails when you are invited to join a project."
                />
                <ToggleSwitch
                  checked={notifications.inAppActivity}
                  onChange={(val) => setNotifications((n) => ({ ...n, inAppActivity: val }))}
                  label="In-app activity alerts"
                  description="Show real-time badges and updates inside the workspace."
                />
                <ToggleSwitch
                  checked={notifications.weeklyDigest}
                  onChange={(val) => setNotifications((n) => ({ ...n, weeklyDigest: val }))}
                  label="Weekly activity digest"
                  description="A concise Monday summary of approvals and project revisions."
                />
              </div>

              <div className="flex justify-end">
                <Button variant="primary" size="md" loading={savingNotifications} onClick={handleSaveNotifications}>
                  Save notification settings
                </Button>
              </div>

              <div className="bg-[#141414] border border-[#262626] rounded-[20px] p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-[15px] font-semibold text-white">Recent notifications</h3>
                    <p className="text-[12px] text-[#555]">Latest alerts delivered to your account.</p>
                  </div>
                  {stats.unreadNotifications > 0 && (
                    <Badge className="bg-[#0099ff]/10 text-[#0099ff] border border-[#0099ff]/20">
                      {stats.unreadNotifications} unread
                    </Badge>
                  )}
                </div>

                {!inboxLoaded ? (
                  <div className="h-24 rounded-[12px] bg-[#090909] animate-pulse" />
                ) : recentNotifications.length === 0 ? (
                  <div className="rounded-[12px] bg-[#090909] border border-[#1a1a1a] p-5 text-center">
                    <p className="text-[13px] text-[#555]">You&apos;re all caught up — no notifications yet.</p>
                  </div>
                ) : (
                  <div className="divide-y divide-[#1a1a1a] rounded-[12px] bg-[#090909] border border-[#1a1a1a]">
                    {recentNotifications.map((item) => (
                      <div key={item.id} className="flex items-start justify-between gap-4 px-4 py-3">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            {!item.read && <span className="w-2 h-2 rounded-full bg-[#0099ff] flex-shrink-0" />}
                            <p className="text-[13px] font-medium text-white truncate">{item.title}</p>
                          </div>
                          <p className="text-[12px] text-[#999] mt-0.5">{item.body}</p>
                        </div>
                        {!item.read && (
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => void handleMarkNotificationRead(item.id)}
                          >
                            Mark read
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {section === "security" && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h2 className="text-[17px] font-semibold text-white">Security &amp; Sessions</h2>
                <p className="text-[13px] text-[#555] mt-0.5">
                  Update your password, review your sign-in provider, and manage your session.
                </p>
              </div>

              <form
                onSubmit={handleChangePassword}
                className="bg-[#141414] border border-[#262626] rounded-[20px] p-6 space-y-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Lock size={15} className="text-[#999]" />
                    <h3 className="text-[15px] font-semibold text-white">Change password</h3>
                  </div>
                  <Badge className="bg-[#1c1c1c] text-[#999] border border-[#262626] capitalize">
                    Provider: {authProvider}
                  </Badge>
                </div>

                {authProvider !== "email" && (
                  <p className="text-[12px] text-[#999] bg-[#090909] border border-[#1a1a1a] rounded-[10px] px-3.5 py-2.5">
                    You signed in with <span className="text-white capitalize">{authProvider}</span>. Setting a
                    password below also lets you sign in with your email address.
                  </p>
                )}

                <div className="relative">
                  <Input
                    label="New password"
                    type={showPw ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Minimum 8 characters"
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw((v) => !v)}
                    aria-label={showPw ? "Hide password" : "Show password"}
                    className="absolute right-3 top-8 text-[#555] hover:text-white transition-colors cursor-pointer"
                  >
                    {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>

                <Input
                  label="Confirm new password"
                  type={showPw ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter your new password"
                  autoComplete="new-password"
                />

                <div className="flex justify-end">
                  <Button type="submit" variant="primary" size="md" loading={savingPassword}>
                    Update password
                  </Button>
                </div>
              </form>

              <div className="bg-[#141414] border border-[#262626] rounded-[20px] p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <Monitor size={15} className="text-[#999]" />
                  <h3 className="text-[15px] font-semibold text-white">Active session</h3>
                </div>

                <div className="divide-y divide-[#1a1a1a] rounded-[12px] bg-[#090909] border border-[#1a1a1a]">
                  <div className="flex items-center justify-between px-4 py-3">
                    <span className="text-[13px] text-[#555]">Signed in as</span>
                    <span className="text-[13px] text-white truncate">{user.email}</span>
                  </div>
                  <div className="flex items-center justify-between px-4 py-3">
                    <span className="text-[13px] text-[#555]">Account ID</span>
                    <span className="text-[12px] text-[#999] font-mono">{user.id}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <Button
                    type="button"
                    variant="secondary"
                    size="md"
                    onClick={() => setResetModalOpen(true)}
                  >
                    <RotateCcw size={14} /> Reset preferences
                  </Button>
                  <Button type="button" variant="danger" size="md" onClick={() => void handleSignOut()}>
                    <LogOut size={14} /> Sign out
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <Modal
        open={resetModalOpen}
        onClose={() => setResetModalOpen(false)}
        title="Reset workspace preferences"
        size="sm"
      >
        <p className="text-[14px] text-[#999] leading-relaxed mb-6">
          This restores your workspace, appearance, editor, and notification settings to their defaults. Your
          projects and profile details will not be affected.
        </p>
        <div className="flex justify-end gap-2">
          <Button variant="secondary" size="md" onClick={() => setResetModalOpen(false)}>
            Cancel
          </Button>
          <Button variant="danger" size="md" loading={resettingPrefs} onClick={() => void handleResetPreferences()}>
            Reset to defaults
          </Button>
        </div>
      </Modal>
    </>
  );
}

function SettingsPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    user,
    profile,
    settings,
    stats,
    authProvider,
    emailConfirmedAt,
    isLocalPreview,
    loading,
    error,
    refresh,
    updateAccount,
    logout,
  } = useUser();

  const tabParam = searchParams.get("tab");
  const section: SectionId = isValidSection(tabParam) ? tabParam : "account";

  const switchSection = (next: SectionId) => {
    router.replace(`/settings?tab=${next}`, { scroll: false });
  };

  if (loading) return <SettingsSkeleton />;

  return (
    <div className="min-h-screen bg-[#090909]">
      <AppNav />

      <main className="max-w-[960px] mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-[13px] text-[#555] hover:text-white transition-colors mb-2"
            >
              <ArrowLeft size={14} /> Back to projects
            </Link>
            <h1 className="text-[28px] font-semibold text-white tracking-tight">Settings</h1>
            <p className="text-[14px] text-[#999] mt-1">
              Configure your account, workspace defaults, appearance, and security.
            </p>
          </div>
          {user && (
            <Link href="/profile">
              <Button variant="secondary" size="md">
                <User size={14} /> View profile
              </Button>
            </Link>
          )}
        </div>

        {!user ? (
          <div className="bg-[#141414] border border-[#262626] rounded-[20px] p-8 text-center">
            <h2 className="text-[18px] font-semibold text-white mb-2">
              {error ? "Unable to load settings" : "Sign in required"}
            </h2>
            <p className="text-[14px] text-[#999] max-w-[380px] mx-auto mb-6">
              {error || "Please sign in to manage your BluePrint account and preferences."}
            </p>
            <div className="flex items-center justify-center gap-3">
              <Button variant="secondary" size="md" onClick={() => void refresh()}>
                Retry
              </Button>
              <Link href="/login?redirect=/settings">
                <Button variant="primary" size="md">Sign in</Button>
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {isLocalPreview && (
              <div className="rounded-[14px] bg-[#141414] border border-[#0099ff]/25 px-4 py-3 text-[13px] text-[#999]">
                <span className="text-white font-medium">Local preview mode</span> — Supabase is not configured in{" "}
                <code className="text-[#0099ff]">.env.local</code>. Settings are saved to browser storage.
              </div>
            )}
            <SettingsWorkspaceBody
              key={`${user.id}-${user.updatedAt}-${settings.workspace.slug}-${settings.appearance.theme}`}
              section={section}
              onSwitchSection={switchSection}
              user={user}
              profile={profile}
              settings={settings}
              stats={stats}
              authProvider={authProvider}
              emailConfirmedAt={emailConfirmedAt}
              isLocalPreview={isLocalPreview}
              onUpdateAccount={updateAccount}
              onRefresh={refresh}
              onLogout={logout}
            />
          </div>
        )}
      </main>
    </div>
  );
}

export default function SettingsPage() {
  return (
    <Suspense fallback={<SettingsSkeleton />}>
      <SettingsPageContent />
    </Suspense>
  );
}
