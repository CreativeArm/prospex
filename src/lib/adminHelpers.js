// src/lib/adminHelpers.js
// Shared data helpers for the blog admin panel.

export function createEmptyPost() {
  return {
    id: "",
    title: "",
    slug: "",
    excerpt: "",
    category: "Blog",
    coverImage: "",
    authorName: "Prospex Editorial",
    authorRole: "Editorial Team",
    authorAvatar: "/icon1.png",
    readTime: "5 min read",
    publishedAt: new Date().toISOString().slice(0, 16),
    status: "draft",
    featured: false,
    tags: "AI, Strategy",
    content: "",
  };
}

export function toInputDateTime(value) {
  if (!value) return "";
  return new Date(value).toISOString().slice(0, 16);
}

export function formatDisplayDate(value) {
  if (!value) return "Not scheduled";
  return new Date(value).toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function mapPostToForm(post) {
  return {
    id: post.id || "",
    title: post.title || "",
    slug: post.slug || "",
    excerpt: post.excerpt || "",
    category: post.category || "Blog",
    coverImage: post.coverImage || "",
    authorName: post.authorName || "Prospex Editorial",
    authorRole: post.authorRole || "Editorial Team",
    authorAvatar: post.authorAvatar || "/icon1.png",
    readTime: post.readTime || "5 min read",
    publishedAt: toInputDateTime(post.publishedAt),
    status: post.status || "draft",
    featured: Boolean(post.featured),
    tags: Array.isArray(post.tags) ? post.tags.join(", ") : post.tags || "",
    content: post.content || "",
  };
}

export function baseInputClasses() {
  return "w-full rounded-xl border border-white/10 bg-[#12171f] px-4 py-3.5 text-sm text-slate-100 transition-all outline-none placeholder:text-slate-500 focus:border-emerald-500/60 focus:ring-4 focus:ring-emerald-500/10";
}
