import Link from "next/link";
import type { ReactNode } from "react";
import { LandingNav } from "./nav";
import { BrandLogo } from "@/components/ui/brand-logo";

const footerLinks = [
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function MarketingShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#090909]">
      <LandingNav />
      <main className="pt-14">{children}</main>
      <footer className="border-t border-[#1a1a1a] px-6 py-12 sm:py-16">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Link
              href="/"
              className="mb-3 inline-flex items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            >
              <BrandLogo size="md" />
            </Link>
            <p className="max-w-sm text-[13px] leading-relaxed text-[#999]">
              From scattered ideas to clear, collaborative project plans.
            </p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-3">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex min-h-[32px] sm:min-h-0 items-center py-1 text-[13px] text-[#999] transition-colors hover:text-white focus-visible:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded-sm"
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://github.com/7-Blocks/BluePrint"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[32px] sm:min-h-0 items-center py-1 text-[13px] text-[#999] transition-colors hover:text-white focus-visible:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded-sm"
            >
              GitHub
            </a>
          </nav>
        </div>
        <div className="mx-auto mt-10 max-w-[1200px] border-t border-[#1a1a1a] pt-5">
          <p className="text-[12px] text-[#555]">© 2027 7Blocks. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
