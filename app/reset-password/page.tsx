"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (password.length < 8) { setError("Use at least 8 characters."); return; }
    setLoading(true);
    setError("");
    try {
      const supabase = createClient();
      const { error: updateError } = await supabase.auth.updateUser({ password });
      if (updateError) setError(updateError.message);
      else setMessage("Your password has been changed. You can sign in with it now.");
    } catch {
      setError("Unable to update your password. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return <main className="min-h-screen bg-[#090909] flex items-center justify-center px-6"><section className="w-full max-w-md rounded-2xl border border-[#262626] bg-[#111] p-8">
    <Link href="/login" className="inline-flex items-center gap-2 text-sm text-[#777] hover:text-white"><ArrowLeft size={14} /> Back to sign in</Link>
    <h1 className="mt-8 text-2xl font-semibold text-white">Choose a new password</h1>
    <form className="mt-6 space-y-4" onSubmit={submit}><Input label="New password" type="password" required minLength={8} autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} />
      {message && <p className="text-sm text-green-400">{message}</p>}{error && <p className="text-sm text-red-400">{error}</p>}
      <Button className="w-full" variant="primary" size="lg" loading={loading}>Update password</Button>
    </form>
  </section></main>;
}
