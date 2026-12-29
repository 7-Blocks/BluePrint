"use client";

import { useEffect, useRef } from "react";
import {
  AlertOctagon,
  AlertTriangle,
  Check,
  CheckCircle2,
  ClipboardCheck,
  FileSpreadsheet,
  FileText,
  GitBranch,
  Layers,
  Mail,
  MessageSquare,
  MessageSquareText,
  MessagesSquare,
  Network,
  PhoneCall,
  RefreshCw,
  ShieldAlert,
  Sparkles,
  StickyNote,
  Unlink2,
  X,
  type LucideIcon,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/brand-logo";
import { cn } from "@/lib/utils";

type WorkflowVariant = "traditional" | "blueprint";

interface SourceItem {
  id: string;
  label: string;
  icon: LucideIcon;
  connected: boolean;
}

interface WorkflowStage {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  status: "warning" | "error" | "success" | "ai";
}

interface WorkflowColumnConfig {
  variant: WorkflowVariant;
  badge: string;
  summary: string;
  sources: SourceItem[];
  hubTitle: string;
  hubSubtitle: string;
  stages: WorkflowStage[];
  outcomeTitle: string;
  outcomeSubtitle: string;
  coverageLabel: string;
  coverageHint: string;
}

const SOURCE_TILE_X = [50, 150, 250, 350, 450, 550];
const HUB_CENTER_X = 300;
const REVEAL_EASING = "cubic-bezier(0.22, 1, 0.36, 1)";

const TRADITIONAL_WORKFLOW: WorkflowColumnConfig = {
  variant: "traditional",
  badge: "Traditional process",
  summary: "Relies on scattered threads and static files that never stay in sync.",
  sources: [
    { id: "chat", label: "Chats", icon: MessageSquare, connected: false },
    { id: "docs", label: "Docs", icon: FileText, connected: true },
    { id: "emails", label: "Emails", icon: Mail, connected: true },
    { id: "sheets", label: "Sheets", icon: FileSpreadsheet, connected: false },
    { id: "calls", label: "Calls", icon: PhoneCall, connected: false },
    { id: "notes", label: "Notes", icon: StickyNote, connected: false },
  ],
  hubTitle: "Fragmented scoping",
  hubSubtitle: "No shared source of truth",
  stages: [
    {
      id: "unstructured-idea",
      title: "Unstructured client idea",
      description: "Rough concept shared without clear boundaries.",
      icon: MessageSquare,
      status: "warning",
    },
    {
      id: "scattered-messages",
      title: "Scattered messages",
      description: "Requirements buried across chat threads and emails.",
      icon: MessagesSquare,
      status: "warning",
    },
    {
      id: "distributed-tools",
      title: "Spread across tools",
      description: "Context split between documents, sheets, and notes.",
      icon: FileText,
      status: "error",
    },
    {
      id: "unclear-requirements",
      title: "Unclear requirements",
      description: "Missing details and conflicting team assumptions.",
      icon: AlertTriangle,
      status: "error",
    },
    {
      id: "repeated-revisions",
      title: "Repeated revisions",
      description: "Miscommunication drives rework and extra cycles.",
      icon: RefreshCw,
      status: "error",
    },
    {
      id: "scope-creep",
      title: "Scope expands & slips",
      description: "Unplanned additions push delivery dates back.",
      icon: ShieldAlert,
      status: "error",
    },
  ],
  outcomeTitle: "Unclear project scope",
  outcomeSubtitle: "High risk of scope creep and missed deadlines.",
  coverageLabel: "Fragmented workflow",
  coverageHint: "Illustrative visual comparison showing disconnected scoping stages.",
};

const BLUEPRINT_WORKFLOW: WorkflowColumnConfig = {
  variant: "blueprint",
  badge: "With Blueprint",
  summary: "Pulls every input into one connected, AI-structured visual workflow.",
  sources: [
    { id: "chat", label: "Chats", icon: MessageSquare, connected: true },
    { id: "docs", label: "Docs", icon: FileText, connected: true },
    { id: "emails", label: "Emails", icon: Mail, connected: true },
    { id: "sheets", label: "Sheets", icon: FileSpreadsheet, connected: true },
    { id: "calls", label: "Calls", icon: PhoneCall, connected: true },
    { id: "notes", label: "Notes", icon: StickyNote, connected: true },
  ],
  hubTitle: "Blueprint AI Engine",
  hubSubtitle: "Connects & structures every input",
  stages: [
    {
      id: "submit-idea",
      title: "Submit initial idea",
      description: "Start in plain English with rough client context.",
      icon: MessageSquareText,
      status: "success",
    },
    {
      id: "ai-extract",
      title: "AI structures requirements",
      description: "Automatically identifies pages, features, and roles.",
      icon: Sparkles,
      status: "ai",
    },
    {
      id: "visual-map",
      title: "Visual project & page map",
      description: "Organize user flows on a connected interactive canvas.",
      icon: Network,
      status: "success",
    },
    {
      id: "define-specs",
      title: "Define features & specs",
      description: "Keep developers and clients aligned on exact scope.",
      icon: Layers,
      status: "success",
    },
    {
      id: "organize-feedback",
      title: "Organize client feedback",
      description: "Track comments and revisions directly on each block.",
      icon: GitBranch,
      status: "success",
    },
    {
      id: "review-approve",
      title: "Review & approve scope",
      description: "Lock in clear sign-off before development begins.",
      icon: ClipboardCheck,
      status: "success",
    },
  ],
  outcomeTitle: "Approved project scope",
  outcomeSubtitle: "Everyone aligned on requirements from day one.",
  coverageLabel: "Structured and connected workflow",
  coverageHint: "Illustrative visual comparison showing a connected end-to-end scoping workflow.",
};

function StatusIndicator({
  status,
  className,
}: {
  status: "connected" | "disconnected" | "warning" | "error" | "success" | "ai";
  className?: string;
}) {
  if (status === "connected" || status === "success") {
    return (
      <span
        aria-hidden="true"
        className={cn(
          "inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#22c55e]/30 bg-[#22c55e]/15 text-[#22c55e]",
          className
        )}
      >
        <Check className="h-3 w-3" strokeWidth={2.5} />
      </span>
    );
  }

  if (status === "ai") {
    return (
      <span
        aria-hidden="true"
        className={cn(
          "inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#6a4cf5]/45 bg-[#6a4cf5]/20 text-[#a78bfa]",
          className
        )}
      >
        <Sparkles className="h-2.5 w-2.5" strokeWidth={2.2} />
      </span>
    );
  }

  if (status === "warning") {
    return (
      <span
        aria-hidden="true"
        className={cn(
          "inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-red-400/25 bg-red-500/10 text-red-300",
          className
        )}
      >
        <AlertTriangle className="h-2.5 w-2.5" strokeWidth={2.2} />
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-red-500/30 bg-red-500/12 text-red-400",
        className
      )}
    >
      <X className="h-3 w-3" strokeWidth={2.5} />
    </span>
  );
}

