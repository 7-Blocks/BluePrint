"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { FolderOpen, Settings, User, LogOut, ChevronDown, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { BrandLogo } from "@/components/ui/brand-logo";
import { UserAvatar } from "@/components/ui/user-avatar";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { useUser } from "@/lib/api/use-user";

export function AppNav() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useUser();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    setMenuOpen(false);
    await logout();
    router.push("/");
    router.refresh();
  };

  return (
    <nav className="h-14 bg-canvas border-b border-hairline-soft flex items-center px-4 sm:px-6 gap-3 sm:gap-4 sticky top-0 z-40">
      <Link href="/" className="flex items-center mr-2 sm:mr-4">
        <BrandLogo size="md" eager />
      </Link>

      <div className="flex items-center gap-1">
        <Link
          href="/projects"
          className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-full text-[13px] font-medium transition-colors",
            pathname.startsWith("/projects")
              ? "bg-surface-1 text-ink"
              : "text-ink-subtle hover:text-ink hover:bg-surface-1"
          )}
        >
          <FolderOpen size={14} />
          Projects
        </Link>
      </div>

      <div className="flex-1" />

      <ThemeToggle />

      <Link href="/projects/new">
        <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-ink text-canvas text-[13px] font-medium hover:bg-ink/90 transition-colors cursor-pointer">
          <Plus size={14} />
          <span className="hidden xs:inline sm:inline">New project</span>
        </button>
      </Link>

      <div className="relative">
        <button
          className="flex items-center gap-2 px-2 py-1.5 rounded-full hover:bg-surface-1 transition-colors cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label="User menu"
        >
          <UserAvatar name={user?.fullName} email={user?.email} avatarUrl={user?.avatarUrl} size="sm" />
          <span className="text-[13px] text-ink-muted hidden sm:block max-w-[140px] truncate">
            {user?.fullName || "Account"}
          </span>
          <ChevronDown size={12} className="text-ink-subtle" />
        </button>

        {menuOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setMenuOpen(false)} />
            <div className="absolute right-0 top-full mt-2 w-56 bg-surface-1 border border-hairline rounded-[15px] overflow-hidden z-50 shadow-xl">
              <div className="px-4 py-3 border-b border-hairline-soft">
                <p className="text-[13px] font-medium text-ink truncate">{user?.fullName || "Account"}</p>
                <p className="text-[12px] text-ink-subtle truncate">{user?.email || "Signed in"}</p>
              </div>
              <div className="p-1">
                <Link
                  href="/profile"
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "w-full flex items-center gap-2.5 px-3 py-2 rounded-[8px] text-[13px] transition-colors",
                    pathname.startsWith("/profile")
                      ? "bg-surface-2 text-ink"
                      : "text-ink-muted hover:text-ink hover:bg-surface-2"
                  )}
                >
                  <User size={14} /> Profile
                </Link>
                <Link
                  href="/settings"
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "w-full flex items-center gap-2.5 px-3 py-2 rounded-[8px] text-[13px] transition-colors",
                    pathname.startsWith("/settings")
                      ? "bg-surface-2 text-ink"
                      : "text-ink-muted hover:text-ink hover:bg-surface-2"
                  )}
                >
                  <Settings size={14} /> Settings
                </Link>
                <div className="h-px bg-hairline-soft my-1" />
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-[8px] text-[13px] text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                >
                  <LogOut size={14} /> Sign out
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </nav>
  );
}
