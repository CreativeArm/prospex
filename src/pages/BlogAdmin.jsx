import { useEffect, useMemo, useState } from "react";
import {
  deleteBlogPost,
  getStoredBlogAdminSession,
  isSupabaseConfigured,
  listBlogPosts,
  saveBlogPost,
  signOutBlogAdmin,
} from "../lib/blogService";
import { slugify } from "../lib/blogSeed";
import { normalizeExternalImageUrl } from "../lib/imageHelpers";
import { createEmptyPost, mapPostToForm } from "../lib/adminHelpers";

import LoginScreen from "../components/admin/LoginScreen";
import AdminHeader from "../components/admin/AdminHeader";
import PostLibrary from "../components/admin/PostLibrary";
import PostEditor from "../components/admin/PostEditor";
import LivePreview from "../components/admin/LivePreview";

const ADMIN_THEME_STORAGE_KEY = "prospex-blog-admin-theme";

export default function BlogAdmin() {
  const [posts, setPosts] = useState([]);
  const [form, setForm] = useState(createEmptyPost);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [isLightTheme, setIsLightTheme] = useState(false);

  const needsAuth = isSupabaseConfigured();

  const publishedCount = useMemo(
    () => posts.filter((post) => post.status === "published").length,
    [posts],
  );
  const draftCount = useMemo(
    () => posts.filter((post) => post.status === "draft").length,
    [posts],
  );

  const previewData = useMemo(
    () => ({
      ...form,
      title: form.title || "Your Captivating Title Here",
      category: form.category || "Design",
      tags: String(form.tags || "")
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      coverImage:
        normalizeExternalImageUrl(form.coverImage) ||
        "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=800&q=80",
    }),
    [form],
  );

  useEffect(() => {
    const savedSession = getStoredBlogAdminSession();
    if (savedSession) {
      setSession(savedSession);
    }

    if (typeof window !== "undefined") {
      const savedTheme = window.localStorage.getItem(ADMIN_THEME_STORAGE_KEY);
      setIsLightTheme(savedTheme === "light");
    }
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(
        ADMIN_THEME_STORAGE_KEY,
        isLightTheme ? "light" : "dark",
      );
    }
  }, [isLightTheme]);

  useEffect(() => {
    if (needsAuth && !session?.access_token) {
      setLoading(false);
      return;
    }

    let active = true;

    (async () => {
      try {
        setLoading(true);
        const adminPosts = await listBlogPosts({ includeDrafts: true });

        if (!active) {
          return;
        }

        setPosts(adminPosts);
        setForm(adminPosts[0] ? mapPostToForm(adminPosts[0]) : createEmptyPost());
      } catch (err) {
        if (active) {
          setError(err.message || "Failed to load posts.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    })();

    return () => {
      active = false;
    };
  }, [needsAuth, session]);

  function flashStatus(message) {
    setStatusMessage(message);
    window.setTimeout(() => setStatusMessage(""), 3000);
  }

  async function handleSave(e) {
    e?.preventDefault();

    try {
      setSaving(true);
      setError("");

      const savedPost = await saveBlogPost(
        {
          ...form,
          slug: slugify(form.slug || form.title),
          publishedAt: form.publishedAt
            ? new Date(form.publishedAt).toISOString()
            : new Date().toISOString(),
        },
        session?.access_token,
      );

      const refreshed = await listBlogPosts({ includeDrafts: true });
      setPosts(refreshed);

      const selectedPost =
        refreshed.find((post) => String(post.id) === String(savedPost.id)) ||
        refreshed[0];

      setForm(selectedPost ? mapPostToForm(selectedPost) : createEmptyPost());
      flashStatus("Changes synchronized successfully.");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!form.id) {
      return;
    }

    const shouldDelete = window.confirm(
      "Delete this post permanently? This action cannot be undone.",
    );

    if (!shouldDelete) {
      return;
    }

    try {
      setDeleting(true);
      setError("");
      await deleteBlogPost(form.id, session?.access_token);

      const refreshed = await listBlogPosts({ includeDrafts: true });
      setPosts(refreshed);
      setForm(refreshed[0] ? mapPostToForm(refreshed[0]) : createEmptyPost());
      flashStatus("Post deleted successfully.");
    } catch (err) {
      setError(err.message || "Unable to delete this post.");
    } finally {
      setDeleting(false);
    }
  }

  function handleLogout() {
    signOutBlogAdmin();
    setSession(null);
  }

  if (needsAuth && !session?.access_token) {
    return <LoginScreen onLogin={setSession} />;
  }

  const shellClasses = isLightTheme
    ? "min-h-screen bg-[#f4f7fb] font-sans text-slate-900"
    : "min-h-screen bg-[#090d12] font-sans text-slate-100";

  return (
    <div className={shellClasses} data-admin-page>
      <AdminHeader
        saving={saving}
        deleting={deleting}
        statusMessage={statusMessage}
        onNewPost={() => {
          setError("");
          setForm(createEmptyPost());
        }}
        onSave={handleSave}
        onDelete={handleDelete}
        onToggleTheme={() => setIsLightTheme((current) => !current)}
        isLightTheme={isLightTheme}
        canDelete={Boolean(form.id)}
      />

      <main className="mx-auto max-w-[1700px] px-6 py-8 lg:px-8">
        {loading ? (
          <div
            className={`flex items-center justify-center py-32 text-sm ${
              isLightTheme ? "text-slate-500" : "text-slate-500"
            }`}
          >
            Loading posts...
          </div>
        ) : (
          <div className="grid gap-6 xl:grid-cols-[320px_minmax(0,1fr)_380px]">
            <PostLibrary
              posts={posts}
              activeId={form.id}
              publishedCount={publishedCount}
              draftCount={draftCount}
              onSelect={(post) => {
                setError("");
                setForm(mapPostToForm(post));
              }}
              isLightTheme={isLightTheme}
            />

            <PostEditor
              form={form}
              setForm={setForm}
              onSubmit={handleSave}
              error={error}
              isLightTheme={isLightTheme}
            />

            <LivePreview
              form={form}
              previewData={previewData}
              onLogout={handleLogout}
              isLightTheme={isLightTheme}
            />
          </div>
        )}
      </main>
    </div>
  );
}
