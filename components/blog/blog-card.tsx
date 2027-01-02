import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { BlogPostMeta } from "@/lib/blog";

export function BlogCard({ post }: { post: BlogPostMeta }) {
  return (
    <article className="h-full">
      <Link
        href={`/blog/${post.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-[#262626] bg-[#141414] transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-[#3a3a3a] hover:shadow-[0_24px_50px_-30px_rgba(0,0,0,0.95)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 motion-reduce:hover:translate-y-0"
      >
        <div className="aspect-[40/21] w-full overflow-hidden bg-[#1c1c1c]">
          <img
            src={post.coverImage}
            alt={post.coverImageAlt}
            width={1200}
            height={630}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.04]"
          />
        </div>

        <div className="flex flex-1 flex-col p-6">
          <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] text-[#8a8a8a]">
            <span className="rounded-full border border-[#2a2a2a] px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-[#b3b3b3]">
              {post.category}
            </span>
            <time dateTime={post.publishedAt}>{post.publishedLabel}</time>
            <span aria-hidden="true" className="text-[#4d4d4d]">
              &middot;
            </span>
            <span>{post.readingTime}</span>
          </div>

          <h3 className="text-[19px] font-semibold leading-snug tracking-[-0.4px] text-white sm:text-[20px]">
            {post.title}
          </h3>

          <p className="mt-3 flex-1 text-[14px] leading-relaxed text-[#999]">
            {post.excerpt}
          </p>

          <span className="mt-6 inline-flex items-center gap-2 text-[14px] font-medium text-white">
            Read article
            <ArrowRight
              size={15}
              aria-hidden="true"
              className="transition-transform duration-300 motion-safe:group-hover:translate-x-1"
            />
          </span>
        </div>
      </Link>
    </article>
  );
}