function SourceTiles({
  sources,
  variant,
}: {
  sources: SourceItem[];
  variant: WorkflowVariant;
}) {
  const isBlueprint = variant === "blueprint";

  return (
    <div className="relative">
      <div
        className="grid grid-cols-3 gap-2 sm:grid-cols-6 sm:gap-2.5"
        role="list"
        aria-label={isBlueprint ? "Connected input sources" : "Scattered input sources"}
      >
        {sources.map((source) => {
          const Icon = source.icon;
          return (
            <div
              key={source.id}
              role="listitem"
              className="group relative flex flex-col items-center gap-1.5 pt-2.5"
            >
              <StatusIndicator
                status={source.connected ? "connected" : "disconnected"}
                className={cn(
                  "absolute top-0 left-1/2 z-10 h-4 w-4 -translate-x-1/2",
                  !source.connected && "border-red-500/35 bg-[#1a1111]"
                )}
              />
              <div
                className={cn(
                  "flex w-full flex-col items-center justify-center gap-1 rounded-[10px] border px-1.5 py-2.5 transition-colors duration-200",
                  isBlueprint
                    ? "border-[#6a4cf5]/25 bg-[#161326]/90 group-hover:border-[#6a4cf5]/55 group-hover:bg-[#1b1730]"
                    : source.connected
                      ? "border-[#2f2f2f] bg-[#1a1a1a] group-hover:border-[#404040]"
                      : "border-[#262626] bg-[#121212] opacity-80 group-hover:border-red-500/30"
                )}
              >
                <Icon
                  className={cn(
                    "h-4 w-4",
                    isBlueprint
                      ? "text-[#a78bfa]"
                      : source.connected
                        ? "text-[#d4d4d4]"
                        : "text-[#666]"
                  )}
                  strokeWidth={1.75}
                />
                <span
                  className={cn(
                    "text-[11px] font-medium leading-none",
                    isBlueprint ? "text-white/90" : "text-[#999]"
                  )}
                >
                  {source.label}
                </span>
              </div>
              <span className="sr-only">
                {source.connected ? "connected" : "disconnected"}
              </span>
            </div>
          );
        })}
      </div>

      {/* Converging connector fan (tablet/desktop) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 44"
        preserveAspectRatio="none"
        className="hidden h-11 w-full sm:block"
      >
        {sources.map((source, idx) => {
          const startX = SOURCE_TILE_X[idx];
          const pathD = `M ${startX} 0 C ${startX} 26, ${HUB_CENTER_X} 16, ${HUB_CENTER_X} 42`;
          const stroke = isBlueprint
            ? idx % 2 === 0
              ? "rgba(106, 76, 245, 0.72)"
              : "rgba(0, 153, 255, 0.58)"
            : source.connected
              ? "rgba(153, 153, 153, 0.45)"
              : "rgba(248, 113, 113, 0.35)";

          return (
            <g key={source.id}>
              <path
                d={pathD}
                fill="none"
                stroke={stroke}
                strokeWidth={source.connected ? 1.5 : 1.2}
                strokeDasharray={source.connected ? "4 4" : "2 5"}
                className={source.connected ? "animate-workflow-dash" : undefined}
              />
              <circle
                cx={startX}
                cy="2"
                r="2.2"
                fill={
                  isBlueprint
                    ? "#a78bfa"
                    : source.connected
                      ? "#999999"
                      : "rgba(248, 113, 113, 0.65)"
                }
              />
            </g>
          );
        })}
        <circle
          cx={HUB_CENTER_X}
          cy="41"
          r="2.5"
          fill={isBlueprint ? "#6a4cf5" : "#525252"}
        />
      </svg>

      {/* Simple centered connector for compact mobile grid */}
      <div className="flex justify-center sm:hidden" aria-hidden="true">
        <StepConnector variant={variant} compact />
      </div>
    </div>
  );
}

