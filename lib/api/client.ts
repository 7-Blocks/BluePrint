import type {
  RecentProjectSummary,
  UpdateMeInput,
  UserProfileDetails,
  UserSettings,
  UserStats,
} from "@/lib/profile-settings";

// Typed client-side wrappers for all backend API routes.

async function apiFetch<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, { ...init, headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) } });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error ?? `Request failed: ${res.status}`);
  }
  return res.json() as Promise<T>;
}

// ─── Auth ─────────────────────────────────────────────────────────────────────

export type DbUser = {
  id: string;
  supabaseId: string;
  fullName: string;
  email: string;
  avatarUrl: string | null;
  createdAt: string;
  updatedAt: string;
};

export type MeResponse = {
  user: DbUser;
  profile: UserProfileDetails;
  settings: UserSettings;
  stats: UserStats;
  recentProjects: RecentProjectSummary[];
  authProvider: string;
  emailConfirmedAt: string | null;
};

export const authApi = {
  me: () => apiFetch<MeResponse>("/api/auth/me"),
  updateMe: (data: UpdateMeInput) =>
    apiFetch<MeResponse>("/api/auth/me", { method: "PATCH", body: JSON.stringify(data) }),
  logout: () => apiFetch<{ success: boolean }>("/api/auth/logout", { method: "POST" }),
};

// ─── Projects ─────────────────────────────────────────────────────────────────

export type ApiProject = {
  id: string;
  name: string;
  description: string;
  projectType: string;
  ownerId: string;
  status: string;
  visibility: string;
  shareId: string;
  lastModifiedBy: string | null;
  createdAt: string;
  updatedAt: string;
  owner: { id: string; fullName: string; avatarUrl: string | null };
  members: ApiMember[];
  nodes: ApiNode[];
  edges: ApiEdge[];
  _count?: { nodes: number; comments: number };
};

export type ApiNode = {
  id: string;
  projectId: string;
  nodeType: string;
  positionX: number;
  positionY: number;
  nodeData: Record<string, unknown>;
};

export type ApiEdge = {
  id: string;
  projectId: string;
  sourceNodeId: string;
  targetNodeId: string;
  edgeData: Record<string, unknown>;
};

export type ApiMember = {
  id: string;
  projectId: string;
  userId: string;
  role: string;
  invitationStatus: string;
  joinedAt: string;
  user: { id: string; fullName: string; email: string; avatarUrl: string | null };
};

