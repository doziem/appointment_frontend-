import { Link } from "react-router-dom";
import { duration, formatLocal, money } from "../lib/format";
import { StatusBadge } from "./UIComponent";

const AppointmentCard = ({ appointment, role, onAction, busy }) => {
  const start = formatLocal(appointment.start_local);
  const end = formatLocal(appointment.end_local).time;
  const provider = role === "provider";
  const live = ["pending", "confirmed"].includes(appointment.status);
  const expired = appointment.started && appointment.status === "pending";
  return (
    <li className="card flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge status={appointment.status} expired={expired} />
          <span className="text-sm font-semibold">{start.date}</span>
          <span className="text-sm text-stone-500">
            {start.time} – {end}
          </span>
        </div>
        <p className="mt-2 font-semibold">
          {appointment.service_name}{" "}
          <span className="font-normal text-stone-500">
            · {duration(appointment.duration_minutes)} ·{" "}
            {money(appointment.price)}
          </span>
        </p>
        {provider ? (
          <p className="text-sm text-stone-600">
            Customer: <strong>{appointment.customer_name}</strong> ·{" "}
            {appointment.customer_email}
            {appointment.customer_phone
              ? ` · ${appointment.customer_phone}`
              : ""}
          </p>
        ) : (
          <p className="text-sm text-stone-600">
            <Link
              className="font-semibold text-brand-700 hover:underline"
              to={`/providers/${appointment.provider_id}`}
            >
              {appointment.business_name}
            </Link>
            {appointment.location ? ` · ${appointment.location}` : ""}
            {appointment.provider_phone
              ? ` · ${appointment.provider_phone}`
              : ""}
          </p>
        )}
        {appointment.notes && (
          <p className="mt-1 text-sm italic text-stone-500">
            “{appointment.notes}”
          </p>
        )}
        {(appointment.status === "cancelled" ||
          appointment.status === "declined") && (
          <p className="mt-1 text-sm text-stone-500">
            {appointment.status === "cancelled"
              ? `Cancelled by ${appointment.cancelled_by === role ? "you" : appointment.cancelled_by}`
              : "Declined by provider"}
            {appointment.status_reason ? `: ${appointment.status_reason}` : ""}
          </p>
        )}
      </div>
      <div className="flex shrink-0 flex-wrap gap-2">
        {provider &&
          appointment.status === "pending" &&
          !appointment.started && (
            <button
              className="btn-primary btn-sm"
              disabled={busy}
              onClick={() => onAction(appointment, "confirm")}
            >
              Confirm
            </button>
          )}
        {provider && appointment.status === "pending" && (
          <button
            className="btn-secondary btn-sm"
            disabled={busy}
            onClick={() => onAction(appointment, "decline")}
          >
            Decline
          </button>
        )}
        {provider &&
          appointment.status === "confirmed" &&
          appointment.started && (
            <button
              className="btn-primary btn-sm"
              disabled={busy}
              onClick={() => onAction(appointment, "complete")}
            >
              Mark completed
            </button>
          )}
        {live && !appointment.started && (
          <button
            className="btn-danger btn-sm"
            disabled={busy}
            onClick={() => onAction(appointment, "cancel")}
          >
            Cancel
          </button>
        )}
      </div>
    </li>
  );
};

export default AppointmentCard;
