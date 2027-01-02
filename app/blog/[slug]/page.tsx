import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MarketingShell } from "@/components/landing/marketing-shell";
import { BlogArticle } from "@/components/blog/blog-article";
import {
  BLOG_POSTS,
  getBlogPost,
  getRelatedBlogPosts,
} from "@/lib/blog";
import { BLOG_CONTENT } from "@/lib/blog-content";

interface BlogArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    return { title: "Article not found | Blueprint Blog" };
  }

  return {
    title: `${post.title} | Blueprint Blog`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      images: [{ url: post.coverImage, alt: post.coverImageAlt }],
    },
  };
}

export default async function BlogArticlePage({
  params,
}: BlogArticlePageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  const content = BLOG_CONTENT[slug];

  if (!post || !content) {
    notFound();
  }

  return (
    <MarketingShell>
      <BlogArticle post={post} related={getRelatedBlogPosts(post.slug)}>
        {content}
      </BlogArticle>
    </MarketingShell>
  );
}