function StepConnector({
  variant,
  compact = false,
}: {
  variant: WorkflowVariant;
  compact?: boolean;
}) {
  const isBlueprint = variant === "blueprint";

  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative flex flex-col items-center justify-center",
        compact ? "h-5" : "h-6"
      )}
    >
      <div
        className={cn(
          "w-px flex-1 border-l border-dashed",
          isBlueprint ? "border-[#6a4cf5]/55" : "border-red-500/35"
        )}
      />
      <span
        className={cn(
          "absolute top-0 h-1.5 w-1.5 rounded-full animate-workflow-flow-y",
          isBlueprint ? "bg-[#a78bfa]" : "bg-red-400/75"
        )}
      />
      <span
        className={cn(
          "h-0 w-0 border-x-[4px] border-t-[5px] border-x-transparent",
          isBlueprint ? "border-t-[#6a4cf5]/80" : "border-t-red-400/60"
        )}
      />
    </div>
  );
}

function WorkflowHubNode({
  variant,
  title,
  subtitle,
}: {
  variant: WorkflowVariant;
  title: string;
  subtitle: string;
}) {
  const isBlueprint = variant === "blueprint";

  return (
    <div
      className={cn(
        "relative flex items-center justify-between gap-3 rounded-[14px] border px-4 py-3.5",
        isBlueprint
          ? "border-[#6a4cf5]/45 bg-gradient-to-r from-[#6a4cf5]/22 via-[#6a4cf5]/14 to-[#0099ff]/15 shadow-[0_0_0_1px_rgba(106,76,245,0.12),0_12px_32px_-12px_rgba(106,76,245,0.5)]"
          : "border-[#2a2a2a] bg-[#1a1a1a]"
      )}
    >
      <div className="flex min-w-0 items-center gap-3">
        {isBlueprint ? (
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-[#6a4cf5]/40 bg-[#0d0a1a]">
            <BrandLogo size="sm" showWordmark={false} className="gap-0" />
          </div>
        ) : (
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-red-500/20 bg-red-500/10 text-red-400">
            <Unlink2 className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
          </div>
        )}
        <div className="min-w-0">
          <div className="text-[14px] font-semibold leading-snug tracking-tight text-white break-words">
            {title}
          </div>
          <div
            className={cn(
              "text-[12px] leading-snug break-words",
              isBlueprint ? "text-[#c4b5fd]" : "text-[#888]"
            )}
          >
            {subtitle}
          </div>
        </div>
      </div>

      <span
        className={cn(
          "hidden shrink-0 rounded-full border px-2.5 py-1 text-[11px] font-medium sm:inline-flex",
          isBlueprint
            ? "border-[#6a4cf5]/35 bg-[#6a4cf5]/20 text-[#ddd6fe]"
            : "border-red-500/20 bg-red-500/10 text-red-300"
        )}
      >
        {isBlueprint ? "Connected hub" : "Disconnected"}
      </span>
    </div>
  );
}

function WorkflowStageNode({
  stage,
  variant,
  index,
}: {
  stage: WorkflowStage;
  variant: WorkflowVariant;
  index: number;
}) {
  const Icon = stage.icon;
  const isBlueprint = variant === "blueprint";

  return (
    <div
      data-reveal="stage"
      data-reveal-delay={index * 50}
      className={cn(
        "group flex items-center gap-3 rounded-[12px] border px-3.5 py-3 transition-all duration-200",
        isBlueprint
          ? stage.status === "ai"
            ? "border-[#6a4cf5]/45 bg-[#191431] hover:border-[#6a4cf5]/75 hover:bg-[#1e183b]"
            : "border-[#2a2444] bg-[#131120] hover:border-[#6a4cf5]/45 hover:bg-[#171429]"
          : "border-[#242424] bg-[#121212] hover:border-red-500/30 hover:bg-[#171313]"
      )}
    >
      <div
        className={cn(
          "flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border transition-colors duration-200",
          isBlueprint
            ? stage.status === "ai"
              ? "border-[#6a4cf5]/45 bg-[#6a4cf5]/20 text-[#c4b5fd]"
              : "border-[#6a4cf5]/25 bg-[#6a4cf5]/10 text-[#a78bfa] group-hover:border-[#6a4cf5]/45"
            : "border-red-500/20 bg-red-500/10 text-red-400 group-hover:border-red-500/35"
        )}
      >
        <Icon className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "text-[14px] font-medium leading-snug tracking-tight",
              isBlueprint ? "text-white" : "text-[#e5e5e5]"
            )}
          >
            {stage.title}
          </span>
          {stage.status === "ai" && (
            <span className="hidden rounded-full border border-[#6a4cf5]/40 bg-[#6a4cf5]/20 px-1.5 py-0.5 text-[10px] font-medium leading-none text-[#c4b5fd] sm:inline-block">
              AI
            </span>
          )}
        </div>
        <p className="mt-0.5 text-[12px] leading-snug text-[#8f8f8f]">
          {stage.description}
        </p>
      </div>

      <StatusIndicator status={stage.status} />
    </div>
  );
}

