"use client";

import type { ReactNode } from "react";

type Variant = "traditional" | "blueprint";

interface WorkflowStage {
  id: string;
  step: string;
  title: string;
  description: string;
  badge?: string;
  isHighlighted?: boolean;
  icon: ReactNode;
}

const traditionalStages: WorkflowStage[] = [
  {
    id: "trad-1",
    step: "01",
    title: "Unstructured idea",
    description: "Client shares a vague concept in a call or quick message.",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    id: "trad-2",
    step: "02",
    title: "Scattered messages",
    description: "Requirements trickle in across chats, emails, and voice notes.",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
  {
    id: "trad-3",
    step: "03",
    title: "Fragmented docs & tools",
    description: "Information gets split across spreadsheets, PDFs, and slides.",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="8" y1="13" x2="16" y2="13" />
        <line x1="8" y1="17" x2="13" y2="17" />
      </svg>
    ),
  },
  {
    id: "trad-4",
    step: "04",
    title: "Unclear requirements",
    description: "Conflicting versions create ambiguity for developers and clients.",
    badge: "Friction",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    ),
  },
  {
    id: "trad-5",
    step: "05",
    title: "Repeated revisions",
    description: "Miscommunication triggers back-and-forth rework late in builds.",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="23 4 23 10 17 10" />
        <polyline points="1 20 1 14 7 14" />
        <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
      </svg>
    ),
  },
  {
    id: "trad-6",
    step: "06",
    title: "Scope creep & delays",
    description: "Unplanned features expand scope and push back launch deadlines.",
    badge: "At risk",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
];

const blueprintStages: WorkflowStage[] = [
  {
    id: "bp-1",
    step: "01",
    title: "Submit initial idea",
    description: "Start with a single prompt describing the project goal.",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
  },
  {
    id: "bp-2",
    step: "02",
    title: "AI structures requirements",
    description: "Blueprint extracts features, roles, and clear technical scope.",
    badge: "AI Engine",
    isHighlighted: true,
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="2" ry="2" />
        <rect x="9" y="9" width="6" height="6" />
        <line x1="9" y1="1" x2="9" y2="4" />
        <line x1="15" y1="1" x2="15" y2="4" />
        <line x1="9" y1="20" x2="9" y2="23" />
        <line x1="15" y1="20" x2="15" y2="23" />
        <line x1="20" y1="9" x2="23" y2="9" />
        <line x1="20" y1="14" x2="23" y2="14" />
        <line x1="1" y1="9" x2="4" y2="9" />
        <line x1="1" y1="14" x2="4" y2="14" />
      </svg>
    ),
  },
  {
    id: "bp-3",
    step: "03",
    title: "Visual project & page map",
    description: "Generate connected node diagrams everyone can understand.",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="6" height="6" rx="1" />
        <rect x="15" y="3" width="6" height="6" rx="1" />
        <rect x="9" y="15" width="6" height="6" rx="1" />
        <path d="M6 9v3h12V9M12 12v3" />
      </svg>
    ),
  },
  {
    id: "bp-4",
    step: "04",
    title: "Define specs & flows",
    description: "Attach detailed specifications directly to each page and node.",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
      </svg>
    ),
  },
  {
    id: "bp-5",
    step: "05",
    title: "Organize client feedback",
    description: "Track comments and revisions inline with full history.",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    id: "bp-6",
    step: "06",
    title: "Review & approve scope",
    description: "Align clients and developers before writing a line of code.",
    badge: "Aligned",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
  },
];

function WorkflowConnector({ variant }: { variant: Variant }) {
  const lineClass =
    variant === "traditional"
      ? "border-red-500/35"
      : "border-indigo-400/50";
  const arrowClass =
    variant === "traditional" ? "text-red-400/70" : "text-indigo-400/80";

  return (
    <div
      className="flex flex-col items-center py-0.5 pl-6 sm:pl-7"
      aria-hidden="true"
    >
      <div className={`h-4 border-l border-dashed ${lineClass}`} />
      <svg
        className={`-mt-1 h-3 w-3 ${arrowClass}`}
        viewBox="0 0 12 12"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M2.5 4.5 6 8l3.5-3.5" />
      </svg>
    </div>
  );
}

