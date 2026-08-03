import { seedPosts, slugify } from "./blogSeed";
import { normalizeExternalImageUrl } from "./imageHelpers";

const STORAGE_KEY = "prospex-blog-posts";
const SESSION_KEY = "prospex-blog-admin-session";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

export function isSupabaseConfigured() {
  return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
}

function isBrowser() {
  return typeof window !== "undefined";
}

function cloneSeedPosts() {
  return seedPosts.map((post) => ({ ...post, tags: [...(post.tags || [])] }));
}

function normalizePost(post) {
  const normalizedTitle = (post.title || "").trim();
  const normalizedSlug = slugify(post.slug || normalizedTitle);

  return {
    id: post.id || `post-${Date.now()}`,
    slug: normalizedSlug,
    title: normalizedTitle,
    excerpt: (post.excerpt || "").trim(),
    category: (post.category || "Blog").trim(),
    coverImage: normalizeExternalImageUrl(post.coverImage || ""),
    authorName: (post.authorName || "Prospex Editorial").trim(),
    authorRole: (post.authorRole || "Editorial Team").trim(),
    authorAvatar: (post.authorAvatar || "/icon1.png").trim(),
    readTime: (post.readTime || "5 min read").trim(),
    publishedAt: post.publishedAt || new Date().toISOString(),
    status: post.status === "draft" ? "draft" : "published",
    featured: Boolean(post.featured),
    tags: Array.isArray(post.tags)
      ? post.tags.map((tag) => tag.trim()).filter(Boolean)
      : String(post.tags || "")
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean),
    content: post.content || "",
    createdAt: post.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

function ensureLocalPosts() {
  if (!isBrowser()) {
    return cloneSeedPosts();
  }

  const savedPosts = window.localStorage.getItem(STORAGE_KEY);

  if (!savedPosts) {
    const initialPosts = cloneSeedPosts();
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initialPosts));
    return initialPosts;
  }

  try {
    const parsedPosts = JSON.parse(savedPosts);
    return Array.isArray(parsedPosts) && parsedPosts.length
      ? parsedPosts
      : cloneSeedPosts();
  } catch {
    const fallbackPosts = cloneSeedPosts();
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fallbackPosts));
    return fallbackPosts;
  }
}

function saveLocalPosts(posts) {
  if (isBrowser()) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  }

  return posts;
}

function sortPosts(posts) {
  return [...posts].sort(
    (left, right) =>
      new Date(right.publishedAt || right.updatedAt || 0).getTime() -
      new Date(left.publishedAt || left.updatedAt || 0).getTime(),
  );
}

function mapRowToPost(row) {
  return normalizePost({
    id: row.id,
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    category: row.category,
    coverImage: row.cover_image,
    authorName: row.author_name,
    authorRole: row.author_role,
    authorAvatar: row.author_avatar,
    readTime: row.read_time,
    publishedAt: row.published_at,
    status: row.status,
    featured: row.featured,
    tags: row.tags,
    content: row.content,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  });
}

function mapPostToRow(post) {
  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    category: post.category,
    cover_image: post.coverImage,
    author_name: post.authorName,
    author_role: post.authorRole,
    author_avatar: post.authorAvatar,
    read_time: post.readTime,
    published_at: post.publishedAt,
    status: post.status,
    featured: post.featured,
    tags: post.tags,
    content: post.content,
    updated_at: new Date().toISOString(),
  };
}

async function requestSupabase(path, options = {}) {
  const headers = {
    apikey: SUPABASE_ANON_KEY,
    "Content-Type": "application/json",
    ...(options.accessToken
      ? { Authorization: `Bearer ${options.accessToken}` }
      : { Authorization: `Bearer ${SUPABASE_ANON_KEY}` }),
    ...options.headers,
  };

  const response = await fetch(`${SUPABASE_URL}${path}`, {
    cache: "no-store",
    ...options,
    headers,
  });

  if (!response.ok) {
    let message = "Unable to complete blog request.";

    try {
      const errorPayload = await response.json();
      message = errorPayload.message || errorPayload.error_description || message;
    } catch {
      message = await response.text();
    }

    throw new Error(message);
  }

  const contentType = response.headers.get("content-type") || "";
  return contentType.includes("application/json") ? response.json() : null;
}

