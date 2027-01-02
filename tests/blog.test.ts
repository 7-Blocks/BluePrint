import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import BlogPage from "../app/blog/page";
import { BLOG_CONTENT } from "../lib/blog-content";
import { BlogArticle } from "../components/blog/blog-article";
import { BLOG_POSTS, getBlogPost, getBlogPostSlugs } from "../lib/blog";

const repoRoot = path.resolve(__dirname, "..");

describe("blog post metadata", () => {
  it("publishes three articles with complete metadata", () => {
    expect(BLOG_POSTS).toHaveLength(3);

    for (const post of BLOG_POSTS) {
      expect(post.slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      expect(post.title.length).toBeGreaterThan(20);
      expect(post.excerpt.length).toBeGreaterThan(60);
      expect(post.category.length).toBeGreaterThan(0);
      expect(post.publishedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(post.publishedLabel.length).toBeGreaterThan(0);
      expect(post.readingTime).toMatch(/^\d+ min read$/);
      expect(post.coverImageAlt.length).toBeGreaterThan(20);
    }
  });

  it("uses unique slugs and unique cover images", () => {
    const slugs = getBlogPostSlugs();
    const covers = BLOG_POSTS.map((post) => post.coverImage);

    expect(new Set(slugs).size).toBe(slugs.length);
    expect(new Set(covers).size).toBe(covers.length);
  });

  it("ships every cover image as an optimised asset in public/", () => {
    for (const post of BLOG_POSTS) {
      expect(post.coverImage.startsWith("/blog/")).toBe(true);

      const assetPath = path.join(repoRoot, "public", post.coverImage);
      expect(existsSync(assetPath)).toBe(true);

      const bytes = statSync(assetPath).size;
      // Cover images are lightweight SVG illustrations, never large bitmaps.
      expect(bytes).toBeGreaterThan(500);
      expect(bytes).toBeLessThan(50_000);

      const source = readFileSync(assetPath, "utf8");
      expect(source).toContain('viewBox="0 0 1200 630"');
      expect(source).toContain("<title");
      expect(source).toContain("<desc");
    }
  });

  it("resolves posts by slug", () => {
    for (const post of BLOG_POSTS) {
      expect(getBlogPost(post.slug)).toEqual(post);
    }
    expect(getBlogPost("does-not-exist")).toBeUndefined();
  });
});

describe("blog article content", () => {
  it("provides substantial, structured content for every article", () => {
    for (const post of BLOG_POSTS) {
      const content = BLOG_CONTENT[post.slug];
      expect(content).toBeTruthy();

      const html = renderToStaticMarkup(React.createElement("div", null, content));

      // Meaningful body copy.
      const text = html.replace(/<[^>]+>/g, " ");
      expect(text.length).toBeGreaterThan(3000);

      // Headings, lists, links and images are all supported inside articles.
      expect((html.match(/<h2/g) ?? []).length).toBeGreaterThanOrEqual(4);
      expect(html).toContain("<ul");
      expect(html).toContain("<li");
      expect(html).toContain('href="/');
      expect(html).toContain("<img");
      expect(html).toContain("<figcaption");
      // Every inline image carries descriptive alt text.
      expect(html).not.toMatch(/alt=""/);
    }
  });
});

describe("blog listing page", () => {
  it("renders the heading, intro and a card per article", () => {
    const html = renderToStaticMarkup(React.createElement(BlogPage));

    expect(html).toContain("Blueprint Blog");
    expect(html).toContain("Insights for building better software.");

    for (const post of BLOG_POSTS) {
      expect(html).toContain(`href="/blog/${post.slug}"`);
      expect(html).toContain(post.coverImage);
      expect(html).toContain(post.coverImageAlt);
      expect(html).toContain(post.publishedLabel);
      expect(html).toContain(post.readingTime);
    }

    expect(html).toContain("Read article");
  });
});

describe("individual blog pages", () => {
  it("renders title, cover image, date, reading time, back link and CTA", () => {
    for (const post of BLOG_POSTS) {
      const html = renderToStaticMarkup(
        React.createElement(
          BlogArticle as React.ComponentType<{ post: typeof post }>,
          { post },
          BLOG_CONTENT[post.slug]
        )
      );

      expect(html).toContain("<h1");
      expect(html).toContain(post.title);
      expect(html).toContain(post.coverImage);
      expect(html).toContain(post.coverImageAlt);
      expect(html).toContain(`dateTime="${post.publishedAt}"`);
      expect(html).toContain(post.readingTime);
      expect(html).toContain('href="/blog"');
      expect(html).toContain("Back to all articles");
      expect(html).toContain("Try Blueprint");
    }
  });

  it("pre-renders every slug and handles unknown slugs", () => {
    const pageSource = readFileSync(
      path.join(repoRoot, "app/blog/[slug]/page.tsx"),
      "utf8"
    );

    expect(pageSource).toContain("generateStaticParams");
    expect(pageSource).toContain("BLOG_POSTS.map");
    expect(pageSource).toContain("notFound()");
    expect(pageSource).toContain("MarketingShell");
    expect(pageSource).not.toMatch(/<footer\b/);
  });
});

describe("blog navigation", () => {
  it("links to /blog from the shared navigation and footer", () => {
    const navSource = readFileSync(
      path.join(repoRoot, "components/landing/nav.tsx"),
      "utf8"
    );
    const footerConfig = readFileSync(
      path.join(repoRoot, "lib/landing-footer.ts"),
      "utf8"
    );

    expect(navSource).toContain('{ label: "Blog", href: "/blog" }');
    expect(footerConfig).toContain('{ label: "Blog", href: "/blog" }');
    // The blog entry is a real destination, not a "coming soon" placeholder.
    expect(footerConfig).not.toContain('label: "Blog", comingSoon: true');
  });

  it("exposes the blog link on every marketing page via the shared shell", () => {
    const html = renderToStaticMarkup(React.createElement(BlogPage));

    expect(html).toContain('aria-label="Primary"');
    expect(html).toContain('aria-label="Footer"');
    expect(html).toContain('href="/blog"');
  });
});
