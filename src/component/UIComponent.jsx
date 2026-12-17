import { useEffect, useRef } from "react";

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

export function Empty({ title, children }) {
  return (
    <div className="rounded-2xl border border-dashed border-sand-200 bg-white/60 px-6 py-12 text-center">
      <p className="font-semibold text-stone-800">{title}</p>
      {children && (
        <div className="mt-2 text-sm text-stone-500">{children}</div>
      )}
    </div>
  );
}

export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = "Confirm",
  danger,
  askReason,
  onConfirm,
  onClose,
}) {
  const ref = useRef(null);
  const reason = useRef("");
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      reason.current = "";
      d.showModal();
    }
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl p-0 shadow-xl backdrop:bg-stone-900/40"
    >
      <div className="p-6">
        <h2 className="text-lg font-bold">{title}</h2>
        <p className="mt-2 text-sm text-stone-600">{message}</p>
        {askReason && (
          <textarea
            className="input mt-4"
            rows={2}
            maxLength={300}
            placeholder="Reason (optional)"
            aria-label="Reason"
            onChange={(e) => {
              reason.current = e.target.value;
            }}
          />
        )}
        <div className="mt-6 flex justify-end gap-2">
          <button className="btn-secondary" onClick={onClose}>
            Keep it
          </button>
          <button
            className={
              danger
                ? "btn bg-red-600 text-white hover:bg-red-700"
                : "btn-primary"
            }
            onClick={() => onConfirm(reason.current.trim() || undefined)}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </dialog>
  );
}

const STATUS = {
  pending: "bg-amber-100 text-amber-800",
  confirmed: "bg-brand-100 text-brand-900",
  declined: "bg-stone-200 text-stone-700",
  cancelled: "bg-red-100 text-red-800",
  completed: "bg-sky-100 text-sky-800",
  expired: "bg-stone-200 text-stone-600",
};

export function StatusBadge({ status, expired }) {
  const key = expired && status === "pending" ? "expired" : status;
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${STATUS[key]}`}
    >
      {key}
    </span>
  );
}
