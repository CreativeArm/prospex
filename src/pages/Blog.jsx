import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Calendar } from "lucide-react";
import { motion } from "framer-motion"; // Required: npm install framer-motion
import { listBlogPosts } from "../lib/blogService";

const CATEGORIES = [
  "All Posts",
  "WordPress Development",
  "Web Design",
  "Branding",
  "SEO",
];

const SIDEBAR_CATEGORY_MAP = {
  "Brand Identity Design": "Branding",
  "UI UX Design": "Web Design",
  "E-commerce Design": "Web Design",
  "Packaging & Print Design": "Web Design",
  "SEO & Performance": "SEO",
};

// Original Blog Card Design with subtle motion
function BlogCard({ post }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <Link
        to={`/blog/${post.slug ?? post.id}`}
        className="group flex flex-col overflow-hidden rounded-2xl bg-white transition-shadow hover:shadow-md"
      >
        <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
          {post.coverImage ? (
            <img
              src={post.coverImage}
              alt={post.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-slate-100 to-slate-200" />
          )}
        </div>

        <div className="flex flex-1 flex-col gap-2 p-5">
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <Calendar size={12} />
            <span>
              {post.publishedAt
                ? new Date(post.publishedAt).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })
                : "February 14, 2025"}
            </span>
          </div>

          <h3 className="text-[15px] font-semibold leading-snug text-slate-900 group-hover:text-emerald-600 transition-colors">
            {post.title}
          </h3>

          <p className="text-[13px] leading-5 text-slate-500 line-clamp-2">
            {post.excerpt ??
              "It is a long established fact that a reader will be distracted..."}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}

export default function Blog() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Posts");
  const [visibleCount, setVisibleCount] = useState(9);

  useEffect(() => {
    let isActive = true;
    async function loadPosts() {
      try {
        setLoading(true);
        const loadedPosts = await listBlogPosts();
        if (isActive) {
          setPosts(loadedPosts);
          setError("");
        }
      } catch (loadError) {
        if (isActive)
          setError(loadError.message || "Unable to load blog posts.");
      } finally {
        if (isActive) setLoading(false);
      }
    }
    loadPosts();
    return () => {
      isActive = false;
    };
  }, []);

  const filteredPosts =
    activeCategory === "All Posts"
      ? posts
      : posts.filter((p) => p.category === activeCategory);

  const visiblePosts = filteredPosts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredPosts.length;

  return (
    <div className="min-h-screen bg-[#f4f5f7] text-slate-950">
      {/* ── Page header ── */}
      <div
        className="relative bg-cover bg-center bg-no-repeat pt-28 pb-15 sm:py-40 text-center border-b border-slate-100"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1470&auto=format&fit=crop')`,
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-4 text-xs text-slate-400 tracking-wide">
            <Link to="/" className="hover:text-slate-200 transition-colors">
              Home
            </Link>
            <span className="mx-2 text-slate-300">›</span>
            <span className="text-slate-300 font-medium">Our Blog</span>
          </p>

          <h1 className="text-3xl sm:text-4xl lg:text-[60px] font-bold leading-tight tracking-tighter text-white">
            Ideas That <span>Shape Better</span>
            <br />
            Digital Experiences
          </h1>
          <p className="mt-3 text-sm text-slate-400 max-w-xs mx-auto leading-relaxed">
            The fastest and safest way to buy, sell, and manage your digital in
            one platform.
          </p>
        </motion.div>
      </div>

      {/* ── Featured hero card ── */}
      <section className="mx-auto max-w-screen-xl px-5 sm:px-10 lg:px-20 pt-10">
        <div className="mb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-full bg-white border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50 transition-colors"
          >
            ← Blog
          </Link>
        </div>

        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-slate-900 mb-6 leading-tight max-w-2xl"
        >
          Driving Innovation? We’re Engineering Your Vision.
        </motion.h2>

        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          {/* Left — featured post (Now Clickable) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Link
              to={posts[0] ? `/blog/${posts[0].slug ?? posts[0].id}` : "#"}
              className="block group overflow-hidden rounded-2xl bg-white transition-all hover:shadow-xl"
            >
              <div className="aspect-[16/10] w-full bg-slate-100 overflow-hidden">
                {posts[0]?.coverImage ? (
                  <img
                    src={posts[0].coverImage}
                    alt={posts[0].title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-slate-200 to-slate-300" />
                )}
              </div>
              <div className="p-6">
                <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-2">
                  <Calendar size={12} />
                  <span>February 14, 2025</span>
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2 group-hover:text-emerald-600 transition-colors">
                  {posts[0]?.title ?? "Design Decisions That Drive Conversions"}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed line-clamp-3">
                  {posts[0]?.excerpt ??
                    "Discover how we bridge the gap between complex engineering and seamless user experience to build products that scale."}
                </p>
              </div>
            </Link>
          </motion.div>

          {/* Right — category list */}
          <div className="flex flex-col gap-3">
            {[
              {
                icon: "✦",
                label: "Brand Identity Design",
                sub: "Technical tutorials & best practices",
              },
              {
                icon: "⊞",
                label: "UI UX Design",
                sub: "Design inspiration & UX tips",
              },
              {
                icon: "⊟",
                label: "E-commerce Design",
                sub: "Brand building & identity design",
              },
              {
                icon: "◫",
                label: "Packaging & Print Design",
                sub: "Success stories & industry trends",
              },
              {
                icon: "◎",
                label: "SEO & Performance",
                sub: "Optimisation tips & rankings",
              },
            ].map(({ icon, label, sub }, idx) => {
              const mappedCat = SIDEBAR_CATEGORY_MAP[label] ?? "All Posts";
              const isActive = activeCategory === mappedCat;
              return (
                <motion.button
                  key={label}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ x: 5 }}
                  onClick={() => {
                    setActiveCategory(mappedCat);
                    setVisibleCount(9);
                    document
                      .getElementById("blog-grid")
                      ?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-left transition-all ${
                    isActive
                      ? "bg-emerald-50 border-emerald-300"
                      : "bg-white border-slate-100 hover:border-emerald-200 hover:shadow-sm"
                  }`}
                >
                  <span className="mt-0.5 text-base text-violet-400 shrink-0">
                    {icon}
                  </span>
                  <div>
                    <p
                      className={`text-[13px] font-semibold ${isActive ? "text-emerald-700" : "text-slate-800"}`}
                    >
                      {label}
                    </p>
                    <p className="text-[11px] text-slate-400">{sub}</p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Blog grid ── */}
      <section
        id="blog-grid"
        className="mx-auto max-w-screen-xl px-5 sm:px-10 lg:px-20 py-14"
      >
        {/* Category filter tabs */}
        <div className="mb-8 flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setVisibleCount(9);
              }}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                activeCategory === cat
                  ? "bg-slate-900 text-white"
                  : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:text-slate-900"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="h-[340px] animate-pulse rounded-2xl bg-white"
              />
            ))}
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-rose-100 bg-rose-50 px-6 py-5 text-sm text-rose-700">
            {error}
          </div>
        ) : (
          <>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visiblePosts.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>

            {hasMore && (
              <div className="mt-12 flex justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setVisibleCount((c) => c + 9)}
                  className="rounded-full bg-slate-900 px-10 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-slate-700"
                >
                  Load More
                </motion.button>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
