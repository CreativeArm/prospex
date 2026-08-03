// src/components/admin/PostLibrary.jsx
// Left sidebar: post list with published / draft counts.

import { Layout } from "lucide-react";
import { formatDisplayDate } from "../../lib/adminHelpers";

export default function PostLibrary({
  posts,
  activeId,
  publishedCount,
  draftCount,
  onSelect,
  isLightTheme,
}) {
  const theme = isLightTheme
    ? {
        panel:
          "rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)]",
        title: "mb-6 flex items-center gap-2 text-xs font-bold uppercase text-slate-500",
        statCard: "flex-1 rounded-xl border border-slate-200 bg-slate-50 p-3 text-center",
        published: "text-lg font-bold text-emerald-700",
        draft: "text-lg font-bold text-slate-800",
        statLabel:
          "mt-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-500",
        empty: "py-8 text-center text-sm text-slate-500",
        activeCard:
          "border border-emerald-200 bg-emerald-50 shadow-lg shadow-emerald-100/50",
        idleCard:
          "border border-transparent bg-transparent hover:bg-slate-50",
        activeTitle: "text-slate-950",
        idleTitle: "text-slate-800",
        activeMeta: "text-emerald-700",
        idleMeta: "text-slate-500",
        date: "text-[10px] font-medium text-slate-500",
      }
    : {
        panel:
          "rounded-2xl border border-white/8 bg-[#0f141b] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.28)]",
        title: "mb-6 flex items-center gap-2 text-xs font-bold uppercase text-slate-500",
        statCard: "flex-1 rounded-xl border border-white/8 bg-white/[0.03] p-3 text-center",
        published: "text-lg font-bold text-emerald-400",
        draft: "text-lg font-bold text-slate-200",
        statLabel:
          "mt-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-500",
        empty: "py-8 text-center text-sm text-slate-500",
        activeCard:
          "border border-emerald-500/20 bg-emerald-500/10 shadow-lg shadow-black/30",
        idleCard:
          "border border-transparent bg-transparent hover:bg-white/[0.04]",
        activeTitle: "text-white",
        idleTitle: "text-slate-200",
        activeMeta: "text-emerald-300",
        idleMeta: "text-slate-500",
        date: "text-[10px] font-medium text-slate-500",
      };

  return (
    <aside>
      <div className="sticky top-32">
        <section className={theme.panel}>
          <h3 className={theme.title}>
            <Layout size={14} /> Post Library
          </h3>

          <div className="mb-5 flex gap-3">
            <div className={theme.statCard}>
              <p className={theme.published}>{publishedCount}</p>
              <p className={theme.statLabel}>Published</p>
            </div>
            <div className={theme.statCard}>
              <p className={theme.draft}>{draftCount}</p>
              <p className={theme.statLabel}>Drafts</p>
            </div>
          </div>

          <div className="max-h-[calc(100vh-17rem)] min-h-[18rem] space-y-2 overflow-y-auto pr-1">
            {posts.length === 0 && <p className={theme.empty}>No posts yet.</p>}

            {posts.map((post) => {
              const isActive = String(activeId) === String(post.id);
              return (
                <button
                  key={post.id}
                  onClick={() => onSelect(post)}
                  className={`group w-full rounded-xl p-4 text-left transition-all ${
                    isActive ? theme.activeCard : theme.idleCard
                  }`}
                >
                  <p
                    className={`line-clamp-2 text-sm font-bold leading-snug ${
                      isActive ? theme.activeTitle : theme.idleTitle
                    }`}
                  >
                    {post.title || "Untitled Draft"}
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider ${
                        isActive ? theme.activeMeta : theme.idleMeta
                      }`}
                    >
                      {post.status}
                    </span>
                    <span className={theme.date}>
                      {formatDisplayDate(post.publishedAt)}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </aside>
  );
}
