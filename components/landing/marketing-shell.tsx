import Link from "next/link";
import type { ReactNode } from "react";
import { LandingNav } from "./nav";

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
            <Link href="/" className="mb-3 inline-flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-[8px] bg-white">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <rect x="2" y="2" width="5" height="5" rx="1" fill="#090909" />
                  <rect x="9" y="2" width="5" height="5" rx="1" fill="#090909" />
                  <rect x="2" y="9" width="5" height="5" rx="1" fill="#090909" />
                  <rect x="9" y="9" width="5" height="5" rx="1" fill="#090909" opacity="0.4" />
                </svg>
              </span>
              <span className="text-[15px] font-semibold tracking-tight text-white">Blueprint</span>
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
                className="text-[13px] text-[#999] transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://github.com/7-Blocks/BluePrint"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13px] text-[#999] transition-colors hover:text-white"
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
