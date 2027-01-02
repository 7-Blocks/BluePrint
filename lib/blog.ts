export interface BlogPostMeta {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  /** ISO date used for the <time dateTime> attribute and ordering. */
  publishedAt: string;
  /** Human readable publication date shown in the UI. */
  publishedLabel: string;
  readingTime: string;
  coverImage: string;
  coverImageAlt: string;
}

export const BLOG_POSTS: BlogPostMeta[] = [
  {
    slug: "planning-before-development",
    title: "Why Every Software Project Needs Proper Planning Before Development",
    excerpt:
      "Unclear requirements are the most expensive bug in software. Here is what goes wrong when teams skip planning, and how scoping the work first saves time, money, and trust.",
    category: "Project planning",
    publishedAt: "2026-12-10",
    publishedLabel: "December 10, 2026",
    readingTime: "7 min read",
    coverImage: "/blog/planning-before-development.svg",
    coverImageAlt:
      "Project plan board with a completed requirements checklist next to a phased development timeline",
  },
  {
    slug: "from-idea-to-execution",
    title:
      "From Idea to Execution: How to Turn Your Software Idea into a Clear Project Blueprint",
    excerpt:
      "A practical walkthrough of taking a rough idea — validating it, finding the users, defining scope, and breaking it into development steps you can actually start.",
    category: "Product strategy",
    publishedAt: "2026-12-18",
    publishedLabel: "December 18, 2026",
    readingTime: "8 min read",
    coverImage: "/blog/idea-to-execution-blueprint.svg",
    coverImageAlt:
      "An idea node branching into feature cards and a milestone timeline to form a project blueprint",
  },
  {
    slug: "clear-software-requirements",
    title:
      "The Importance of Clear Software Requirements in Successful Product Development",
    excerpt:
      "Functional and non-functional requirements explained, the communication gaps that derail projects, and how structured requirements keep scope creep and rework under control.",
    category: "Requirements engineering",
    publishedAt: "2026-12-27",
    publishedLabel: "December 27, 2026",
    readingTime: "7 min read",
    coverImage: "/blog/clear-software-requirements.svg",
    coverImageAlt:
      "A structured requirements document shared between a client chat bubble and a developer chat bubble",
  },
];

export function getBlogPost(slug: string): BlogPostMeta | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getBlogPostSlugs(): string[] {
  return BLOG_POSTS.map((post) => post.slug);
}

export function getRelatedBlogPosts(slug: string, limit = 2): BlogPostMeta[] {
  return BLOG_POSTS.filter((post) => post.slug !== slug).slice(0, limit);
}