function OutcomeNode({
  variant,
  title,
  subtitle,
}: {
  variant: WorkflowVariant;
  title: string;
  subtitle: string;
}) {
  const isBlueprint = variant === "blueprint";

  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-[14px] border px-4 py-3.5",
        isBlueprint
          ? "border-[#22c55e]/35 bg-gradient-to-r from-[#22c55e]/12 via-[#11191a] to-[#6a4cf5]/12"
          : "border-red-500/30 bg-red-500/[0.07]"
      )}
    >
      <div
        className={cn(
          "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border",
          isBlueprint
            ? "border-[#22c55e]/40 bg-[#22c55e]/15 text-[#22c55e]"
            : "border-red-500/35 bg-red-500/15 text-red-400"
        )}
      >
        {isBlueprint ? (
          <CheckCircle2 className="h-4.5 w-4.5" strokeWidth={2} aria-hidden="true" />
        ) : (
          <AlertOctagon className="h-4.5 w-4.5" strokeWidth={2} aria-hidden="true" />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div
          className={cn(
            "text-[11px] font-medium uppercase tracking-[0.06em]",
            isBlueprint ? "text-[#4ade80]" : "text-red-400"
          )}
        >
          Outcome
        </div>
        <div className="text-[15px] font-semibold leading-snug tracking-tight text-white">
          {title}
        </div>
        <p className="text-[12px] leading-snug text-[#999]">{subtitle}</p>
      </div>
    </div>
  );
}

