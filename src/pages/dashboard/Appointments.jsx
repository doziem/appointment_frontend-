import { useCallback, useEffect, useState } from "react";
import Checklist from "../../component/Checklist";
import { useAuth } from "../../context/AuthContext";
import {
  Alert,
  ConfirmDialog,
  Empty,
  Spinner,
} from "../../component/UIComponent";
import { Link } from "react-router-dom";
import AppointmentCard from "../../component/AppointMentCard";
import { api } from "../../lib/api";

const COPY = {
  decline: {
    title: "Decline this request?",
    msg: "The customer will see it as declined and the time becomes free again.",
    label: "Decline",
    danger: true,
    reason: true,
  },
  cancel: {
    title: "Cancel this appointment?",
    msg: "The time slot will be released for others to book.",
    label: "Cancel appointment",
    danger: true,
    reason: true,
  },
};

const Appointments = () => {
  const { user } = useAuth();
  const [when, setWhen] = useState("upcoming");
  const [items, setItems] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [pending, setPending] = useState(null);

  const load = useCallback(() => {
    api(`/appointment?when=${when}`)
      .then((appointments) => setItems(appointments))
      .catch((e) => setError(e.message));
  }, [when]);

  useEffect(() => {
    load();
  }, [load]);

  const run = async (a, action, reason) => {
    setBusy(true);
    setError("");
    try {
      await api(`/appointment/${a.id}/status`, {
        method: "PATCH",
        body: { action, reason },
      });
    } catch (e) {
      setError(e.message);
    }
    setBusy(false);
    setPending(null);
    load();
  };
  const onAction = (a, action) =>
    COPY[action] ? setPending({ a, action }) : run(a, action);

  return (
    <div>
      {user.role === "provider" && <Checklist />}
      <div
        className="mb-4 inline-flex rounded-xl bg-sand-100 p-1"
        role="tablist"
      >
        {[
          ["upcoming", "Upcoming"],
          ["history", "History"],
        ].map(([k, l]) => (
          <button
            key={k}
            role="tab"
            aria-selected={when === k}
            onClick={() => {
              setItems(null);
              setError("");
              setWhen(k);
            }}
            className={`rounded-lg px-4 py-1.5 text-sm font-semibold ${when === k ? "bg-white text-brand-700 shadow-sm" : "text-stone-600"}`}
          >
            {l}
          </button>
        ))}
      </div>
      <Alert className="mb-4">{error}</Alert>

      {!items && !error ? (
        <Spinner />
      ) : (
        items &&
        (items.length === 0 ? (
          <Empty
            title={
              when === "upcoming" ? "Nothing coming up" : "No past bookings yet"
            }
          >
            {user.role === "customer" && when === "upcoming" ? (
              <Link
                to="/providers"
                className="font-semibold text-brand-700 underline"
              >
                Find a professional
              </Link>
            ) : (
              "Bookings will show here."
            )}
          </Empty>
        ) : (
          <ul className="space-y-3">
            {items.map((appoint) => (
              <AppointmentCard
                key={appoint.id}
                appointment={appoint}
                role={user.role}
                onAction={onAction}
                busy={busy}
              />
            ))}
          </ul>
        ))
      )}

      <ConfirmDialog
        open={!!pending}
        title={pending && COPY[pending.action].title}
        message={pending && COPY[pending.action].msg}
        confirmLabel={pending && COPY[pending.action].label}
        danger
        askReason
        onConfirm={(reason) => run(pending.a, pending.action, reason)}
        onClose={() => setPending(null)}
      />
    </div>
  );
};

export default Appointments;
