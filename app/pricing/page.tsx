import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MarketingShell } from "@/components/landing/marketing-shell";

export const metadata: Metadata = {
  title: "Pricing | Blueprint",
  description:
    "Compare Blueprint plans for individuals, freelancers, and teams. Start free and upgrade as your project needs grow.",
};

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "A simple way to try Blueprint.",
    features: [
      "2 active projects",
      "Basic visual editor",
      "Limited sharing (3 views)",
      "Community support",
    ],
    action: "Start for free",
    href: "/signup",
  },
  {
    name: "Pro",
    price: "$29",
    period: "per month",
    description: "For freelancers and independent developers.",
    features: [
      "Unlimited projects",
      "AI-assisted structuring",
      "Advanced visual editing",
      "Version history",
      "Client collaboration",
      "Priority support",
    ],
    action: "Start Pro trial",
    href: "/signup",
    featured: true,
  },
  {
    name: "Agency",
    price: "$79",
    period: "per month",
    description: "For teams and agencies.",
    features: [
      "Everything in Pro",
      "Multiple workspaces",
      "Team collaboration",
      "Advanced approval workflows",
      "Branded client sharing",
      "Dedicated support",
    ],
    action: "Contact us",
    href: "/contact",
  },
];

const faqs = [
  {
    question: "Can I use Blueprint for free?",
    answer: "Yes. The Free plan includes two active projects and the basic visual editor, so you can try Blueprint before upgrading.",
  },
  {
    question: "Who is Blueprint for?",
    answer: "Blueprint is made for developers, freelancers, and agencies who need a clearer way to plan projects with clients and stakeholders.",
  },
  {
    question: "Can I change plans later?",
    answer: "You can start with the plan that fits your current work and move to a larger plan as your needs change.",
  },
  {
    question: "How do I ask about an Agency plan?",
    answer: "Visit the Contact page and reach out through the Blueprint project links. We can help you find the right fit for your team.",
  },
];

export default function PricingPage() {
  return (
    <MarketingShell>
      <section className="px-6 pb-16 pt-24 text-center sm:pb-20 sm:pt-32">
        <div className="mx-auto max-w-[850px]">
          <p className="mb-5 text-[13px] font-medium uppercase tracking-[0.16em] text-[#999]">
            Pricing
          </p>
          <h1 className="text-[48px] font-medium leading-[0.98] tracking-[-3px] text-white sm:text-[72px] sm:tracking-[-4px]">
            Clear plans for clearer projects.
          </h1>
          <p className="mx-auto mt-7 max-w-[560px] text-[17px] leading-relaxed text-[#999] sm:text-[18px]">
            Start with the essentials, then choose the tools and collaboration your work calls for.
          </p>
        </div>
      </section>

      <section className="px-6 pb-20 sm:pb-24">
        <div className="mx-auto grid max-w-[1100px] gap-4 md:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`flex flex-col rounded-[20px] border p-6 sm:p-7 ${
                plan.featured ? "border-[#333] bg-[#1c1c1c]" : "border-[#262626] bg-[#141414]"
              }`}
            >
              {plan.featured && (
                <span className="mb-5 self-start rounded-full bg-white px-3 py-1 text-[12px] font-medium text-black">
                  Most popular
                </span>
              )}
              <h2 className="text-[22px] font-bold tracking-[-0.8px] text-white">{plan.name}</h2>
              <p className="mt-2 min-h-10 text-[14px] leading-relaxed text-[#999]">{plan.description}</p>
              <div className="mb-7 mt-5 flex items-baseline gap-2">
                <span className="text-[48px] font-medium leading-none tracking-[-2px] text-white">{plan.price}</span>
                <span className="text-[13px] text-[#999]">{plan.period}</span>
              </div>
              <ul className="mb-8 flex-1 space-y-3 border-t border-[#262626] pt-6">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-[14px] leading-relaxed text-[#999]">
                    <Check size={16} className="mt-0.5 shrink-0 text-[#22c55e]" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link href={plan.href}>
                <Button variant={plan.featured ? "primary" : "secondary"} size="md" className="w-full">
                  {plan.action}
                </Button>
              </Link>
            </article>
          ))}
        </div>
        <p className="mx-auto mt-6 max-w-[700px] text-center text-[12px] leading-relaxed text-[#666]">
          Plan details shown here reflect the current Blueprint offering. Need help choosing?{" "}
          <Link href="/contact" className="text-[#0099ff] hover:underline">Talk to us</Link>.
        </p>
      </section>

      <section className="border-t border-[#1a1a1a] px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-[760px]">
          <div className="mb-10 text-center">
            <p className="mb-3 text-[13px] font-medium text-[#999]">FAQ</p>
            <h2 className="text-[36px] font-medium tracking-[-1.8px] text-white sm:text-[48px] sm:tracking-[-2.3px]">
              Questions about plans?
            </h2>
          </div>
          <div className="divide-y divide-[#1a1a1a]">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-[15px] font-medium text-white [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span className="text-[20px] text-[#999] transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="mt-4 max-w-[680px] text-[14px] leading-relaxed text-[#999]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
