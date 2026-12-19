"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { FolderOpen, Settings, User, LogOut, ChevronDown, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { BrandLogo } from "@/components/ui/brand-logo";
import { UserAvatar } from "@/components/ui/user-avatar";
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
    <nav className="h-14 bg-[#090909] border-b border-[#1a1a1a] flex items-center px-4 sm:px-6 gap-3 sm:gap-4 sticky top-0 z-40">
      <Link href="/" className="flex items-center mr-2 sm:mr-4">
        <BrandLogo size="md" eager />
      </Link>

      <div className="flex items-center gap-1">
        <Link
          href="/projects"
          className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-full text-[13px] font-medium transition-colors",
            pathname.startsWith("/projects")
              ? "bg-[#141414] text-white"
              : "text-[#555] hover:text-white hover:bg-[#141414]"
          )}
        >
          <FolderOpen size={14} />
          Projects
        </Link>
      </div>

      <div className="flex-1" />

      <Link href="/projects/new">
        <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-black text-[13px] font-medium hover:bg-white/90 transition-colors cursor-pointer">
          <Plus size={14} />
          <span className="hidden xs:inline sm:inline">New project</span>
        </button>
      </Link>

      <div className="relative">
        <button
          className="flex items-center gap-2 px-2 py-1.5 rounded-full hover:bg-[#141414] transition-colors cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label="User menu"
        >
          <UserAvatar name={user?.fullName} email={user?.email} avatarUrl={user?.avatarUrl} size="sm" />
          <span className="text-[13px] text-[#999] hidden sm:block max-w-[140px] truncate">
            {user?.fullName || "Account"}
          </span>
          <ChevronDown size={12} className="text-[#555]" />
        </button>

        {menuOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setMenuOpen(false)} />
            <div className="absolute right-0 top-full mt-2 w-56 bg-[#141414] border border-[#262626] rounded-[15px] overflow-hidden z-50 shadow-xl">
              <div className="px-4 py-3 border-b border-[#1a1a1a]">
                <p className="text-[13px] font-medium text-white truncate">{user?.fullName || "Account"}</p>
                <p className="text-[12px] text-[#555] truncate">{user?.email || "Signed in"}</p>
              </div>
              <div className="p-1">
                <Link
                  href="/profile"
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "w-full flex items-center gap-2.5 px-3 py-2 rounded-[8px] text-[13px] transition-colors",
                    pathname.startsWith("/profile")
                      ? "bg-[#1c1c1c] text-white"
                      : "text-[#999] hover:text-white hover:bg-[#1c1c1c]"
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
                      ? "bg-[#1c1c1c] text-white"
                      : "text-[#999] hover:text-white hover:bg-[#1c1c1c]"
                  )}
                >
                  <Settings size={14} /> Settings
                </Link>
                <div className="h-px bg-[#1a1a1a] my-1" />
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
