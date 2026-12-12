import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Layers3, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MarketingShell } from "@/components/landing/marketing-shell";

export const metadata: Metadata = {
  title: "About | Blueprint",
  description:
    "Learn why Blueprint exists and how it helps teams turn early ideas into shared, understandable project plans.",
};

const principles = [
  {
    icon: Compass,
    title: "Clarity before code",
    description:
      "Good outcomes start with a shared understanding of what is being built and why.",
    color: "#6a4cf5",
  },
  {
    icon: Layers3,
    title: "Structure without friction",
    description:
      "Planning should make ideas easier to shape, not create another pile of documents to maintain.",
    color: "#d44df0",
  },
  {
    icon: Users,
    title: "Better work is shared work",
    description:
      "Developers and clients should be able to review the same plan and contribute to it together.",
    color: "#ff7a3d",
  },
];

export default function AboutPage() {
  return (
    <MarketingShell>
      <section className="px-6 pb-20 pt-24 sm:pb-28 sm:pt-32">
        <div className="mx-auto max-w-[1200px]">
          <div className="max-w-[900px]">
            <p className="mb-5 text-[13px] font-medium uppercase tracking-[0.16em] text-[#999]">
              About Blueprint
            </p>
            <h1 className="text-[48px] font-medium leading-[0.98] tracking-[-3px] text-white sm:text-[72px] sm:tracking-[-4px] lg:text-[88px]">
              Better projects begin with being understood.
            </h1>
            <p className="mt-7 max-w-[650px] text-[17px] leading-relaxed text-[#999] sm:text-[18px]">
              Blueprint helps turn early ideas into structured requirements and visual project plans, making it easier for the people building a product and the people asking for it to move forward together.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-[#1a1a1a] px-6 py-20 sm:py-24">
        <div className="mx-auto grid max-w-[1200px] gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-20">
          <div>
            <p className="mb-3 text-[13px] font-medium text-[#999]">Why we built it</p>
            <h2 className="text-[36px] font-medium leading-tight tracking-[-1.8px] text-white sm:text-[48px] sm:tracking-[-2.3px]">
              Less guesswork. More shared context.
            </h2>
          </div>
          <div className="space-y-5 text-[15px] leading-relaxed text-[#999]">
            <p>
              Project ideas often begin in conversations, scattered notes, and messages. Important details can get lost before the first line of code is written.
            </p>
            <p>
              Blueprint gives those ideas a place to take shape. Teams can organize requirements, map pages and workflows, and invite stakeholders to review the plan in a visual format.
            </p>
            <p>
              The goal is simple: make project scope easier to discuss, refine, and approve before development begins.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-12 max-w-[650px]">
            <p className="mb-3 text-[13px] font-medium text-[#999]">What guides us</p>
            <h2 className="text-[36px] font-medium tracking-[-1.8px] text-white sm:text-[52px] sm:tracking-[-2.5px]">
              A clearer way to work together.
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {principles.map(({ icon: Icon, title, description, color }) => (
              <article key={title} className="rounded-[20px] border border-[#262626] bg-[#141414] p-7">
                <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-full bg-[#1c1c1c]">
                  <Icon size={20} color={color} aria-hidden="true" />
                </div>
                <h3 className="mb-3 text-[19px] font-semibold tracking-[-0.5px] text-white">{title}</h3>
                <p className="text-[14px] leading-relaxed text-[#999]">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-20 sm:pb-24">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-7 rounded-[30px] bg-gradient-to-br from-[#ff7a3d] to-[#ff5577] p-8 sm:flex-row sm:items-center sm:p-12">
          <div className="max-w-[650px]">
            <p className="mb-3 text-[13px] font-medium text-white/80">Built by 7Blocks</p>
            <h2 className="text-[34px] font-medium leading-tight tracking-[-1.5px] text-white sm:text-[48px] sm:tracking-[-2.3px]">
              Ready to make your next project clearer?
            </h2>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link href="/signup">
              <Button size="lg" className="gap-2">Try Blueprint <ArrowRight size={16} /></Button>
            </Link>
            <a href="https://7block.in/" target="_blank" rel="noopener noreferrer">
              <Button variant="secondary" size="lg">Meet 7Blocks</Button>
            </a>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
