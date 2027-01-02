"use client";
import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, EyeOff, ArrowLeft, Lightbulb, ListChecks, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BrandLogo } from "@/components/ui/brand-logo";
import { createClient } from "@/lib/supabase/client";
import { safeRedirectPath } from "@/lib/auth/redirect";
import { toast } from "sonner";

const FEATURES = [
  {
    icon: Lightbulb,
    title: "Describe Your Idea",
    description: "Start with a sentence about what you want to build.",
  },
  {
    icon: ListChecks,
    title: "Structure Your Requirements",
    description: "Blueprint shapes your idea into clear, organised scope.",
  },
  {
    icon: FileText,
    title: "Build Your Project Blueprint",
    description: "Share a plan your team can review and build from.",
  },
] as const;

function LoginPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = safeRedirectPath(searchParams.get("redirect"));
  const callbackError = searchParams.get("error");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const validate = () => {
    const e: typeof errors = {};
    if (!email) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = "Enter a valid email";
    if (!password) e.password = "Password is required";
    else if (password.length < 6) e.password = "Password must be at least 6 characters";
    setErrors(e);
    return !Object.keys(e).length;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        toast.error(error.message);
        return;
      }
      toast.success("Welcome back!");
      router.push(redirect);
      router.refresh();
    } catch {
      toast.error("Unable to sign in. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setGoogleLoading(true);
    try {
      const supabase = createClient();
      const callbackUrl = new URL("/api/auth/callback", window.location.origin);
      callbackUrl.searchParams.set("next", redirect);
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: callbackUrl.toString(),
        },
      });
      if (error) toast.error(error.message);
    } catch {
      toast.error("Unable to start Google sign-in. Check your connection and try again.");
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-canvas px-4 py-4 text-ink sm:px-6 sm:py-6 lg:px-8 lg:py-8">
      <div className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col overflow-hidden rounded-[24px] border border-hairline bg-surface-1 shadow-[0_30px_90px_-40px_rgba(0,0,0,0.65)] lg:flex-row lg:rounded-[28px]">
        <section className="auth-brand-panel relative flex w-full flex-col justify-between overflow-hidden px-7 py-8 sm:px-10 sm:py-10 lg:w-[57%] lg:shrink-0 lg:px-14 lg:py-14">
          <div aria-hidden="true" className="auth-brand-orb pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div aria-hidden="true" className="auth-brand-orb-slow pointer-events-none absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-[#0099ff]/25 blur-3xl" />

          <div className="relative z-10">
            <BrandLogo size="md" eager textClassName="text-[17px] text-[#ffffff]" />
          </div>

          <div className="relative z-10 my-10 max-w-[540px] lg:my-12">
            <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tight text-[#ffffff] sm:text-[36px] lg:text-[44px]">
              Turn Your Ideas Into Clear Project Plans.
            </h1>
            <p className="mt-4 text-[15px] leading-relaxed text-[#ffffff]/75 sm:text-[16px]">
              Blueprint turns rough concepts into structured requirements and a clear, shareable project blueprint — so your team can start building with confidence.
            </p>
          </div>

          <div className="relative z-10 flex flex-col gap-3">
            {FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-sm transition-colors duration-200 hover:bg-white/25"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 text-[#ffffff]">
                  <feature.icon size={17} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[14px] font-medium text-[#ffffff]">{feature.title}</p>
                  <p className="mt-0.5 text-[12px] leading-snug text-[#ffffff]/70">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="flex w-full flex-1 flex-col justify-center bg-surface-1 px-6 py-10 sm:px-10 lg:px-12 lg:py-14 xl:px-16">
          <div className="mx-auto w-full max-w-[400px]">
            <Link href="/" className="mb-8 inline-flex items-center gap-2 text-[13px] text-ink-subtle transition-colors hover:text-ink">
              <ArrowLeft size={14} /> Back to home
            </Link>
            <h2 className="text-[26px] font-semibold tracking-tight text-ink">Welcome Back</h2>
            <p className="mt-1.5 text-[15px] text-ink-muted">Sign in to your Blueprint workspace.</p>
            {callbackError && (
              <p role="alert" className="mt-5 rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-[13px] text-red-500">
                {callbackError === "profile_sync_failed" ? "Your account was authenticated, but its profile could not be loaded. Please try again later." : "Sign-in could not be completed. Please try again."}
              </p>
            )}
            <button
              type="button"
              onClick={handleGoogle}
              disabled={googleLoading}
              className="mt-7 flex h-11 w-full items-center justify-center gap-3 rounded-full border border-hairline bg-surface-2 text-[14px] font-medium text-ink transition-colors duration-150 hover:bg-canvas disabled:cursor-not-allowed disabled:opacity-50"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/>
                <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z" fill="#34A853"/>
                <path d="M3.964 10.71A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 000 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/>
                <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
              </svg>
              {googleLoading ? "Redirecting..." : "Continue with Google"}
            </button>
            <div className="my-5 flex items-center gap-3">
              <div className="h-px flex-1 bg-hairline" />
              <span className="text-[12px] text-ink-subtle">or</span>
              <div className="h-px flex-1 bg-hairline" />
            </div>
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <Input label="Email" type="email" placeholder="you@company.com" value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} autoComplete="email" className="bg-surface-2" />
              <div className="relative">
                <Input label="Password" type={showPw ? "text" : "password"} placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} error={errors.password} autoComplete="current-password" className="bg-surface-2 pr-11" />
                <button type="button" className="absolute right-3 top-8 text-ink-subtle transition-colors hover:text-ink" onClick={() => setShowPw(!showPw)} aria-label={showPw ? "Hide password" : "Show password"}>
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <div className="flex items-center justify-end">
                <Link href="/forgot-password" className="text-[13px] text-[#0099ff] hover:underline">Forgot password?</Link>
              </div>
              <Button type="submit" variant="primary" size="lg" loading={loading} className="mt-2 h-11 w-full">Sign In</Button>
            </form>
            <p className="mt-6 text-center text-[14px] text-ink-muted">
              Don&apos;t have an account?{" "}
              <Link href="/signup" className="text-[#0099ff] hover:underline">Create one</Link>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return <Suspense fallback={<div className="min-h-screen bg-canvas" />}><LoginPageContent /></Suspense>;
}
