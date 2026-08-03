import { Link } from "react-router-dom";

function formatDate(date) {
  return new Date(date).toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function BlogCard({ post }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
      {/* Thumbnail */}
      <Link
        to={`/blog/${post.slug}`}
        className="block h-48 w-full overflow-hidden"
      >
        <img
          src={post.coverImage}
          alt={post.title}
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
        />
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
        {/* Title */}
        <Link to={`/blog/${post.slug}`}>
          <h3 className="text-[15px] font-semibold leading-snug text-slate-900 transition-colors hover:text-emerald-700 line-clamp-2">
            {post.title}
          </h3>
        </Link>

        {/* Excerpt */}
        <p className="mt-2 text-[13px] leading-5 text-slate-500 line-clamp-3">
          {post.excerpt}
        </p>

        {/* Footer */}
        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          {/* Author */}
          <div className="flex min-w-0 items-center gap-2">
            <img
              src={post.authorAvatar}
              alt={post.authorName}
              className="h-7 w-7 shrink-0 rounded-full object-cover"
            />
            <div className="flex min-w-0 items-center gap-1 text-[12px] text-slate-500">
              <span className="truncate font-medium text-slate-700">
                {post.authorName}
              </span>
              <span className="shrink-0">•</span>
              <span className="shrink-0">{formatDate(post.publishedAt)}</span>
            </div>
          </div>

          {/* Read More CTA */}
          <Link
            to={`/blog/${post.slug}`}
            className="shrink-0 rounded-full bg-slate-900 px-4 py-1.5 text-[12px] font-semibold text-white transition-colors hover:bg-emerald-700"
          >
            Read More
          </Link>
        </div>
      </div>
    </article>
  );
}
