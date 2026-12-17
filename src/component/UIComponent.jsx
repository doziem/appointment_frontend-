export function Field({ label, hint, children }) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      {children}
      {hint && (
        <span className="mt-1 block text-xs text-stone-500">{hint}</span>
      )}
    </label>
  );
}

export function Alert({ kind = "error", children, className = "" }) {
  if (!children) return null;
  const styles = {
    error: "border-red-200 bg-red-50 text-red-800",
    success: "border-brand-200 bg-brand-50 text-brand-900",
    info: "border-amber-200 bg-amber-50 text-amber-900",
  };
  return (
    <div
      role={kind === "error" ? "alert" : "status"}
      className={`rounded-lg border px-4 py-3 text-sm ${styles[kind]} ${className}`}
    >
      {children}
    </div>
  );
}

export function Spinner({ label = "Loading…" }) {
  return (
    <div
      className="flex items-center justify-center gap-3 py-16 text-stone-500"
      role="status"
    >
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-stone-300 border-t-brand-700" />
      {label}
    </div>
  );
}
