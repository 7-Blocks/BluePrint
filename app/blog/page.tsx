import type { Metadata } from "next";
import { MarketingShell } from "@/components/landing/marketing-shell";
import { BlogCard } from "@/components/blog/blog-card";
import { BLOG_POSTS } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog | Blueprint",
  description:
    "Practical articles on project planning, requirements engineering, and turning software ideas into clear, buildable plans.",
};

export default function BlogPage() {
  return (
    <MarketingShell>
      <section className="px-6 pb-14 pt-24 sm:pb-16 sm:pt-32">
        <div className="mx-auto max-w-[1200px]">
          <div className="max-w-[820px]">
            <p className="mb-5 text-[13px] font-medium uppercase tracking-[0.16em] text-[#999]">
              Blueprint Blog
            </p>
            <h1 className="text-[46px] font-medium leading-[0.98] tracking-[-2.6px] text-white sm:text-[68px] sm:tracking-[-3.6px] lg:text-[80px] lg:tracking-[-4px]">
              Insights for building better software.
            </h1>
            <p className="mt-7 max-w-[620px] text-[17px] leading-relaxed text-[#999] sm:text-[18px]">
              Practical writing on project planning, requirements, and turning
              early ideas into structured plans — for developers, founders, and
              teams who would rather agree on the scope before writing the code.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-[#1a1a1a] px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-[28px] font-medium tracking-[-1.2px] text-white sm:text-[36px] sm:tracking-[-1.8px]">
              Latest articles
            </h2>
            <p className="text-[14px] text-[#999]">
              {BLOG_POSTS.length} articles on planning, requirements, and
              execution
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {BLOG_POSTS.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
