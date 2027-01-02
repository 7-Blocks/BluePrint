import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BlogCard } from "@/components/blog/blog-card";
import type { BlogPostMeta } from "@/lib/blog";

const BODY_CLASS = [
  "mt-12 space-y-5 text-[16px] leading-[1.8] text-[#b5b5b5]",
  "[&_h2]:mt-12 [&_h2]:text-[24px] [&_h2]:font-medium [&_h2]:leading-tight [&_h2]:tracking-[-0.8px] [&_h2]:text-white sm:[&_h2]:text-[28px]",
  "[&_h3]:mt-8 [&_h3]:text-[18px] [&_h3]:font-semibold [&_h3]:tracking-[-0.3px] [&_h3]:text-white sm:[&_h3]:text-[19px]",
  "[&_p]:text-[16px] [&_p]:leading-[1.8] [&_p]:text-[#b5b5b5]",
  "[&_ul]:list-disc [&_ul]:space-y-2.5 [&_ul]:pl-5 [&_ul]:marker:text-[#6a4cf5]",
  "[&_ol]:list-decimal [&_ol]:space-y-2.5 [&_ol]:pl-5 [&_ol]:marker:text-[#8a8a8a]",
  "[&_li]:text-[16px] [&_li]:leading-[1.75] [&_li]:text-[#b5b5b5]",
  "[&_strong]:font-semibold [&_strong]:text-white",
  "[&_a]:text-white [&_a]:underline [&_a]:decoration-[#6a4cf5] [&_a]:underline-offset-4 hover:[&_a]:decoration-white",
  "[&_blockquote]:border-l-2 [&_blockquote]:border-[#6a4cf5] [&_blockquote]:pl-5 [&_blockquote]:text-[17px] [&_blockquote]:leading-relaxed [&_blockquote]:text-white/90",
  "[&_figure]:my-10 [&_figure]:space-y-3",
  "[&_img]:w-full [&_img]:rounded-[20px] [&_img]:border [&_img]:border-[#262626]",
  "[&_figcaption]:text-center [&_figcaption]:text-[13px] [&_figcaption]:leading-relaxed [&_figcaption]:text-[#777]",
].join(" ");

const META_TEXT_CLASS = "text-[14px] text-[#8a8a8a]";

export interface BlogArticleProps {
  post: BlogPostMeta;
  children: ReactNode;
  related?: BlogPostMeta[];
}

export function BlogArticle({ post, children, related = [] }: BlogArticleProps) {
  return (
    <article className="px-6 pb-16 pt-16 sm:pb-24 sm:pt-20">
      <div className="mx-auto max-w-[820px]">
        <Link
          href="/blog"
          className="inline-flex min-h-[44px] items-center gap-2 text-[14px] font-medium text-[#999] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded-full sm:min-h-0"
        >
          <ArrowLeft size={15} aria-hidden="true" />
          Back to all articles
        </Link>

        <header className="mt-6">
          <span className="inline-flex rounded-full border border-[#2a2a2a] px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-[#b3b3b3]">
            {post.category}
          </span>
          <h1 className="mt-5 text-[34px] font-medium leading-[1.05] tracking-[-1.6px] text-white sm:text-[46px] sm:tracking-[-2.2px]">
            {post.title}
          </h1>
          <div className={`mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 ${META_TEXT_CLASS}`}>
            <time dateTime={post.publishedAt}>{post.publishedLabel}</time>
            <span aria-hidden="true" className="text-[#4d4d4d]">
              &middot;
            </span>
            <span>{post.readingTime}</span>
          </div>
        </header>

        <div className="mt-10 overflow-hidden rounded-[20px] border border-[#262626] bg-[#141414]">
          <img
            src={post.coverImage}
            alt={post.coverImageAlt}
            width={1200}
            height={630}
            decoding="async"
            className="aspect-[40/21] w-full object-cover"
          />
        </div>

        <div className={BODY_CLASS}>{children}</div>

        <section className="mt-16 rounded-[30px] bg-gradient-to-br from-[#6a4cf5] to-[#d44df0] p-8 sm:p-10">
          <p className="mb-3 text-[13px] font-medium text-white/80">
            Turn your next idea into a clear plan
          </p>
          <h2 className="max-w-[520px] text-[28px] font-medium leading-tight tracking-[-1.2px] text-white sm:text-[36px] sm:tracking-[-1.8px]">
            Structure your requirements and map your project in Blueprint.
          </h2>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/signup">
              <Button size="lg" className="gap-2">
                Try Blueprint <ArrowRight size={16} aria-hidden="true" />
              </Button>
            </Link>
            <Link href="/features">
              <Button variant="secondary" size="lg">
                Explore features
              </Button>
            </Link>
          </div>
        </section>

        <div className="mt-10 border-t border-[#1a1a1a] pt-8">
          <Link
            href="/blog"
            className="inline-flex min-h-[44px] items-center gap-2 text-[14px] font-medium text-[#999] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded-full sm:min-h-0"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            Back to all articles
          </Link>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mx-auto mt-20 max-w-[1200px] border-t border-[#1a1a1a] pt-16">
          <h2 className="mb-8 text-[24px] font-medium tracking-[-1px] text-white sm:text-[32px] sm:tracking-[-1.6px]">
            Keep reading
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {related.map((item) => (
              <BlogCard key={item.slug} post={item} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
