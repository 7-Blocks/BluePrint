import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle,
  GitBranch,
  History,
  Layout,
  MessageSquare,
  Share2,
  Users,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { MarketingShell } from "@/components/landing/marketing-shell";

export const metadata: Metadata = {
  title: "Features | Blueprint",
  description:
    "Explore the tools Blueprint uses to turn project ideas into clear requirements, visual maps, and approved scopes.",
};

const features = [
  {
    icon: Zap,
    title: "AI-assisted structuring",
    description:
      "Describe your idea in plain English. Blueprint helps turn it into pages, features, and workflows you can refine.",
    color: "#6a4cf5",
  },
  {
    icon: Layout,
    title: "Visual project mapping",
    description:
      "See the whole project on one canvas and understand how pages and features fit together.",
    color: "#0099ff",
  },
  {
    icon: GitBranch,
    title: "Connected workflows",
    description:
      "Map the relationships between screens and user journeys before development begins.",
    color: "#d44df0",
  },
  {
    icon: Users,
    title: "Client collaboration",
    description:
      "Share a clear, client-friendly view of the project without asking anyone to learn a technical tool.",
    color: "#22c55e",
  },
  {
    icon: MessageSquare,
    title: "Contextual feedback",
    description:
      "Keep feedback attached to the relevant feature instead of losing important details in long email threads.",
    color: "#ff7a3d",
  },
  {
    icon: History,
    title: "Version history",
    description:
      "Keep track of scope changes and compare project versions as requirements evolve.",
    color: "#ff5577",
  },
  {
    icon: CheckCircle,
    title: "Scope approval",
    description:
      "Review and confirm requirements together to create a shared reference before work starts.",
    color: "#22c55e",
  },
  {
    icon: Share2,
    title: "Shareable project links",
    description:
      "Give stakeholders an easy way to view the latest project plan and contribute feedback.",
    color: "#0099ff",
  },
];

const steps = [
  ["01", "Describe the idea", "Start with a plain-language description of the product you want to build."],
  ["02", "Shape the scope", "Organize suggested pages, features, roles, and workflows into a plan."],
  ["03", "Map the experience", "Connect the pieces in a visual project map that is easy to review."],
  ["04", "Share and align", "Collect feedback and confirm the scope with everyone involved."],
];

export default function FeaturesPage() {
  return (
    <MarketingShell>
      <section className="px-6 pb-20 pt-24 sm:pb-28 sm:pt-32">
        <div className="mx-auto max-w-[1200px]">
          <div className="mx-auto max-w-[900px] text-center">
            <p className="mb-5 text-[13px] font-medium uppercase tracking-[0.16em] text-[#999]">
              One clear plan, from first idea to sign-off
            </p>
            <h1 className="text-[48px] font-medium leading-[0.98] tracking-[-3px] text-white sm:text-[72px] sm:tracking-[-4px] lg:text-[88px]">
              Make every project easier to understand.
            </h1>
            <p className="mx-auto mt-7 max-w-[620px] text-[17px] leading-relaxed text-[#999] sm:text-[18px]">
              Blueprint brings requirements, workflows, and feedback together so teams and clients can agree on what comes next.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/signup">
                <Button size="lg" className="gap-2">
                  Start planning for free <ArrowRight size={16} />
                </Button>
              </Link>
              <Link href="/pricing">
                <Button variant="secondary" size="lg">Explore pricing</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#1a1a1a] px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-12 max-w-[660px]">
            <p className="mb-3 text-[13px] font-medium text-[#999]">Built around clarity</p>
            <h2 className="text-[36px] font-medium leading-tight tracking-[-1.8px] text-white sm:text-[52px] sm:tracking-[-2.5px]">
              The details that keep projects moving.
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(({ icon: Icon, title, description, color }, index) => (
              <article
                key={title}
                className={`rounded-[20px] border p-6 ${
                  index === 1
                    ? "border-transparent bg-[#6a4cf5]"
                    : index === 5
                      ? "border-transparent bg-[#d44df0]"
                      : "border-[#262626] bg-[#141414]"
                }`}
              >
                <div className={`mb-5 flex h-10 w-10 items-center justify-center rounded-[12px] ${index === 1 || index === 5 ? "bg-white/20" : "bg-[#1c1c1c]"}`}>
                  <Icon size={19} color={index === 1 || index === 5 ? "white" : color} />
                </div>
                <h3 className="mb-2 text-[16px] font-semibold text-white">{title}</h3>
                <p className={`text-[14px] leading-relaxed ${index === 1 || index === 5 ? "text-white/80" : "text-[#999]"}`}>
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#1a1a1a] px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-12 text-center">
            <p className="mb-3 text-[13px] font-medium text-[#999]">A straightforward workflow</p>
            <h2 className="text-[36px] font-medium tracking-[-1.8px] text-white sm:text-[52px] sm:tracking-[-2.5px]">
              From idea to shared understanding.
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([number, title, description], index) => (
              <article key={number} className="relative rounded-[20px] border border-[#262626] bg-[#141414] p-6">
                <p className="mb-5 text-[38px] font-medium tracking-[-2px] text-[#333]">{number}</p>
                <h3 className="mb-2 text-[16px] font-semibold text-white">{title}</h3>
                <p className="text-[14px] leading-relaxed text-[#999]">{description}</p>
                {index < steps.length - 1 && (
                  <ArrowRight size={16} className="absolute right-4 top-8 hidden text-[#555] lg:block" aria-hidden="true" />
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16 sm:py-24">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-8 rounded-[30px] bg-gradient-to-br from-[#6a4cf5] to-[#d44df0] p-8 sm:flex-row sm:items-center sm:p-12">
          <div className="max-w-[620px]">
            <div className="mb-4 flex items-center gap-2 text-white/80">
              <Check size={16} aria-hidden="true" />
              <span className="text-[13px] font-medium">Start with a free project</span>
            </div>
            <h2 className="text-[34px] font-medium leading-tight tracking-[-1.5px] text-white sm:text-[48px] sm:tracking-[-2.3px]">
              Bring your next project into focus.
            </h2>
          </div>
          <Link href="/signup" className="shrink-0">
            <Button size="lg" className="gap-2">
              Get started <ArrowRight size={16} />
            </Button>
          </Link>
        </div>
      </section>
    </MarketingShell>
  );
}
