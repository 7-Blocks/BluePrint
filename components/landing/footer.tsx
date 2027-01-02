"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BrandLogo } from "@/components/ui/brand-logo";
import { FOOTER_COLUMNS, FOOTER_SOCIAL_LINKS } from "@/lib/landing-footer";

const FOOTER_LINK_CLASS =
  "inline-flex min-h-[44px] items-center text-sm font-medium text-[var(--footer-ink-link)] hover:text-[var(--footer-ink)] hover:underline rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--footer-ink)] motion-safe:transition-colors";

export function LandingFooter() {
  return (
    <footer className="px-4 sm:px-6 py-12">
      <div className="landing-footer max-w-[1200px] mx-auto bg-[var(--footer-panel)] rounded-[30px] overflow-hidden text-[var(--footer-ink)] [container-type:inline-size]">

        <div className="p-6 sm:p-10 lg:p-12">

          {/* Brand and contact button */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-12">
            <div>
              <Link
                href="/"
                className="inline-flex min-h-[44px] items-center mb-4 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--footer-ink)]"
              >
                <BrandLogo size="lg" textClassName="text-[var(--footer-ink)]" />
              </Link>

              <p className="text-sm text-[var(--footer-ink-body)] leading-relaxed max-w-[280px]">
                From scattered ideas to crystal-clear project plans.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex min-h-[48px] items-center justify-center gap-4 border border-[var(--footer-ink)] rounded-full px-8 py-3 text-lg font-medium hover:bg-[var(--footer-ink)] hover:text-[var(--footer-panel)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--footer-ink)] motion-safe:transition-colors"
            >
              Contact Us
              <ArrowRight size={20} aria-hidden="true" />
            </Link>
          </div>

          {/* Navigation columns */}
          <nav
            aria-label="Footer"
            className="grid grid-cols-1 min-[380px]:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 mb-12"
          >
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="min-w-0">

                <h3 className="text-[15px] font-semibold text-[var(--footer-ink)] mb-3">
                  {col.title}
                </h3>

                <ul className="space-y-1">
                  {col.links.map((item) => (
                    <li key={item.label}>

                      {item.href && item.external ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={FOOTER_LINK_CLASS}
                        >
                          {item.label}
                        </a>
                      ) : item.href ? (
                        <Link
                          href={item.href}
                          className={FOOTER_LINK_CLASS}
                        >
                          {item.label}
                        </Link>
                      ) : (
                        <span className="inline-flex min-h-[44px] flex-wrap items-center gap-x-2 gap-y-1 py-1 text-sm text-[var(--footer-ink-muted)]">
                          <span>{item.label}</span>

                          {item.comingSoon && (
                            <span className="rounded-full border border-[var(--footer-line-faint)] px-2 py-1 text-[10px] whitespace-nowrap">
                              Coming soon
                            </span>
                          )}
                        </span>
                      )}

                    </li>
                  ))}
                </ul>

              </div>
            ))}
          </nav>

          {/* Copyright and social links */}
          <div className="border-t border-[var(--footer-line)] pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">

            <p className="text-xs text-[var(--footer-ink-body)]">
              © 2027 7Blocks. All rights reserved.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              {FOOTER_SOCIAL_LINKS.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[var(--footer-line-strong)] rounded-full px-4 text-sm font-medium hover:bg-[var(--footer-ink)] hover:text-[var(--footer-panel)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--footer-ink)] motion-safe:transition-colors"
                >
                  {label === "GitHub" && (
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 16 16"
                      fill="currentColor"
                      aria-hidden="true"
                      focusable="false"
                      className="shrink-0"
                    >
                      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.65 7.65 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
                    </svg>
                  )}

                  {label === "LinkedIn" && (
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 16 16"
                      fill="currentColor"
                      aria-hidden="true"
                      focusable="false"
                      className="shrink-0"
                    >
                      <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146Zm4.943 12.248V6.169H2.542v7.225h2.401ZM3.743 5.182c.837 0 1.358-.555 1.358-1.249-.015-.709-.52-1.249-1.342-1.249-.822 0-1.359.54-1.359 1.249 0 .694.521 1.249 1.327 1.249h.016Zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.432.568-.88 1.232-.88.869 0 1.216.663 1.216 1.635v3.866h2.401V9.25c0-2.22-1.185-3.253-2.765-3.253-1.296 0-1.865.725-2.18 1.219h.016V6.169H6.25c.03.678 0 7.225 0 7.225h2.401Z" />
                    </svg>
                  )}

                  {label}
                </a>
              ))}
            </div>

          </div>

        </div>

        {/* Oversized brand wordmark */}
        <div
          aria-hidden="true"
          className="overflow-hidden text-center select-none"
        >
          <span className="block whitespace-nowrap text-[18cqw] leading-[0.85] font-bold tracking-[-0.08em] translate-y-[10%]">
            BLUEPRINT
          </span>
        </div>

      </div>
    </footer>
  );
}
