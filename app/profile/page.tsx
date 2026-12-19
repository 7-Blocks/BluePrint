"use client";
import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  Calendar,
  Check,
  ExternalLink,
  FolderOpen,
  GitBranch,
  Globe,
  MapPin,
  Pencil,
  Settings,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { AppNav } from "@/components/navigation/app-nav";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Badge, StatusBadge } from "@/components/ui/badge";
import { UserAvatar } from "@/components/ui/user-avatar";
import { useUser } from "@/lib/api/use-user";
import {
  ACCOUNT_TYPES,
  isSafeHttpUrl,
  type AccountType,
} from "@/lib/profile-settings";
import { cn } from "@/lib/utils";
import type { ProjectStatus } from "@/types";
import { toast } from "sonner";

const ACCOUNT_TYPE_LABELS: Record<AccountType, { label: string; desc: string }> = {
  freelancer: { label: "Freelancer", desc: "Independent developer or designer" },
  agency: { label: "Agency", desc: "Team of developers or designers" },
  developer: { label: "Developer", desc: "In-house or employed developer" },
  other: { label: "Other", desc: "Product builder or stakeholder" },
};

const PROJECT_TYPE_LABELS: Record<string, string> = {
  website: "Website",
  "web-app": "Web App",
  "mobile-app": "Mobile App",
  ecommerce: "E-commerce",
  saas: "SaaS",
  other: "Other",
};