export const projectsApi = {
  list: () => apiFetch<{ projects: ApiProject[] }>("/api/projects"),
  get: (id: string) => apiFetch<{ project: ApiProject }>(`/api/projects/${id}`),
  create: (data: { name: string; description?: string; projectType?: string; nodes?: unknown[]; edges?: unknown[] }) =>
    apiFetch<{ project: ApiProject }>("/api/projects", { method: "POST", body: JSON.stringify(data) }),
  update: (id: string, data: Partial<{ name: string; description: string; status: string; visibility: string; nodes: unknown[]; edges: unknown[] }>) =>
    apiFetch<{ project: ApiProject }>(`/api/projects/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
  delete: (id: string) => apiFetch<{ success: boolean }>(`/api/projects/${id}`, { method: "DELETE" }),
};

// ─── Members ──────────────────────────────────────────────────────────────────

export const membersApi = {
  list: (projectId: string) => apiFetch<{ members: ApiMember[] }>(`/api/projects/${projectId}/members`),
  update: (projectId: string, memberId: string, role: string) =>
    apiFetch<{ member: ApiMember }>(`/api/projects/${projectId}/members/${memberId}`, { method: "PATCH", body: JSON.stringify({ role }) }),
  remove: (projectId: string, memberId: string) =>
    apiFetch<{ success: boolean }>(`/api/projects/${projectId}/members/${memberId}`, { method: "DELETE" }),
};

// ─── Invitations ──────────────────────────────────────────────────────────────

export type ApiInvitation = {
  id: string;
  projectId: string;
  invitedEmail: string;
  role: string;
  invitationToken: string;
  expiresAt: string;
  acceptedAt: string | null;
  createdAt: string;
  invitedBy: { id: string; fullName: string };
};

export const invitationsApi = {
  list: (projectId: string) => apiFetch<{ invitations: ApiInvitation[] }>(`/api/projects/${projectId}/invitations`),
  send: (projectId: string, email: string, role: string) =>
    apiFetch<{ invitation: ApiInvitation; inviteUrl: string; emailSent: boolean }>(`/api/projects/${projectId}/invitations`, { method: "POST", body: JSON.stringify({ email, role }) }),
  revoke: (invitationId: string) =>
    apiFetch<{ success: boolean }>(`/api/project-invitations/${invitationId}/revoke`, { method: "POST" }),
  get: (token: string) =>
    apiFetch<{ invitation: ApiInvitation & { project: { id: string; name: string; description: string }; invitedBy: { fullName: string; avatarUrl: string | null } } }>(`/api/invitations/${token}`),
  accept: (token: string) =>
    apiFetch<{ projectId: string }>(`/api/invitations/${token}/accept`, { method: "POST" }),
};

// ─── Revisions ────────────────────────────────────────────────────────────────

export type ApiRevision = {
  id: string;
  projectId: string;
  revisionNumber: number;
  snapshot: unknown;
  description: string;
  createdAt: string;
  createdBy: { id: string; fullName: string; avatarUrl: string | null };
};

export const revisionsApi = {
  list: (projectId: string) => apiFetch<{ revisions: ApiRevision[] }>(`/api/projects/${projectId}/revisions`),
  create: (projectId: string, snapshot: unknown, description?: string) =>
    apiFetch<{ revision: ApiRevision }>(`/api/projects/${projectId}/revisions`, { method: "POST", body: JSON.stringify({ snapshot, description }) }),
  restore: (projectId: string, revisionId: string) =>
    apiFetch<{ success: boolean; revisionNumber: number }>(`/api/projects/${projectId}/revisions/${revisionId}/restore`, { method: "POST" }),
};

// ─── Comments ─────────────────────────────────────────────────────────────────

export type ApiComment = {
  id: string;
  projectId: string;
  nodeId: string | null;
  content: string;
  resolved: boolean;
  createdAt: string;
  author: { id: string; fullName: string; avatarUrl: string | null };
  replies: ApiCommentReply[];
};

export type ApiCommentReply = {
  id: string;
  commentId: string;
  content: string;
  createdAt: string;
  author: { id: string; fullName: string; avatarUrl: string | null };
};

export const commentsApi = {
  list: (projectId: string) => apiFetch<{ comments: ApiComment[] }>(`/api/projects/${projectId}/comments`),
  create: (projectId: string, content: string, nodeId?: string) =>
    apiFetch<{ comment: ApiComment }>(`/api/projects/${projectId}/comments`, { method: "POST", body: JSON.stringify({ content, nodeId }) }),
  update: (commentId: string, data: { content?: string; resolved?: boolean }) =>
    apiFetch<{ comment: ApiComment }>(`/api/comments/${commentId}`, { method: "PATCH", body: JSON.stringify(data) }),
  delete: (commentId: string) =>
    apiFetch<{ success: boolean }>(`/api/comments/${commentId}`, { method: "DELETE" }),
  reply: (commentId: string, content: string) =>
    apiFetch<{ reply: ApiCommentReply }>(`/api/comments/${commentId}/replies`, { method: "POST", body: JSON.stringify({ content }) }),
  toggleResolve: (commentId: string) =>
    apiFetch<{ comment: ApiComment }>(`/api/comments/${commentId}/resolve`, { method: "POST" }),
};

// ─── Activity ─────────────────────────────────────────────────────────────────

export type ApiActivityLog = {
  id: string;
  projectId: string;
  userId: string;
  action: string;
  entityType: string | null;
  entityId: string | null;
  metadata: Record<string, unknown>;
  createdAt: string;
  user: { id: string; fullName: string; avatarUrl: string | null };
};

export const activityApi = {
  list: (projectId: string, page = 1, limit = 50) =>
    apiFetch<{ logs: ApiActivityLog[]; total: number; page: number; limit: number }>(`/api/projects/${projectId}/activity?page=${page}&limit=${limit}`),
};

// ─── Notifications ────────────────────────────────────────────────────────────

export type ApiNotification = {
  id: string;
  userId: string;
  projectId: string | null;
  type: string;
  title: string;
  body: string;
  read: boolean;
  metadata: Record<string, unknown>;
  createdAt: string;
};

export const notificationsApi = {
  list: () => apiFetch<{ notifications: ApiNotification[] }>("/api/notifications"),
  markRead: (id: string) =>
    apiFetch<{ notification: ApiNotification }>(`/api/notifications/${id}/read`, { method: "PATCH" }),
};