function WorkflowCoverageBar({
  variant,
  label,
  hint,
}: {
  variant: WorkflowVariant;
  label: string;
  hint: string;
}) {
  const isBlueprint = variant === "blueprint";

  return (
    <div className="mt-6 border-t border-white/[0.06] pt-5">
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <span
          className={cn(
            "text-[13px] font-medium",
            isBlueprint ? "text-[#ddd6fe]" : "text-[#a3a3a3]"
          )}
        >
          {label}
        </span>
        <span
          className={cn(
            "h-2 w-2 rounded-full",
            isBlueprint ? "bg-[#22c55e]" : "bg-red-400/80"
          )}
          aria-hidden="true"
        />
      </div>

      {/* Decorative comparison bar — intentionally qualitative, no numeric claims */}
      <div
        className={cn(
          "h-2 w-full overflow-hidden rounded-full border",
          isBlueprint
            ? "border-[#6a4cf5]/30 bg-[#1a1533]"
            : "border-[#2a2a2a] bg-[#0e0e0e]"
        )}
        aria-hidden="true"
      >
        {isBlueprint ? (
          <div
            data-reveal="bar-full"
            className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#6a4cf5] via-[#0099ff] to-[#22c55e]"
          />
        ) : (
          <div className="flex h-full w-full items-center gap-1.5 px-0.5">
            <div
              data-reveal="bar-partial"
              className="h-full w-[22%] origin-left rounded-full bg-red-400/75"
            />
            <span className="h-full w-[8%] rounded-full bg-red-500/30" />
            <span className="h-full w-[4%] rounded-full bg-red-500/20" />
          </div>
        )}
      </div>
      <p className="sr-only">{hint}</p>
    </div>
  );
}

