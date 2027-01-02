import type { Metadata } from "next";
import { Code2, Lightbulb, Mail, Sparkles, Users, Users2 } from "lucide-react";
import { MarketingShell } from "@/components/landing/marketing-shell";

export const metadata: Metadata = {
  title: "Careers | Blueprint",
  description:
    "Explore careers at Blueprint. There are no open positions right now, but you can send us your CV for future opportunities.",
};

const CAREERS_EMAIL = "careers@7block.in";
const CV_SUBJECT = "Career Opportunity - [Your Name]";
const CV_MAILTO = `mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent(CV_SUBJECT)}`;
const CV_INVITATION =
  "Even though we don't have any open positions right now, we're always interested in connecting with talented people. Send us your CV, and we'll keep it in mind for future opportunities.";

const teamApproach = [
  {
    icon: Lightbulb,
    title: "Innovation with purpose",
    description:
      "We look for simpler ways to plan and build software, then test those ideas against real project work.",
    color: "#ff7a3d",
  },
  {
    icon: Users,
    title: "Collaboration by default",
    description:
      "Designers, developers, and the people requesting the work shape the plan together from day one.",
    color: "#6a4cf5",
  },
  {
    icon: Code2,
    title: "Software people actually use",
    description:
      "We would rather ship a focused tool that teams rely on every week than a long list of half-finished features.",
    color: "#0099ff",
  },
];

export default function CareersPage() {
  return (
    <MarketingShell>
      <section className="px-6 pb-16 pt-24 sm:pb-20 sm:pt-32">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p className="mb-5 text-[13px] font-medium uppercase tracking-[0.16em] text-[#999]">
              Careers
            </p>
            <h1 className="text-[48px] font-medium leading-[0.98] tracking-[-3px] text-white sm:text-[68px] sm:tracking-[-4px] lg:text-[76px]">
              Build the Future with Blueprint
            </h1>
            <p className="mt-7 max-w-[620px] text-[17px] leading-relaxed text-[#999] sm:text-[18px]">
              Blueprint exists to simplify software project planning and development. We help teams turn scattered
              ideas into clear requirements and visual plans, so the people building a product and the people asking
              for it can move forward together.
            </p>
            <p className="mt-5 max-w-[620px] text-[15px] leading-relaxed text-[#999]">
              We are a small, open-source-minded team at 7Blocks. Even when we are not hiring, we are always glad to
              meet people who care about making software work clearer.
            </p>
          </div>

          <div
            aria-hidden="true"
            className="relative overflow-hidden rounded-[30px] border border-[#1f1f1f] bg-[#0d0d0d] p-8 sm:p-10"
          >
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#ff7a3d]/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-12 h-56 w-56 rounded-full bg-[#6a4cf5]/20 blur-3xl" />

            <div className="relative flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1c1c1c]">
                <Users2 size={20} color="#ff7a3d" />
              </span>
              <div>
                <p className="text-[13px] font-medium text-white">Blueprint team</p>
                <p className="text-[12px] text-[#999]">Building clearer project plans</p>
              </div>
            </div>

            <div className="relative mt-8 space-y-3">
              {teamApproach.map(({ icon: Icon, title, color }) => (
                <div
                  key={title}
                  className="flex items-center gap-3 rounded-2xl border border-[#262626] bg-[#141414] px-4 py-3 motion-safe:transition-transform motion-safe:duration-300 hover:-translate-y-0.5 hover:border-[#3a3a3a]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1c1c1c]">
                    <Icon size={16} color={color} />
                  </span>
                  <span className="text-[14px] text-[#999]">{title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#1a1a1a] px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-12 max-w-[650px]">
            <p className="mb-3 text-[13px] font-medium text-[#999]">How we work</p>
            <h2 className="text-[36px] font-medium leading-tight tracking-[-1.8px] text-white sm:text-[48px] sm:tracking-[-2.3px]">
              Innovation, collaboration, and useful software.
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {teamApproach.map(({ icon: Icon, title, description, color }) => (
              <article
                key={title}
                className="rounded-[20px] border border-[#262626] bg-[#141414] p-7 motion-safe:transition-colors hover:border-[#3a3a3a] hover:bg-[#171717]"
              >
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

      <section className="px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-[820px] rounded-[30px] border border-[#262626] bg-[#141414] p-8 text-center sm:p-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#262626] bg-[#1c1c1c] px-4 py-2 text-[12px] font-medium text-[#999]">
            <Sparkles size={14} color="#ff7a3d" aria-hidden="true" />
            Hiring status
          </span>
          <h2 className="mt-6 text-[34px] font-medium leading-tight tracking-[-1.6px] text-white sm:text-[46px] sm:tracking-[-2.2px]">
            No Open Positions Right Now
          </h2>
          <p className="mx-auto mt-5 max-w-[560px] text-[15px] leading-relaxed text-[#999]">
            There are currently no active job openings at Blueprint. We are a small team, and we only open a role when
            we are ready to invest in it properly, so we are not listing any vacancies today.
          </p>
          <p className="mx-auto mt-4 max-w-[560px] text-[15px] leading-relaxed text-[#999]">
            Please check back later for future opportunities. New openings will always be announced right here on
            this page.
          </p>
        </div>
      </section>

      <section className="px-6 pb-20 sm:pb-24">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start gap-8 rounded-[30px] bg-gradient-to-br from-[#ff7a3d] to-[#ff5577] p-8 sm:p-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-[650px]">
            <h2 className="text-[34px] font-medium leading-tight tracking-[-1.5px] text-white sm:text-[46px] sm:tracking-[-2.3px]">
              Interested in Working with Us?
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-white/90">{CV_INVITATION}</p>
            <p className="mt-4 text-[13px] text-white/80">
              Your email app will open with the subject pre-filled. You can send your CV to{" "}
              <span className="font-medium text-white">{CAREERS_EMAIL}</span>.
            </p>
          </div>
          <div className="shrink-0">
            <a
              href={CV_MAILTO}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-[15px] font-medium text-black transition-all duration-150 hover:bg-white/90 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#ff7a3d]"
            >
              <Mail size={18} aria-hidden="true" />
              Send Your CV
            </a>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