export async function listBlogPosts({ includeDrafts = false } = {}) {
  if (!isSupabaseConfigured()) {
    const localPosts = ensureLocalPosts();
    const filteredPosts = includeDrafts
      ? localPosts
      : localPosts.filter((post) => post.status === "published");

    return sortPosts(filteredPosts);
  }

  const filters = includeDrafts ? "" : "&status=eq.published";
  const rows = await requestSupabase(
    `/rest/v1/blog_posts?select=*&order=published_at.desc${filters}`,
  );

  return rows.map(mapRowToPost);
}

export async function getBlogPostBySlug(slug) {
  if (!isSupabaseConfigured()) {
    return ensureLocalPosts().find((post) => post.slug === slug) || null;
  }

  const rows = await requestSupabase(
    `/rest/v1/blog_posts?select=*&slug=eq.${encodeURIComponent(slug)}&limit=1`,
  );

  return rows.length ? mapRowToPost(rows[0]) : null;
}

export async function saveBlogPost(post, accessToken) {
  const normalizedPost = normalizePost(post);

  if (!isSupabaseConfigured()) {
    const currentPosts = ensureLocalPosts();
    const duplicateSlug = currentPosts.find(
      (entry) =>
        entry.slug === normalizedPost.slug && String(entry.id) !== String(post.id),
    );

    if (duplicateSlug) {
      throw new Error("A post with this slug already exists.");
    }

    const nextPosts = sortPosts(
      currentPosts.some((entry) => String(entry.id) === String(normalizedPost.id))
        ? currentPosts.map((entry) =>
            String(entry.id) === String(normalizedPost.id) ? normalizedPost : entry,
          )
        : [normalizedPost, ...currentPosts],
    );

    saveLocalPosts(nextPosts);
    return normalizedPost;
  }

  const row = mapPostToRow(normalizedPost);

  if (post.id) {
    const response = await requestSupabase(
      `/rest/v1/blog_posts?id=eq.${encodeURIComponent(post.id)}&select=*`,
      {
        method: "PATCH",
        body: JSON.stringify(row),
        accessToken,
        headers: { Prefer: "return=representation" },
      },
    );

    return mapRowToPost(response[0]);
  }

  const response = await requestSupabase(`/rest/v1/blog_posts?select=*`, {
    method: "POST",
    body: JSON.stringify(row),
    accessToken,
    headers: { Prefer: "return=representation" },
  });

  return mapRowToPost(response[0]);
}

export async function deleteBlogPost(id, accessToken) {
  if (!isSupabaseConfigured()) {
    const nextPosts = ensureLocalPosts().filter(
      (post) => String(post.id) !== String(id),
    );
    saveLocalPosts(nextPosts);
    return true;
  }

  await requestSupabase(`/rest/v1/blog_posts?id=eq.${encodeURIComponent(id)}`, {
    method: "DELETE",
    accessToken,
    headers: { Prefer: "return=minimal" },
  });

  return true;
}

export async function signInBlogAdmin(email, password) {
  if (!isSupabaseConfigured()) {
    const demoSession = {
      access_token: "demo-mode-token",
      user: { email: email || "demo@local.blog" },
      mode: "demo",
    };

    if (isBrowser()) {
      window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(demoSession));
    }

    return demoSession;
  }

  const response = await fetch(
    `${SUPABASE_URL}/auth/v1/token?grant_type=password`,
    {
      method: "POST",
      headers: {
        apikey: SUPABASE_ANON_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    },
  );

  if (!response.ok) {
    let message = "Unable to sign in.";

    try {
      const errorPayload = await response.json();
      message = errorPayload.msg || errorPayload.error_description || message;
    } catch {
      message = await response.text();
    }

    throw new Error(message);
  }

  const payload = await response.json();

  if (isBrowser()) {
    window.sessionStorage.setItem(
      SESSION_KEY,
      JSON.stringify({
        access_token: payload.access_token,
        user: payload.user,
        mode: "supabase",
      }),
    );
  }

  return payload;
}

export function getStoredBlogAdminSession() {
  if (!isBrowser()) {
    return null;
  }

  const savedSession = window.sessionStorage.getItem(SESSION_KEY);

  if (!savedSession) {
    return null;
  }

  try {
    return JSON.parse(savedSession);
  } catch {
    return null;
  }
}

export function signOutBlogAdmin() {
  if (isBrowser()) {
    window.sessionStorage.removeItem(SESSION_KEY);
  }
}

export function getBlogBackendLabel() {
  return isSupabaseConfigured() ? "Supabase" : "Local demo mode";
}
