"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const supabase = createClient();
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      if (resetError) setError(resetError.message);
      else setMessage("If an account exists for that email, a password reset link is on its way.");
    } catch {
      setError("Unable to request a reset link. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return <main className="min-h-screen bg-[#090909] flex items-center justify-center px-6"><section className="w-full max-w-md rounded-2xl border border-[#262626] bg-[#111] p-8">
    <Link href="/login" className="inline-flex items-center gap-2 text-sm text-[#777] hover:text-white"><ArrowLeft size={14} /> Back to sign in</Link>
    <h1 className="mt-8 text-2xl font-semibold text-white">Reset your password</h1>
    <p className="mt-2 text-sm text-[#888]">We’ll send a secure reset link to your email.</p>
    <form className="mt-6 space-y-4" onSubmit={submit}><Input label="Email address" type="email" required autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} />
      {message && <p className="text-sm text-green-400">{message}</p>}{error && <p className="text-sm text-red-400">{error}</p>}
      <Button className="w-full" variant="primary" size="lg" loading={loading}>Send reset link</Button>
    </form>
  </section></main>;
}
