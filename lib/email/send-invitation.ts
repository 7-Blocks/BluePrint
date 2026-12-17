type InvitationEmailInput = {
  to: string;
  projectName: string;
  inviterName: string;
  role: string;
  inviteUrl: string;
};

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[char]!);
}

export async function sendInvitationEmail(input: InvitationEmailInput): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!apiKey || !from) return false;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [input.to],
      subject: `${input.inviterName} invited you to ${input.projectName} on Blueprint`,
      text: `${input.inviterName} invited you to join ${input.projectName} as ${input.role}. Accept the invitation: ${input.inviteUrl}`,
      html: `<p>${escapeHtml(input.inviterName)} invited you to collaborate on <strong>${escapeHtml(input.projectName)}</strong> as a ${escapeHtml(input.role)}.</p><p><a href="${escapeHtml(input.inviteUrl)}">Accept invitation</a></p>`,
    }),
  });

  if (!response.ok) {
    const error = await response.text().catch(() => "");
    console.error("[email] invitation delivery failed", response.status, error.slice(0, 500));
    return false;
  }
  return true;
}
