import { useEffect, useState } from "react";
import { Instagram, Twitter, Facebook } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import BlogCard from "../components/blog/BlogCard";
import BlogContent from "../components/blog/BlogContent";
import { getBlogPostBySlug, listBlogPosts } from "../lib/blogService";
import useMetaTags from "../hooks/useMetaTags";

function formatDate(date) {
  return new Date(date).toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatShortDate(date) {
  return new Date(date).toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function BlogDetail() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useMetaTags(
    post
      ? {
          title: `${post.title} | Prospex Digitas`,
          description: post.excerpt,
          image: post.coverImage,
          url: typeof window !== "undefined" ? window.location.href : "",
          type: "article",
        }
      : null
  );

  useEffect(() => {
    let isActive = true;

    async function loadPost() {
      try {
        setLoading(true);
        const [selectedPost, allPosts] = await Promise.all([
          getBlogPostBySlug(slug),
          listBlogPosts(),
        ]);

        if (!selectedPost) {
          throw new Error("Blog post could not be found.");
        }

        if (isActive) {
          setPost(selectedPost);
          setRelatedPosts(allPosts.filter((entry) => entry.slug !== slug).slice(0, 3));
          setError("");
        }
      } catch (err) {
        if (isActive) {
          setError(err.message || "Unable to load this blog post.");
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }

    loadPost();
    window.scrollTo({ top: 0, behavior: "smooth" });

    return () => {
      isActive = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="bg-white px-4 pb-20 pt-28 sm:px-6 sm:pt-36">
        <div className="mx-auto max-w-3xl animate-pulse space-y-5">
          <div className="mx-auto h-7 w-36 rounded-full bg-slate-100" />
          <div className="h-12 w-full rounded bg-slate-100" />
          <div className="mx-auto h-5 w-2/3 rounded bg-slate-100" />
          <div className="h-[260px] sm:h-[420px] w-full rounded bg-slate-100" />
        </div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="bg-white px-6 pb-20 pt-28 sm:pt-36 text-center">
        <h1 className="text-2xl font-semibold text-slate-900">Post not found</h1>
        <p className="mt-3 text-sm text-slate-500">{error}</p>
        <Link
          to="/blog"
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 hover:text-emerald-700"
        >
          &larr; Back to Blog
        </Link>
      </div>
    );
  }

  const tagList = post.tags || [];

  const shareLinks = (direction) => (
    <div className={direction === "row" ? "flex flex-wrap gap-4 sm:gap-6" : "flex flex-col gap-4"}>
      <a
        href="https://www.instagram.com"
        target="_blank"
        rel="noreferrer"
        className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-slate-500 transition-colors hover:text-slate-900"
      >
        <Instagram size={13} strokeWidth={1.5} /> Instagram
      </a>
      <a
        href="https://twitter.com"
        target="_blank"
        rel="noreferrer"
        className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-slate-500 transition-colors hover:text-slate-900"
      >
        <Twitter size={13} strokeWidth={1.5} /> Twitter
      </a>
      <a
        href="https://facebook.com"
        target="_blank"
        rel="noreferrer"
        className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-slate-500 transition-colors hover:text-slate-900"
      >
        <Facebook size={13} strokeWidth={1.5} /> Facebook
      </a>
    </div>
  );

  return (
    <div className="bg-white text-slate-950">
      <header className="mx-auto max-w-3xl px-4 pt-28 text-center sm:px-10 sm:pt-36">
        <span className="inline-block rounded-full border border-slate-300 px-4 py-1.5 text-xs font-medium text-slate-600">
          {formatDate(post.publishedAt)}
        </span>
        <h1 className="mt-5 text-2xl font-bold leading-tight text-slate-950 break-words sm:text-4xl lg:text-5xl">
          {post.title}
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-slate-500 sm:text-[15px] sm:leading-7">
          {post.excerpt}
        </p>
      </header>

      <div className="mt-8 w-full sm:mt-10">
        <img
          src={post.coverImage}
          alt={post.title}
          className="h-[220px] sm:h-[360px] md:h-[480px] w-full object-cover"
        />
      </div>

      <div className="mx-auto mt-10 max-w-5xl px-4 pb-16 sm:mt-14 sm:px-10 lg:px-8">
        <div className="flex flex-col lg:grid lg:grid-cols-[110px_1fr_190px] lg:gap-10">
          <aside className="hidden pt-1 lg:block">
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.22em] text-slate-400">
              Share
            </p>
            {shareLinks("col")}
          </aside>

          <article className="min-w-0 w-full">
            <BlogContent content={post.content} />
          </article>

          <aside className="hidden pt-1 lg:flex lg:flex-col lg:gap-5">
            <div className="space-y-3 rounded-2xl bg-[#f7f8fb] p-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-slate-400">
                Details
              </p>
              <div className="flex justify-between text-[11px]">
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                  Date
                </span>
                <span className="text-slate-700">{formatShortDate(post.publishedAt)}</span>
              </div>
              <div className="flex justify-between text-[11px]">
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                  Category
                </span>
                <span className="text-slate-700">{post.category}</span>
              </div>
              <div className="flex justify-between text-[11px]">
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                  Reading Time
                </span>
                <span className="text-slate-700">{post.readTime}</span>
              </div>
            </div>

            <div className="space-y-3 rounded-2xl bg-[#f7f8fb] p-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-slate-400">
                Author
              </p>
              <div className="flex items-center gap-3">
                <img
                  src={post.authorAvatar}
                  alt={post.authorName}
                  className="h-9 w-9 shrink-0 rounded-full object-cover"
                />
                <div>
                  <p className="text-[13px] font-semibold text-slate-900">{post.authorName}</p>
                  {post.authorRole && (
                    <p className="text-[11px] text-slate-500">{post.authorRole}</p>
                  )}
                </div>
              </div>
            </div>

            {tagList.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {tagList.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-medium text-slate-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </aside>
        </div>

        <div className="mt-10 flex flex-col gap-5 lg:hidden">
          <div className="rounded-2xl bg-[#f7f8fb] p-5">
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.22em] text-slate-400">
              Share
            </p>
            {shareLinks("row")}
          </div>

          <div className="space-y-3 rounded-2xl bg-[#f7f8fb] p-5">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-slate-400">
              Details
            </p>
            <div className="flex justify-between text-[11px]">
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                Date
              </span>
              <span className="text-slate-700">{formatShortDate(post.publishedAt)}</span>
            </div>
            <div className="flex justify-between text-[11px]">
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                Category
              </span>
              <span className="text-slate-700">{post.category}</span>
            </div>
            <div className="flex justify-between text-[11px]">
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                Reading Time
              </span>
              <span className="text-slate-700">{post.readTime}</span>
            </div>
          </div>

          <div className="space-y-3 rounded-2xl bg-[#f7f8fb] p-5">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-slate-400">
              Author
            </p>
            <div className="flex items-center gap-3">
              <img
                src={post.authorAvatar}
                alt={post.authorName}
                className="h-9 w-9 shrink-0 rounded-full object-cover"
              />
              <div>
                <p className="text-[13px] font-semibold text-slate-900">{post.authorName}</p>
                {post.authorRole && (
                  <p className="text-[11px] text-slate-500">{post.authorRole}</p>
                )}
              </div>
            </div>
          </div>

          {tagList.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {tagList.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-medium text-slate-600"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {relatedPosts.length > 0 && (
        <section className="bg-[#f4f5f7] px-6 py-16 sm:px-10 lg:px-16">
          <div className="mx-auto max-w-5xl">
            <h2 className="mb-10 text-center text-3xl font-semibold text-slate-300 sm:text-4xl">
              Related Post
            </h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {relatedPosts.map((relatedPost) => (
                <BlogCard key={relatedPost.id} post={relatedPost} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
