import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Bug, Lightbulb, MessagesSquare } from "lucide-react";
import { MarketingShell } from "@/components/landing/marketing-shell";

export const metadata: Metadata = {
  title: "Contact | Blueprint",
  description:
    "Get in touch with the Blueprint team about product questions, feedback, and collaboration.",
};

const contactOptions = [
  {
    icon: Bug,
    title: "Report a problem",
    description:
      "Found something that is not working as expected? Open an issue with the details so the team can investigate.",
    action: "Report an issue",
    href: "https://github.com/7-Blocks/BluePrint/issues/new",
    color: "#ff7a3d",
  },
  {
    icon: Lightbulb,
    title: "Share an idea",
    description:
      "Have a feature request or a suggestion for making project planning clearer? We welcome thoughtful feedback.",
    action: "Share on GitHub",
    href: "https://github.com/7-Blocks/BluePrint/issues",
    color: "#6a4cf5",
  },
  {
    icon: MessagesSquare,
    title: "Talk to 7Blocks",
    description:
      "For company and collaboration inquiries, visit the 7Blocks website to learn more about the team.",
    action: "Visit 7block.in",
    href: "https://7block.in/",
    color: "#0099ff",
  },
];

export default function ContactPage() {
  return (
    <MarketingShell>
      <section className="px-6 pb-16 pt-24 sm:pb-20 sm:pt-32">
        <div className="mx-auto max-w-[1200px]">
          <div className="mx-auto max-w-[850px] text-center">
            <p className="mb-5 text-[13px] font-medium uppercase tracking-[0.16em] text-[#999]">
              Contact
            </p>
            <h1 className="text-[48px] font-medium leading-[0.98] tracking-[-3px] text-white sm:text-[72px] sm:tracking-[-4px]">
              We’d like to hear what you’re building.
            </h1>
            <p className="mx-auto mt-7 max-w-[570px] text-[17px] leading-relaxed text-[#999] sm:text-[18px]">
              Whether you have a product question, spotted a bug, or want to share an idea, choose the channel that fits.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 pb-20 sm:pb-24">
        <div className="mx-auto grid max-w-[1100px] gap-4 md:grid-cols-3">
          {contactOptions.map(({ icon: Icon, title, description, action, href, color }) => (
            <article key={title} className="flex flex-col rounded-[20px] border border-[#262626] bg-[#141414] p-7">
              <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-full bg-[#1c1c1c]">
                <Icon size={20} color={color} aria-hidden="true" />
              </div>
              <h2 className="mb-3 text-[19px] font-semibold tracking-[-0.5px] text-white">{title}</h2>
              <p className="mb-8 flex-1 text-[14px] leading-relaxed text-[#999]">{description}</p>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[14px] font-medium text-white transition-colors hover:text-[#0099ff]"
              >
                {action} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-[#1a1a1a] px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-[760px] rounded-[20px] bg-[#141414] p-8 text-center sm:p-12">
          <p className="mb-3 text-[13px] font-medium text-[#999]">Open source</p>
          <h2 className="text-[32px] font-medium tracking-[-1.5px] text-white sm:text-[42px] sm:tracking-[-2px]">
            Help us make Blueprint better.
          </h2>
          <p className="mx-auto mt-4 max-w-[520px] text-[14px] leading-relaxed text-[#999]">
            Blueprint is built in the open. Browse the code, report an issue, or contribute through the project repository.
          </p>
          <Link
            href="https://github.com/7-Blocks/BluePrint"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-[14px] font-medium text-black transition-colors hover:bg-white/90"
          >
            Visit the GitHub repository <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </MarketingShell>
  );
}
