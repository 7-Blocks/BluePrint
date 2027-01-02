import Link from "next/link";
import type { ReactNode } from "react";

export interface LegalSection {
  id: string;
  number: string;
  title: string;
  content: ReactNode;
}

export interface LegalDocumentLayoutProps {
  title: string;
  subtitle: string;
  lastUpdated: string;
  lastUpdatedIso?: string;
  intro: string;
  sections: LegalSection[];
  otherPage: {
    label: string;
    href: string;
    description: string;
  };
}

export function LegalDocumentLayout({
  title,
  subtitle,
  lastUpdated,
  lastUpdatedIso,
  intro,
  sections,
  otherPage,
}: LegalDocumentLayoutProps) {
  return (
    <main className="min-h-screen bg-[#0a0a0c] text-zinc-100">
      <div className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24">
        {/* Header */}
        <header className="max-w-3xl border-b border-zinc-800/80 pb-10">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300">
            <span>Legal Documentation</span>
          </div>
          <h1 className="text-4xl font-semibold tracking-tight text-white md:text-5xl">
            {title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-zinc-400">
            {subtitle}
          </p>
          <p className="mt-5 text-sm text-zinc-500">
            Last Updated: <time dateTime={lastUpdatedIso ?? lastUpdated}>{lastUpdated}</time>
          </p>
          <p className="mt-6 text-[15px] leading-7 text-zinc-300">{intro}</p>
        </header>

        {/* Mobile Table of Contents */}
        <details className="mt-8 rounded-lg border border-zinc-800 bg-zinc-900/40 p-4 lg:hidden">
          <summary className="cursor-pointer list-none text-sm font-medium text-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded">
            On this page ({sections.length} sections)
          </summary>
          <nav aria-label="Table of contents" className="mt-4">
            <ul className="space-y-2 border-l border-zinc-800 pl-4">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="block py-1 text-sm text-zinc-400 transition-colors hover:text-indigo-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
                  >
                    <span className="mr-2 font-mono text-xs text-zinc-500">
                      {section.number}
                    </span>
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </details>

        {/* Body */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[260px_minmax(0,1fr)]">
          {/* Desktop Sticky TOC */}
          <aside className="hidden lg:block">
            <nav
              aria-label="Table of contents"
              className="sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto pr-4"
            >
              <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Contents
              </p>
              <ul className="space-y-1.5 border-l border-zinc-800/80 pl-4">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="block py-1 text-sm leading-5 text-zinc-400 transition-colors hover:text-indigo-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
                    >
                      <span className="mr-2 font-mono text-xs text-zinc-500">
                        {section.number}
                      </span>
                      {section.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          {/* Main Article */}
          <article className="max-w-3xl space-y-12">
            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={`${section.id}-heading`}
                className="scroll-mt-24 border-b border-zinc-800/50 pb-10 last:border-b-0 last:pb-0"
              >
                <div className="mb-4 flex items-baseline gap-3">
                  <span className="font-mono text-sm font-medium text-indigo-400">
                    {section.number}
                  </span>
                  <h2
                    id={`${section.id}-heading`}
                    className="text-xl font-semibold tracking-tight text-white md:text-2xl"
                  >
                    {section.title}
                  </h2>
                </div>
                <div className="space-y-4 text-[15px] leading-7 text-zinc-300 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_li]:text-zinc-300 [&_strong]:font-medium [&_strong]:text-zinc-100 [&_a]:text-indigo-300 [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-indigo-200">
                  {section.content}
                </div>
              </section>
            ))}

            {/* Bottom Navigation */}
            <footer className="mt-16 border-t border-zinc-800/80 pt-10">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 text-sm font-medium text-zinc-400 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
                >
                  <span aria-hidden="true">&larr;</span>
                  Return to homepage
                </Link>

                <Link
                  href={otherPage.href}
                  className="group rounded-lg border border-zinc-800 bg-zinc-900/40 px-5 py-3 text-left transition-colors hover:border-indigo-500/40 hover:bg-zinc-900/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 sm:text-right"
                >
                  <p className="text-xs text-zinc-500">
                    {otherPage.description}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-indigo-300 group-hover:text-indigo-200">
                    {otherPage.label} <span aria-hidden="true">&rarr;</span>
                  </p>
                </Link>
              </div>
            </footer>
          </article>
        </div>
      </div>
    </main>
  );
}