function WorkflowColumn({ config }: { config: WorkflowColumnConfig }) {
  const isBlueprint = config.variant === "blueprint";

  return (
    <article
      data-reveal="column"
      data-reveal-delay={isBlueprint ? 80 : 0}
      aria-labelledby={`workflow-heading-${config.variant}`}
      className={cn(
        "relative flex flex-col overflow-hidden rounded-[22px] border p-5 sm:p-7",
        isBlueprint
          ? "border-[#6a4cf5]/30 bg-[radial-gradient(circle_at_top,rgba(106,76,245,0.16),rgba(17,15,28,0.96)_58%)]"
          : "border-[#262626] bg-[#141414]"
      )}
    >
      {/* Subtle Blueprint top hairline highlight */}
      {isBlueprint && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#6a4cf5]/80 to-transparent"
        />
      )}

      {/* Column Header */}
      <header className="mb-6">
        <div
          className={cn(
            "mb-3 inline-flex items-center gap-2 rounded-full border px-3 py-1",
            isBlueprint
              ? "border-[#6a4cf5]/35 bg-[#6a4cf5]/20"
              : "border-red-500/20 bg-red-500/10"
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              isBlueprint ? "bg-[#a78bfa]" : "bg-red-400"
            )}
          />
          <h3
            id={`workflow-heading-${config.variant}`}
            className={cn(
              "text-[12px] font-medium",
              isBlueprint ? "text-[#ddd6fe]" : "text-red-400"
            )}
          >
            {config.badge}
          </h3>
        </div>
        <p className="text-[14px] leading-relaxed text-[#999]">{config.summary}</p>
      </header>

      {/* Source Tiles + Converging Lines */}
      <SourceTiles sources={config.sources} variant={config.variant} />

      {/* Central Hub */}
      <WorkflowHubNode
        variant={config.variant}
        title={config.hubTitle}
        subtitle={config.hubSubtitle}
      />

      <StepConnector variant={config.variant} />

      {/* Connected Stages */}
      <ol className="flex flex-col" aria-label={`${config.badge} workflow stages`}>
        {config.stages.map((stage, idx) => (
          <li key={stage.id} className="flex flex-col">
            <WorkflowStageNode
              stage={stage}
              variant={config.variant}
              index={idx}
            />
            <StepConnector variant={config.variant} />
          </li>
        ))}
      </ol>

      {/* Final Outcome */}
      <OutcomeNode
        variant={config.variant}
        title={config.outcomeTitle}
        subtitle={config.outcomeSubtitle}
      />

      {/* Qualitative Workflow Comparison Bar */}
      <WorkflowCoverageBar
        variant={config.variant}
        label={config.coverageLabel}
        hint={config.coverageHint}
      />
    </article>
  );
}

/** Side-by-side visual workflow comparison between traditional scoping and Blueprint. */
export function ProblemSolutionWorkflow() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (
      !root ||
      typeof window === "undefined" ||
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const targets = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    const animations: Animation[] = [];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          observer.unobserve(el);

          if (typeof el.animate !== "function") continue;

          const kind = el.dataset.reveal;
          const delay = Number(el.dataset.revealDelay ?? 0);

          if (kind === "bar-full" || kind === "bar-partial") {
            animations.push(
              el.animate(
                [
                  { transform: `scaleX(${kind === "bar-full" ? 0.2 : 0.35})` },
                  { transform: "scaleX(1)" },
                ],
                {
                  duration: kind === "bar-full" ? 700 : 550,
                  easing: REVEAL_EASING,
                  fill: "backwards",
                }
              )
            );
          } else {
            const offsetY = kind === "column" ? 16 : 10;
            animations.push(
              el.animate(
                [
                  { opacity: 0, transform: `translateY(${offsetY}px)` },
                  { opacity: 1, transform: "translateY(0)" },
                ],
                {
                  duration: kind === "column" ? 450 : 350,
                  delay,
                  easing: REVEAL_EASING,
                  fill: "backwards",
                }
              )
            );
          }
        }
      },
      { threshold: 0.05 }
    );

    for (const target of targets) {
      observer.observe(target);
    }

    return () => {
      observer.disconnect();
      for (const animation of animations) {
        animation.cancel();
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="problem-solution-heading"
      className="border-t border-[#1a1a1a] px-4 py-24 sm:px-6"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-14 text-center sm:mb-16">
          <h2
            id="problem-solution-heading"
            className="mb-4 text-[38px] font-semibold leading-tight tracking-[-2px] text-white sm:text-[56px] sm:tracking-[-2.5px]"
          >
            The old way doesn&apos;t work.
          </h2>
          <p className="mx-auto max-w-[520px] text-[16px] leading-relaxed text-[#999] sm:text-[17px]">
            Vague requirements lead to missed deadlines, scope creep, and frustrated clients.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
          <WorkflowColumn config={TRADITIONAL_WORKFLOW} />
          <WorkflowColumn config={BLUEPRINT_WORKFLOW} />
        </div>
      </div>
    </section>
  );
}
