// src/components/admin/LivePreview.jsx
// Right sidebar: live card preview, word count, visibility, and logout button.

import { LogOut } from "lucide-react";

export default function LivePreview({
  form,
  previewData,
  onLogout,
  isLightTheme,
}) {
  const wordCount = form.content
    ? form.content.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length
    : 0;

  const theme = isLightTheme
    ? {
        panel:
          "rounded-2xl border border-slate-200 bg-white p-8 text-slate-950 shadow-[0_20px_60px_rgba(15,23,42,0.08)]",
        title:
          "mb-8 text-[10px] font-bold uppercase tracking-[0.3em] text-emerald-700",
        card: "group overflow-hidden rounded-xl border border-slate-200 bg-white",
        imageWrap: "h-48 overflow-hidden bg-slate-100",
        tag: "rounded-md bg-slate-100 px-2 py-1 text-[9px] font-bold uppercase tracking-tighter text-slate-500",
        heading: "mb-3 line-clamp-2 text-lg font-bold leading-tight text-slate-950",
        excerpt: "line-clamp-2 text-xs leading-relaxed text-slate-500",
        border: "mt-6 flex items-center gap-3 border-t border-slate-100 pt-6",
        avatar: "h-8 w-8 overflow-hidden rounded-full border border-slate-200 bg-slate-100",
        author: "text-[10px] font-bold text-slate-900",
        meta: "text-[9px] text-slate-500",
        statCard: "rounded-xl border border-slate-200 bg-slate-50 p-4",
        statLabel:
          "text-[9px] font-bold uppercase tracking-widest text-slate-500",
        statValue: "mt-1 text-sm font-semibold text-slate-900",
        logout:
          "flex w-full items-center justify-center gap-2 py-4 text-sm font-semibold text-slate-500 transition-colors hover:text-rose-500",
      }
    : {
        panel:
          "rounded-2xl border border-white/8 bg-[#0f141b] p-8 text-white shadow-[0_20px_60px_rgba(0,0,0,0.28)]",
        title:
          "mb-8 text-[10px] font-bold uppercase tracking-[0.3em] text-emerald-400",
        card:
          "group overflow-hidden rounded-xl border border-white/10 bg-[#12171f]",
        imageWrap: "h-48 overflow-hidden bg-slate-900",
        tag: "rounded-md bg-white/[0.06] px-2 py-1 text-[9px] font-bold uppercase tracking-tighter text-slate-400",
        heading: "mb-3 line-clamp-2 text-lg font-bold leading-tight text-slate-100",
        excerpt: "line-clamp-2 text-xs leading-relaxed text-slate-400",
        border: "mt-6 flex items-center gap-3 border-t border-white/8 pt-6",
        avatar: "h-8 w-8 overflow-hidden rounded-full border border-white/10 bg-slate-800",
        author: "text-[10px] font-bold text-slate-100",
        meta: "text-[9px] text-slate-500",
        statCard: "rounded-xl border border-white/8 bg-white/[0.03] p-4",
        statLabel:
          "text-[9px] font-bold uppercase tracking-widest text-slate-500",
        statValue: "mt-1 text-sm font-semibold text-slate-100",
        logout:
          "flex w-full items-center justify-center gap-2 py-4 text-sm font-semibold text-slate-500 transition-colors hover:text-rose-400",
      };

  return (
    <aside className="hidden xl:block">
      <div className="sticky top-32 space-y-6">
        <div className={theme.panel}>
          <h3 className={theme.title}>Live Card Preview</h3>

          <div className={theme.card}>
            <div className={theme.imageWrap}>
              <img
                src={previewData.coverImage}
                alt="Cover preview"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>

            <div className="p-6">
              <div className="mb-3 flex gap-2">
                {previewData.tags.slice(0, 2).map((tag) => (
                  <span key={tag} className={theme.tag}>
                    #{tag}
                  </span>
                ))}
              </div>

              <h4 className={theme.heading}>{previewData.title}</h4>
              <p className={theme.excerpt}>{previewData.excerpt}</p>

              <div className={theme.border}>
                <div className={theme.avatar}>
                  <img
                    src={form.authorAvatar}
                    className="h-full w-full object-cover"
                    alt={form.authorName}
                  />
                </div>
                <div>
                  <p className={theme.author}>{form.authorName}</p>
                  <p className={theme.meta}>
                    {form.readTime} · {previewData.category}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4">
            <div className={theme.statCard}>
              <p className={theme.statLabel}>Visibility</p>
              <p className={theme.statValue}>
                {form.status === "published" ? "Public" : "Internal"}
              </p>
            </div>
            <div className={theme.statCard}>
              <p className={theme.statLabel}>Word Count</p>
              <p className={theme.statValue}>{wordCount}</p>
            </div>
          </div>
        </div>

        <button type="button" onClick={onLogout} className={theme.logout}>
          <LogOut size={16} /> Terminate Session
        </button>
      </div>
    </aside>
  );
}
