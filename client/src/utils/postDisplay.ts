import type { CSSProperties } from "react";

/** Mock posts use `category: string`; API posts use populated `{ name, color, ... }`. */
export function getPostCategoryName(post: { category?: unknown; categoryColor?: string }): string {
  const c = post.category as { name?: string } | string | null | undefined;
  if (c == null || c === "") return "News";
  if (typeof c === "string") return c;
  if (typeof c === "object" && c && "name" in c && c.name) return String(c.name);
  return "News";
}

export function getPostCategoryBadgeProps(post: {
  category?: unknown;
  categoryColor?: string;
}): { className: string; style?: CSSProperties } {
  const base = "text-primary-foreground";
  const c = post.category as { color?: string } | string | null | undefined;
  if (c && typeof c === "object" && "color" in c && c.color != null) {
    const col = String(c.color);
    if (col.startsWith("#")) {
      return { className: base, style: { backgroundColor: col } };
    }
    if (col.startsWith("bg-")) {
      return { className: `${col} ${base}`, style: undefined };
    }
  }
  const legacy = post.categoryColor;
  if (legacy && String(legacy).startsWith("bg-")) {
    return { className: `${legacy} ${base}`, style: undefined };
  }
  return { className: `bg-primary ${base}`, style: undefined };
}

export function getPostImageUrl(post: { featuredImage?: string; image?: string }): string {
  return post.featuredImage || post.image || "https://placehold.co/800x500/e2e8f0/64748b?text=News";
}

export function getPostAuthorDisplayName(post: { author?: unknown }): string {
  const a = post.author as { name?: string } | string | undefined;
  if (a && typeof a === "object" && a.name) return a.name;
  if (typeof a === "string") return a;
  return "Staff";
}

export function getPostDisplayDate(post: { date?: string; createdAt?: string | Date }): string {
  if (post.date) return post.date;
  if (post.createdAt) {
    try {
      return new Date(post.createdAt).toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    } catch {
      return "";
    }
  }
  return "";
}

export function getPostViews(post: { views?: number }): number {
  return typeof post.views === "number" ? post.views : 0;
}
