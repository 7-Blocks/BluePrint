import type { ReactNode } from "react";
import { LandingFooter } from "./footer";
import { LandingNav } from "./nav";

export function MarketingShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#090909]">
      <LandingNav />
      <main className="pt-14">{children}</main>
      <LandingFooter />
    </div>
  );
}