function formatDate(iso?: string | null): string {
  if (!iso) return "—";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function normalizeStatus(status: string): ProjectStatus {
  if (status === "in-review" || status === "approved") return status;
  return "draft";
}

export default function ProfilePage() {
  const {
    user,
    profile,
    stats,
    recentProjects,
    emailConfirmedAt,
    isLocalPreview,
    loading,
    error,
    refresh,
    updateAccount,
  } = useUser();

  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const [fullName, setFullName] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [accountType, setAccountType] = useState<AccountType>("freelancer");
  const [roleTitle, setRoleTitle] = useState("");
  const [organization, setOrganization] = useState("");
  const [location, setLocation] = useState("");
  const [website, setWebsite] = useState("");
  const [bio, setBio] = useState("");

  const startEditing = () => {
    if (!user) return;
    setFullName(user.fullName || "");
    setAvatarUrl(user.avatarUrl || "");
    setAccountType(profile.accountType);
    setRoleTitle(profile.roleTitle);
    setOrganization(profile.organization);
    setLocation(profile.location);
    setWebsite(profile.website);
    setBio(profile.bio);
    setFormErrors({});
    setEditing(true);
  };

  const cancelEditing = () => {
    setFormErrors({});
    setEditing(false);
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!fullName.trim()) {
      nextErrors.fullName = "Full name is required";
    } else if (fullName.trim().length > 80) {
      nextErrors.fullName = "Full name must be 80 characters or fewer";
    }

    if (avatarUrl.trim() && !isSafeHttpUrl(avatarUrl)) {
      nextErrors.avatarUrl = "Avatar URL must start with http:// or https://";
    }

    if (website.trim() && !isSafeHttpUrl(website)) {
      nextErrors.website = "Website must start with http:// or https://";
    }

    if (bio.trim().length > 300) {
      nextErrors.bio = "Bio must be 300 characters or fewer";
    }

    setFormErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSave = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!validate()) return;

    setSaving(true);
    try {
      await updateAccount({
        fullName: fullName.trim(),
        avatarUrl: avatarUrl.trim() || null,
        profile: {
          accountType,
          roleTitle: roleTitle.trim(),
          organization: organization.trim(),
          location: location.trim(),
          website: website.trim(),
          bio: bio.trim(),
        },
      });
      setEditing(false);
      toast.success("Profile updated");
    } catch (cause) {
      toast.error(cause instanceof Error ? cause.message : "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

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
            <h1 className="text-[28px] font-semibold text-white tracking-tight">Profile</h1>
            <p className="text-[14px] text-[#999] mt-1">
              Manage your public identity and collaborator details.
            </p>
          </div>
          <Link href="/settings">
            <Button variant="secondary" size="md">
              <Settings size={14} /> Account settings
            </Button>
          </Link>
        </div>

        {loading ? (
          <div className="space-y-6">
            <div className="h-72 bg-[#141414] border border-[#262626] rounded-[20px] animate-pulse" />
            <div className="grid sm:grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-24 bg-[#141414] border border-[#262626] rounded-[20px] animate-pulse" />
              ))}
            </div>
            <div className="h-56 bg-[#141414] border border-[#262626] rounded-[20px] animate-pulse" />
          </div>
        ) : !user ? (
          <div className="bg-[#141414] border border-[#262626] rounded-[20px] p-8 text-center">
            <h2 className="text-[18px] font-semibold text-white mb-2">
              {error ? "Could not load your profile" : "Sign in required"}
            </h2>
            <p className="text-[14px] text-[#999] max-w-[380px] mx-auto mb-6">
              {error || "Please sign in to view and customize your BluePrint profile."}
            </p>
            <div className="flex items-center justify-center gap-3">
              <Button variant="secondary" size="md" onClick={() => void refresh()}>
                Retry
              </Button>
              <Link href="/login?redirect=/profile">
                <Button variant="primary" size="md">Sign in</Button>
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {isLocalPreview && (
              <div className="rounded-[14px] bg-[#141414] border border-[#0099ff]/25 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[13px]">
                <p className="text-[#999]">
                  <span className="text-white font-medium">Local preview mode</span> — Supabase is not configured in{" "}
                  <code className="text-[#0099ff]">.env.local</code>. Edits are saved to browser storage.
                </p>
              </div>
            )}

            {/* Identity Card */}
            <section className="bg-[#141414] border border-[#262626] rounded-[20px] overflow-hidden">
              <div className="h-24 bg-gradient-to-r from-[#6a4cf5]/30 via-[#0099ff]/20 to-[#d44df0]/25 border-b border-[#262626]" />

              <div className="px-6 sm:px-8 pb-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-10 mb-6">
                  <div className="flex flex-col sm:flex-row sm:items-end gap-4">
                    <div className="p-1 rounded-full bg-[#141414] w-fit">
                      <UserAvatar
                        name={editing ? fullName : user.fullName}
                        email={user.email}
                        avatarUrl={editing ? avatarUrl : user.avatarUrl}
                        size="xl"
                      />
                    </div>
                    <div className="pb-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-[20px] font-semibold text-white tracking-tight">
                          {user.fullName || "BluePrint User"}
                        </h2>
                        <Badge className="bg-[#1c1c1c] text-[#999] border border-[#262626] capitalize">
                          {ACCOUNT_TYPE_LABELS[profile.accountType].label}
                        </Badge>
                        {emailConfirmedAt && (
                          <Badge className="bg-[#22c55e]/10 text-[#22c55e] border border-[#22c55e]/20">
                            <Check size={11} /> Verified
                          </Badge>
                        )}
                      </div>
                      <p className="text-[13px] text-[#999] mt-0.5">
                        {profile.roleTitle
                          ? `${profile.roleTitle}${profile.organization ? ` · ${profile.organization}` : ""}`
                          : user.email}
                      </p>
                    </div>
                  </div>

                  {!editing ? (
                    <Button
                      variant="secondary"
                      size="md"
                      onClick={startEditing}
                      className="self-start sm:self-auto"
                    >
                      <Pencil size={14} /> Edit profile
                    </Button>
                  ) : (
                    <Button
                      variant="ghost"
                      size="md"
                      onClick={cancelEditing}
                      className="self-start sm:self-auto"
                    >
                      <X size={14} /> Cancel
                    </Button>
                  )}
                </div>

                {editing ? (
                  <form onSubmit={handleSave} className="space-y-5 pt-2 border-t border-[#1a1a1a]" noValidate>
                    <div className="grid sm:grid-cols-2 gap-4 pt-4">
                      <Input
                        label="Full name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        error={formErrors.fullName}
                        placeholder="Alex Rivera"
                        required
                      />
                      <div className="flex flex-col gap-1.5">
                        <div className="flex items-end gap-2">
                          <div className="flex-1">
                            <Input
                              label="Avatar URL"
                              type="url"
                              value={avatarUrl}
                              onChange={(e) => setAvatarUrl(e.target.value)}
                              error={formErrors.avatarUrl}
                              placeholder="https://example.com/avatar.png"
                            />
                          </div>
                          {avatarUrl && (
                            <Button
                              type="button"
                              variant="ghost"
                              size="md"
                              onClick={() => setAvatarUrl("")}
                              className="mb-0.5"
                            >
                              Clear
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>

                    <div>
                      <p className="text-[13px] font-medium text-[#999] mb-2">Account type</p>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {ACCOUNT_TYPES.map((typeId) => {
                          const item = ACCOUNT_TYPE_LABELS[typeId];
                          const active = accountType === typeId;
                          return (
                            <button
                              key={typeId}
                              type="button"
                              onClick={() => setAccountType(typeId)}
                              className={cn(
                                "flex flex-col items-start p-3 rounded-[10px] border text-left transition-all cursor-pointer",
                                active
                                  ? "bg-[#1c1c1c] border-[#0099ff]/40 ring-1 ring-[#0099ff]/20"
                                  : "bg-[#090909] border-[#262626] hover:border-[#333]"
                              )}
                            >
                              <div className="flex items-center justify-between w-full mb-0.5">
                                <span className="text-[13px] font-medium text-white">{item.label}</span>
                                {active && <Check size={12} className="text-[#0099ff]" />}
                              </div>
                              <span className="text-[11px] text-[#555] line-clamp-1">{item.desc}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <Input
                        label="Role / Title"
                        value={roleTitle}
                        onChange={(e) => setRoleTitle(e.target.value)}
                        placeholder="e.g. Product Architect"
                      />
                      <Input
                        label="Organization"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="e.g. 7Blocks Studio"
                      />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <Input
                        label="Location"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="e.g. Bengaluru, India"
                      />
                      <Input
                        label="Website"
                        type="url"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                        error={formErrors.website}
                        placeholder="https://yourstudio.com"
                      />
                    </div>

                    <Textarea
                      label="Bio"
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      error={formErrors.bio}
                      rows={3}
                      maxLength={300}
                      placeholder="Share what you build and how you collaborate with teams..."
                      hint={`${bio.length}/300 characters`}
                    />

                    <div className="rounded-[12px] bg-[#090909] border border-[#1a1a1a] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <p className="text-[12px] text-[#555]">Email address</p>
                        <p className="text-[13px] text-white">{user.email}</p>
                      </div>
                      <Link href="/settings?tab=account" className="text-[13px] text-[#0099ff] hover:underline">
                        Change email in Settings
                      </Link>
                    </div>

                    <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
                      <Button type="button" variant="secondary" size="md" onClick={cancelEditing}>
                        Cancel
                      </Button>
                      <Button type="submit" variant="primary" size="md" loading={saving}>
                        Save changes
                      </Button>
                    </div>
                  </form>
                ) : (
                  <div className="space-y-6 pt-2 border-t border-[#1a1a1a]">
                    {profile.bio && (
                      <p className="text-[14px] text-[#999] leading-relaxed pt-3">{profile.bio}</p>
                    )}

                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[#999] pt-1">
                      {profile.organization && (
                        <span className="inline-flex items-center gap-1.5">
                          <Building2 size={14} className="text-[#555]" />
                          {profile.organization}
                        </span>
                      )}
                      {profile.location && (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin size={14} className="text-[#555]" />
                          {profile.location}
                        </span>
                      )}
                      {profile.website && isSafeHttpUrl(profile.website) && (
                        <a
                          href={profile.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[#0099ff] hover:underline"
                        >
                          <Globe size={14} />
                          {profile.website.replace(/^https?:\/\//, "")}
                          <ExternalLink size={11} />
                        </a>
                      )}
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar size={14} className="text-[#555]" />
                        Member since {formatDate(user.createdAt)}
                      </span>
                    </div>

                    <div className="divide-y divide-[#1a1a1a] rounded-[14px] bg-[#090909] border border-[#1a1a1a]">
                      {[
                        { label: "Full name", value: user.fullName || "—" },
                        { label: "Email", value: user.email },
                        { label: "Account type", value: ACCOUNT_TYPE_LABELS[profile.accountType].label },
                        { label: "Role / Title", value: profile.roleTitle || "—" },
                        { label: "Organization", value: profile.organization || "—" },
                      ].map(({ label, value }) => (
                        <div key={label} className="flex items-center justify-between gap-4 px-4 py-3">
                          <span className="text-[13px] text-[#555]">{label}</span>
                          <span className="text-[13px] text-white text-right truncate">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </section>

            {/* Workspace Stats */}
            <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                {
                  label: "Owned projects",
                  value: stats.ownedProjects,
                  icon: FolderOpen,
                  accent: "text-[#0099ff]",
                },
                {
                  label: "Collaborations",
                  value: stats.collaborations,
                  icon: Users,
                  accent: "text-[#6a4cf5]",
                },
                {
                  label: "Saved revisions",
                  value: stats.revisions,
                  icon: GitBranch,
                  accent: "text-[#22c55e]",
                },
              ].map(({ label, value, icon: Icon, accent }) => (
                <div
                  key={label}
                  className="bg-[#141414] border border-[#262626] rounded-[20px] p-5 flex items-center justify-between"
                >
                  <div>
                    <p className="text-[13px] text-[#999]">{label}</p>
                    <p className="text-[26px] font-semibold text-white tracking-tight mt-1">{value}</p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-[#1c1c1c] border border-[#262626] flex items-center justify-center">
                    <Icon size={17} className={accent} />
                  </div>
                </div>
              ))}
            </section>

            {/* Recent Projects */}
            <section className="bg-[#141414] border border-[#262626] rounded-[20px] p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-[16px] font-semibold text-white">Recent projects</h2>
                  <p className="text-[13px] text-[#555]">Jump back into your active project blueprints.</p>
                </div>
                <Link href="/projects" className="text-[13px] text-[#0099ff] hover:underline">
                  View all
                </Link>
              </div>

              {recentProjects.length === 0 ? (
                <div className="rounded-[14px] bg-[#090909] border border-[#1a1a1a] p-6 text-center">
                  <Sparkles size={20} className="text-[#555] mx-auto mb-2" />
                  <p className="text-[14px] text-white font-medium mb-1">No projects yet</p>
                  <p className="text-[13px] text-[#555] mb-4">
                    Start mapping your first project architecture.
                  </p>
                  <Link href="/projects/new">
                    <Button variant="primary" size="sm">Create project</Button>
                  </Link>
                </div>
              ) : (
                <div className="divide-y divide-[#1a1a1a] rounded-[14px] bg-[#090909] border border-[#1a1a1a]">
                  {recentProjects.map((project) => (
                    <Link
                      key={project.id}
                      href={`/projects/${project.id}/editor`}
                      className="flex items-center justify-between gap-4 px-4 py-3.5 hover:bg-[#141414] transition-colors first:rounded-t-[14px] last:rounded-b-[14px]"
                    >
                      <div className="min-w-0">
                        <p className="text-[14px] font-medium text-white truncate">{project.name}</p>
                        <p className="text-[12px] text-[#555] mt-0.5">
                          {PROJECT_TYPE_LABELS[project.projectType] || project.projectType} · Updated{" "}
                          {formatDate(project.updatedAt)}
                        </p>
                      </div>
                      <StatusBadge status={normalizeStatus(project.status)} />
                    </Link>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
