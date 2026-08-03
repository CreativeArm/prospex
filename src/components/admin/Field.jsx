// src/components/admin/Field.jsx
// Reusable labelled form-field wrapper used across the admin editor.

export default function Field({ label, hint, children, wide = false }) {
  return (
    <label className={`block ${wide ? "md:col-span-2" : ""}`}>
      <span className="mb-2.5 block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
        {label}
      </span>
      {children}
      {hint && (
        <span className="mt-2 block text-xs italic text-slate-500">{hint}</span>
      )}
    </label>
  );
}
