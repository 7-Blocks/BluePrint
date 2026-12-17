export type InvitationCheck = {
  acceptedAt?: Date | string | null;
  expiresAt: Date | string;
  invitedEmail: string;
};

export type InvitationBlock = "accepted" | "expired" | "email_mismatch";

export function invitationBlockReason(
  invitation: InvitationCheck,
  userEmail: string,
  now: Date = new Date(),
): InvitationBlock | null {
  if (invitation.acceptedAt) return "accepted";
  const expiresAt = invitation.expiresAt instanceof Date ? invitation.expiresAt : new Date(invitation.expiresAt);
  if (expiresAt.getTime() < now.getTime()) return "expired";
  if (invitation.invitedEmail.trim().toLowerCase() !== userEmail.trim().toLowerCase()) return "email_mismatch";
  return null;
}
