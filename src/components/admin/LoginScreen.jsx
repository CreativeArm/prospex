// src/components/admin/LoginScreen.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Cpu, Eye, EyeOff, Lock, LayoutGrid } from "lucide-react";
import { motion } from "framer-motion";
import { signInBlogAdmin } from "../../lib/blogService";
import logo from "/icon.png";

export default function LoginScreen({ onLogin }) {
  const [orgId, setOrgId] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [remember, setRemember] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const MotionDiv = motion.div;

  async function handleSubmit(e) {
    e.preventDefault();

    if (!orgId.trim() || !password.trim()) {
      setError("Please provide valid credentials.");
      return;
    }

    try {
      setError("");
      setSubmitting(true);
      const sessionData = await signInBlogAdmin(orgId, password);
      onLogin(sessionData);
    } catch (err) {
      setError(err.message || "Authentication failed. Access denied.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[9999] flex bg-white font-sans">
      {/* Left Panel */}
      <MotionDiv
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="hidden w-[46%] pl-6 pr-2 py-6 lg:block"
      >
        <div className="relative h-full overflow-hidden rounded-[2.75rem] shadow-[0_30px_80px_rgba(15,23,42,0.18)]">
          <img
            src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80"
            alt="Secure Server"
            className="absolute inset-0 h-full w-full object-cover object-[32%_center]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/45 to-slate-900/10" />
          <div className="absolute inset-y-6 left-6 w-px bg-white/15" />

          <div className="absolute bottom-0 left-0 p-14 text-white">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/20 px-3 py-1 text-xs font-bold uppercase tracking-widest text-emerald-400">
              <Cpu size={14} /> System Core
            </div>
            <h2 className="max-w-md text-4xl font-extrabold leading-tight">
              Managing the next generation of digital architecture
            </h2>
            <p className="mt-4 max-w-sm text-base text-slate-300">
              Access the central command to oversee deployments and monitor
              performance in real-time.
            </p>
          </div>
        </div>
      </MotionDiv>

      {/* Right Panel */}
      <MotionDiv
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.45, ease: "easeOut", delay: 0.08 }}
        className="flex flex-1 flex-col justify-center px-10 sm:px-16 lg:px-20 xl:px-32"
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut", delay: 0.18 }}
          className="mb-12 flex items-center justify-between"
        >
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="Logo" style={{ width: "200px" }} />
          </Link>

          <Link
            to="/"
            className="group flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-900"
          >
            <ArrowLeft
              size={14}
              className="transition-transform group-hover:-translate-x-1"
            />
            Back
          </Link>
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut", delay: 0.24 }}
          className="max-w-sm"
        >
          <h1 className="text-3xl font-black text-slate-900">
            Admin Authentication
          </h1>
          <p className="mt-3 text-sm text-slate-500">
            Enter your credentials to access the dashboard.
          </p>
        </motion.div>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.32 }}
          className="mt-10 max-w-md space-y-6"
          onSubmit={handleSubmit}
        >
          {/* Org ID */}
          <div>
            <label className="mb-2 block text-xs font-bold uppercase text-slate-500">
              Organization ID
            </label>

            <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500/20 transition">
              <div className="flex items-center justify-center w-12 text-slate-400">
                <LayoutGrid size={18} />
              </div>
              <input
                type="text"
                placeholder="PRO-XXXX-01"
                className="flex-1 bg-transparent py-4 pr-4 text-sm text-slate-900 outline-none placeholder:text-slate-400"
                value={orgId}
                onChange={(e) => setOrgId(e.target.value)}
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="mb-2 block text-xs font-bold uppercase text-slate-500">
              Access Key
            </label>

            <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500/20 transition">
              <div className="flex items-center justify-center w-12 text-slate-400">
                <Lock size={18} />
              </div>

              <input
                type={showPw ? "text" : "password"}
                placeholder="••••••••"
                className="flex-1 bg-transparent py-4 text-sm text-slate-900 outline-none placeholder:text-slate-400"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <button
                type="button"
                onClick={() => setShowPw((v) => !v)}
                className="px-4 text-slate-400 hover:text-slate-600"
              >
                {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Remember */}
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-xs text-slate-500">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
              />
              Maintain session for 30 days
            </label>
          </div>

          {/* Error */}
          {error && (
            <div className="rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-600">
              {error}
            </div>
          )}

          {/* Button */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-xl bg-slate-950 py-4 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-slate-800 active:scale-[0.98] disabled:opacity-70"
          >
            {submitting ? "Initializing..." : "Authorize Access"}
          </button>
        </motion.form>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.42 }}
          className="mt-10 max-w-md text-[11px] text-slate-400"
        >
          Unauthorized access attempts are logged and monitored.
        </motion.p>
      </MotionDiv>
    </div>
  );
}
