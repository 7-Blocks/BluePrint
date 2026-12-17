"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

type Invitation = {
  role: string;
  invitedEmail: string;
  project: { id: string; name: string; description: string };
  invitedBy: { fullName: string; avatarUrl: string | null };
};

export default function InvitationPage() {
  const params = useParams<{ token: string }>();
  const router = useRouter();
  const [invitation, setInvitation] = useState<Invitation | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch(`/api/invitations/${params.token}`)
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Invitation is unavailable");
        setInvitation(data.invitation);
      })
      .catch((cause: unknown) => setError(cause instanceof Error ? cause.message : "Invitation is unavailable"));
  }, [params.token]);

  const accept = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/invitations/${params.token}/accept`, { method: "POST" });
      const data = await response.json();
      if (response.status === 401) {
        router.push(`/login?redirect=${encodeURIComponent(`/invitations/${params.token}`)}`);
        return;
      }
      if (!response.ok) throw new Error(data.error || "Could not accept invitation");
      router.push(`/projects/${data.projectId}/editor`);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not accept invitation");
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#090909] flex items-center justify-center px-6">
      <section className="w-full max-w-md rounded-2xl border border-[#262626] bg-[#111] p-8">
        <Link href="/projects" className="inline-flex items-center gap-2 text-sm text-[#777] hover:text-white"><ArrowLeft size={14} /> Projects</Link>
        <div className="mt-8 mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#6a4cf5]/15 text-[#9a86ff]"><Users size={21} /></div>
        <h1 className="text-2xl font-semibold text-white">Project invitation</h1>
        {error ? <p className="mt-4 text-sm text-red-400">{error}</p> : invitation ? (
          <>
            <p className="mt-3 text-sm leading-6 text-[#999]"><span className="text-white">{invitation.invitedBy.fullName}</span> invited you to collaborate on <span className="text-white">{invitation.project.name}</span> as a {invitation.role}.</p>
            <p className="mt-2 text-xs text-[#666]">This invitation is for {invitation.invitedEmail}.</p>
            <Button className="mt-6 w-full" variant="primary" size="lg" loading={loading} onClick={accept}>Accept invitation</Button>
          </>
        ) : <p className="mt-4 text-sm text-[#777]">Loading invitation…</p>}
      </section>
    </main>
  );
}
