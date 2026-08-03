// src/components/admin/AdminHeader.jsx
// Sticky topbar: site logo, breadcrumb with back-to-website link, and action buttons.

import { Link } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  Moon,
  Plus,
  Sparkles,
  SunMedium,
  Trash2,
} from "lucide-react";
import logo from "/icon.png";

export default function AdminHeader({
  saving,
  deleting,
  statusMessage,
  onNewPost,
  onSave,
  onDelete,
  onToggleTheme,
  isLightTheme,
  canDelete,
}) {
  const themeClasses = isLightTheme
    ? {
        header:
          "sticky top-0 z-50 border-b border-slate-200 bg-white/88 px-6 py-4 backdrop-blur-md lg:px-8",
        divider: "h-5 w-px bg-slate-200",
        backLink:
          "flex items-center gap-1 text-slate-500 transition-colors hover:text-slate-900",
        crumb: "text-slate-300",
        title: "text-slate-900",
        fallback: "hidden items-center gap-2 font-bold text-slate-900",
        fallbackBadge:
          "flex h-8 w-8 items-center justify-center rounded-md bg-slate-950 text-sm font-black text-white",
        status:
          "hidden items-center gap-1.5 text-xs font-semibold text-emerald-700 md:flex",
        online:
          "hidden items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-[11px] font-bold text-emerald-700 md:flex",
        secondaryButton:
          "flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50",
        dangerButton:
          "flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm font-semibold text-rose-700 transition-colors hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-50",
        primaryButton:
          "flex items-center gap-2 rounded-xl bg-slate-950 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-slate-200 transition-all hover:scale-[1.02] hover:bg-slate-800 active:scale-95 disabled:opacity-60",
      }
    : {
        header:
          "sticky top-0 z-50 border-b border-white/6 bg-[#090d12]/88 px-6 py-4 backdrop-blur-md lg:px-8",
        divider: "h-5 w-px bg-white/10",
        backLink:
          "flex items-center gap-1 text-slate-500 transition-colors hover:text-slate-200",
        crumb: "text-slate-700",
        title: "text-slate-100",
        fallback: "hidden items-center gap-2 font-bold text-slate-100",
        fallbackBadge:
          "flex h-8 w-8 items-center justify-center rounded-md bg-slate-100 text-sm font-black text-slate-950",
        status:
          "hidden items-center gap-1.5 text-xs font-semibold text-emerald-400 md:flex",
        online:
          "hidden items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-[11px] font-bold text-emerald-300 md:flex",
        secondaryButton:
          "flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-semibold text-slate-300 transition-colors hover:bg-white/[0.06]",
        dangerButton:
          "flex items-center gap-2 rounded-xl border border-rose-500/20 bg-rose-500/10 px-4 py-2.5 text-sm font-semibold text-rose-300 transition-colors hover:bg-rose-500/15 disabled:cursor-not-allowed disabled:opacity-50",
        primaryButton:
          "flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-950/30 transition-all hover:scale-[1.02] hover:bg-emerald-400 active:scale-95 disabled:opacity-60",
      };

  return (
    <header className={themeClasses.header}>
      <div className="mx-auto flex max-w-[1600px] items-center justify-between">
        <div className="flex items-center gap-5">
          <Link to="/" className="flex flex-shrink-0 items-center gap-2.5">
            <img
              src={logo}
              alt="ProspexDigitas"
              className="h-8 w-auto"
              onError={(e) => {
                e.target.style.display = "none";
                e.target.nextSibling.style.display = "flex";
              }}
            />
            <span className={themeClasses.fallback} style={{ display: "none" }}>
              <span className={themeClasses.fallbackBadge}>P</span>
              ProspexDigitas
            </span>
          </Link>

          <div className={themeClasses.divider} />

          <nav className="flex items-center gap-1 text-sm font-medium">
            <Link to="/" className={themeClasses.backLink}>
              <ArrowLeft size={13} />
              Website
            </Link>
            <ChevronRight size={14} className={themeClasses.crumb} />
            <span className={themeClasses.title}>Editorial Admin</span>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          {statusMessage && (
            <span className={themeClasses.status}>
              <CheckCircle2 size={13} />
              {statusMessage}
            </span>
          )}

          <div className={themeClasses.online}>
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
            System Online
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            className={themeClasses.secondaryButton}
          >
            {isLightTheme ? <Moon size={16} /> : <SunMedium size={16} />}
            {isLightTheme ? "Dark" : "Light"}
          </button>

          <button
            type="button"
            onClick={onDelete}
            disabled={!canDelete || deleting}
            className={themeClasses.dangerButton}
          >
            <Trash2 size={16} />
            {deleting ? "Deleting..." : "Delete"}
          </button>

          <button
            type="button"
            onClick={onNewPost}
            className={themeClasses.secondaryButton}
          >
            <Plus size={16} /> New Story
          </button>

          <button
            type="button"
            onClick={onSave}
            disabled={saving}
            className={themeClasses.primaryButton}
          >
            <Sparkles size={16} />
            {saving ? "Syncing..." : "Push Changes"}
          </button>
        </div>
      </div>
    </header>
  );
}
