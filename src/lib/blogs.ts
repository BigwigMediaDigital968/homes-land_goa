import { cache } from "react";

export interface BlogListItem {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  author: string;
  tags: string[];
  coverImage: string;
  coverImageAlt?: string;
  datePublished: string;
}

/**
 * Keep only what a card needs. Each post carries its full HTML `content`,
 * which would otherwise be serialised into the page data for every post on
 * the index — megabytes of markup nothing on this page renders.
 */
const toListItem = (b: BlogListItem & { content?: string }): BlogListItem => ({
  _id: b._id,
  title: b.title,
  slug: b.slug,
  excerpt: b.excerpt,
  author: b.author,
  tags: b.tags ?? [],
  coverImage: b.coverImage,
  coverImageAlt: b.coverImageAlt,
  datePublished: b.datePublished,
});

/**
 * Server-side fetch, always fresh (no cache).
 * Returns null on failure so the page can fall back to a client fetch rather
 * than caching an empty index.
 */
export async function getBlogs(): Promise<BlogListItem[] | null> {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE}/blog/viewblog`,
      { cache: "no-store" },
    );
    if (!res.ok) return null;

    return normalizeBlogs(await res.json());
  } catch {
    return null;
  }
}

/** Full post as /blogs/[slug] uses it. */
export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogPost extends BlogListItem {
  content: string;
  faqs: BlogFaq[];
  lastUpdated?: string;
}

/**
 * cache() shares one request between generateMetadata and the page, and the
 * fetch itself is not cached, so edits show immediately.
 */
export const getBlog = cache(async (slug: string): Promise<BlogPost | null> => {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE}/blog/${slug}`,
      { cache: "no-store" },
    );
    if (!res.ok) return null;

    const data = await res.json();
    return data?.slug ? { ...data, tags: data.tags ?? [], faqs: data.faqs ?? [] } : null;
  } catch {
    return null;
  }
});

/**
 * Related posts for a blog, always fresh. Expects an array of posts
 * (same shape as /blog/viewblog). Returns [] on failure so the sidebar just
 * hides the section.
 */
export async function getRelatedBlogs(slug: string): Promise<BlogListItem[]> {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE}/blog/related/${slug}`,
      { cache: "no-store" },
    );
    if (!res.ok) return [];

    return normalizeBlogs(await res.json());
  } catch {
    return [];
  }
}

/** Rough reading time at ~200 words a minute. */
export function readingMinutes(html: string) {
  const words = html.replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean);
  return Math.max(1, Math.round(words.length / 200));
}

export function normalizeBlogs(data: unknown): BlogListItem[] {
  if (!Array.isArray(data)) return [];
  return data.map(toListItem);
}

/**
 * Fixed locale and timezone so the server and the browser format the date
 * identically — otherwise React reports a hydration mismatch.
 */
const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function formatBlogDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : dateFormatter.format(date);
}