function WorkflowNode({
  stage,
  variant,
}: {
  stage: WorkflowStage;
  variant: Variant;
}) {
  const isTraditional = variant === "traditional";

  const containerClasses = isTraditional
    ? "border-zinc-800/80 bg-zinc-900/55 hover:border-red-500/35 hover:bg-zinc-900/85"
    : stage.isHighlighted
    ? "border-indigo-500/50 bg-indigo-950/45 shadow-[0_0_24px_-8px_rgba(99,102,241,0.45)] hover:border-indigo-400/70"
    : "border-indigo-500/20 bg-zinc-900/60 hover:border-indigo-400/45 hover:bg-indigo-950/25";

  const iconClasses = isTraditional
    ? "border-red-500/25 bg-red-500/10 text-red-400"
    : stage.isHighlighted
    ? "border-indigo-400/50 bg-indigo-500/25 text-indigo-200"
    : "border-indigo-500/25 bg-indigo-500/10 text-indigo-300";

  const badgeClasses = isTraditional
    ? "border-red-500/30 bg-red-500/10 text-red-300"
    : stage.badge === "Aligned"
    ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
    : "border-indigo-400/35 bg-indigo-500/15 text-indigo-200";

  return (
    <li className="list-none">
      <div
        className={`group flex items-start gap-3.5 rounded-xl border p-3.5 transition-colors duration-200 motion-reduce:transition-none ${containerClasses}`}
      >
        <div
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${iconClasses}`}
        >
          {stage.icon}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-sm font-medium text-zinc-100">
              <span className="mr-1.5 font-mono text-xs text-zinc-500">
                {stage.step}
              </span>
              {stage.title}
            </h4>
            {stage.badge && (
              <span
                className={`rounded-full border px-2 py-0.5 text-[11px] font-medium ${badgeClasses}`}
              >
                {stage.badge}
              </span>
            )}
          </div>
          <p className="mt-1 text-xs leading-relaxed text-zinc-400">
            {stage.description}
          </p>
        </div>
      </div>
    </li>
  );
}

export function WorkflowComparisonSection() {
  return (
    <section
      id="problem-comparison"
      aria-labelledby="old-way-heading"
      className="relative py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        {/* Section Header */}
        <header className="mx-auto max-w-2xl text-center">
          <h2
            id="old-way-heading"
            className="text-3xl font-semibold tracking-tight text-white md:text-5xl"
          >
            The old way doesn&apos;t work.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-400 md:text-lg">
            Vague requirements lead to missed deadlines, scope creep, and
            frustrated clients.
          </p>
        </header>

        {/* Side-by-side Comparison */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
          {/* Traditional Process */}
          <div className="flex flex-col rounded-2xl border border-zinc-800 bg-zinc-950/80 p-6 md:p-7">
            <div className="mb-6 flex items-center justify-between border-b border-zinc-800/80 pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-red-400">
                  Traditional Process
                </p>
                <h3 className="mt-1 text-lg font-semibold text-zinc-100">
                  Disconnected &amp; manual scoping
                </h3>
              </div>
              <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" aria-hidden="true" />
            </div>

            <ol className="flex-1">
              {traditionalStages.map((stage, idx) => (
                <div key={stage.id}>
                  <WorkflowNode stage={stage} variant="traditional" />
                  {idx < traditionalStages.length - 1 && (
                    <WorkflowConnector variant="traditional" />
                  )}
                </div>
              ))}
            </ol>

            {/* Outcome & Illustrative Indicator */}
            <div className="mt-6 rounded-xl border border-red-500/25 bg-red-950/20 p-4">
              <div className="flex items-center justify-between gap-2 text-xs font-medium">
                <span className="text-red-300">Outcome: High risk of scope creep</span>
                <span className="text-zinc-400">Fragmented workflow</span>
              </div>
              <div
                className="mt-3 flex gap-1.5"
                role="img"
                aria-label="Illustrative fragmented workflow bar"
              >
                <span className="h-1.5 flex-1 rounded-full bg-red-500/70" />
                <span className="h-1.5 w-8 rounded-full bg-zinc-800" />
                <span className="h-1.5 flex-1 rounded-full bg-red-500/45" />
                <span className="h-1.5 w-10 rounded-full bg-zinc-800" />
                <span className="h-1.5 flex-1 rounded-full bg-red-500/25" />
              </div>
            </div>
          </div>

          {/* With Blueprint */}
          <div className="flex flex-col rounded-2xl border border-indigo-500/35 bg-gradient-to-b from-indigo-950/30 via-zinc-950/90 to-zinc-950 p-6 md:p-7">
            <div className="mb-6 flex items-center justify-between border-b border-indigo-500/20 pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
                  With Blueprint
                </p>
                <h3 className="mt-1 text-lg font-semibold text-white">
                  Visual &amp; structured workflow
                </h3>
              </div>
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" aria-hidden="true" />
            </div>

            <ol className="flex-1">
              {blueprintStages.map((stage, idx) => (
                <div key={stage.id}>
                  <WorkflowNode stage={stage} variant="blueprint" />
                  {idx < blueprintStages.length - 1 && (
                    <WorkflowConnector variant="blueprint" />
                  )}
                </div>
              ))}
            </ol>

            {/* Outcome & Illustrative Indicator */}
            <div className="mt-6 rounded-xl border border-emerald-500/25 bg-emerald-950/20 p-4">
              <div className="flex items-center justify-between gap-2 text-xs font-medium">
                <span className="text-emerald-300">Outcome: Approved project scope</span>
                <span className="text-indigo-200">Structured &amp; connected workflow</span>
              </div>
              <div
                className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-zinc-800"
                role="img"
                aria-label="Illustrative structured and connected workflow bar"
              >
                <div className="h-full w-full rounded-full bg-gradient-to-r from-indigo-500 via-blue-500 to-emerald-400" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
