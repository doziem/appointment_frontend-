import { useCallback, useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { api } from "../lib/api.js";
import {
  addDays,
  dayOfWeek,
  DAY_NAMES,
  duration,
  formatDate,
  formatLocal,
  formatTime,
  money,
} from "../lib/format.js";
import { useAuth } from "../context/AuthContext.jsx";
import { useMain } from "../context/MainContext.jsx";
import { Alert, Spinner } from "../component/UIComponent.jsx";

function BookingPanel({ provider }) {
  const { user } = useAuth();
  const { today, max_advance_days } = useMain();
  const location = useLocation();

  const openDays = new Set(provider.availability.map((a) => a.day_of_week));
  const days = Array.from(
    { length: Math.min(14, max_advance_days + 1) },
    (_, i) => addDays(today, i),
  );

  const [serviceId, setServiceId] = useState(provider.services[0]?.id);

  const [date, setDate] = useState(
    () => days.find((d) => openDays.has(dayOfWeek(d))) || null,
  );
  const [slots, setSlots] = useState(null);
  const [time, setTime] = useState("");
  const [notes, setNotes] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(null);

  const loadSlots = useCallback(() => {
    if (!serviceId || !date) return;
    api(`/provider/${provider.id}/slots?service_id=${serviceId}&date=${date}`)
      .then((r) => setSlots(r.slots))
      .catch((e) => {
        setSlots([]);
        setError(e.message);
      });
  }, [provider.id, serviceId, date]);
  useEffect(() => {
    loadSlots();
  }, [loadSlots]);

  const service = provider.services.find((s) => s.id === serviceId);

  const submit = async () => {
    setBusy(true);
    setError("");
    try {
      const appt = await api("/appointment", {
        method: "POST",
        body: {
          service_id: serviceId,
          date,
          time,
          notes: notes.trim() || undefined,
        },
      });
      setDone(appt);
    } catch (e) {
      setError(e.message);
      setSlots(null);
      loadSlots(); // someone may have taken it; refresh what's open
      setTime("");
    } finally {
      setBusy(false);
    }
  };

  if (done) {
    const w = formatLocal(done.start_local);
    return (
      <div className="card border-brand-200 bg-brand-50">
        <p className="text-lg font-bold text-brand-900">Request sent 🎉</p>
        <p className="mt-2 text-sm text-stone-700">
          <strong>{done.service_name}</strong> with {provider.business_name}
          <br />
          {w.date} at {w.time}
        </p>
        <p className="mt-2 text-sm text-stone-600">
          Status: <strong>pending</strong>. The provider will confirm shortly.
        </p>
        <div className="mt-4 flex gap-2">
          <Link to="/dashboard" className="btn-primary btn-sm">
            View my bookings
          </Link>
          <button
            className="btn-secondary btn-sm"
            onClick={() => {
              setDone(null);
              setNotes("");
              setTime("");
              setSlots(null);
              loadSlots();
            }}
          >
            Book another
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="card lg:sticky lg:top-24">
      <h2 className="text-lg font-bold">Book an appointment</h2>

      <fieldset className="min-w-0 mt-4">
        <legend className="label">1. Service</legend>
        <div className="space-y-2">
          {provider.services.map((s) => (
            <label
              key={s.id}
              className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg border px-3 py-2.5 text-sm ${serviceId === s.id ? "border-brand-600 bg-brand-50" : "border-stone-200 hover:border-stone-300"}`}
            >
              <span className="flex items-center gap-2">
                <input
                  type="radio"
                  name="service"
                  checked={serviceId === s.id}
                  onChange={() => {
                    setServiceId(s.id);
                    setTime("");
                    setSlots(null);
                  }}
                  className="accent-brand-700"
                />
                <span>
                  {s.name}
                  <span className="block text-xs text-stone-500">
                    {duration(s.duration_minutes)}
                  </span>
                </span>
              </span>
              <span className="font-semibold">{money(s.price)}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="min-w-0 mt-5">
        <legend className="label">2. Date</legend>
        <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2">
          {days.map((day) => {
            const off = !openDays.has(dayOfWeek(day));
            const sel = day === date;
            return (
              <button
                key={day}
                type="button"
                disabled={off}
                onClick={() => {
                  setDate(day);
                  setTime("");
                  setSlots(null);
                }}
                aria-pressed={sel}
                className={`shrink-0 rounded-lg border px-3 py-2 text-center text-xs ${sel ? "border-brand-700 bg-brand-700 text-white" : off ? "border-stone-100 bg-stone-50 text-stone-300" : "border-stone-200 hover:border-brand-600"}`}
              >
                <span className="block font-medium">
                  {formatDate(day).split(",")[0]}
                </span>
                <span className="block text-base font-bold">
                  {Number(day.slice(8))}
                </span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="min-w-0 mt-3">
        <legend className="label">
          3. Time{" "}
          {date && (
            <span className="font-normal text-stone-500">
              · {formatDate(date, { long: true })}
            </span>
          )}
        </legend>
        {!date ? (
          <p className="text-sm text-stone-500">
            This provider has no working hours set yet.
          </p>
        ) : slots === null ? (
          <p className="text-sm text-stone-500">Checking availability…</p>
        ) : slots.length === 0 ? (
          <p className="rounded-lg bg-stone-100 px-3 py-2 text-sm text-stone-600">
            No open times on this day. Try another date.
          </p>
        ) : (
          <div className="grid grid-cols-3 gap-2">
            {slots.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTime(t)}
                aria-pressed={time === t}
                className={`rounded-lg border px-2 py-2 text-sm font-medium ${time === t ? "border-brand-700 bg-brand-700 text-white" : "border-stone-200 hover:border-brand-600"}`}
              >
                {formatTime(t)}
              </button>
            ))}
          </div>
        )}
      </fieldset>

      {time && (
        <label className="mt-4 block">
          <span className="label">
            Notes for the provider{" "}
            <span className="font-normal text-stone-400">(optional)</span>
          </span>
          <textarea
            className="input"
            rows={2}
            maxLength={500}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </label>
      )}

      <Alert className="mt-4">{error}</Alert>

      <div className="mt-5">
        {!user ? (
          <Link
            to="/login"
            state={{ from: location.pathname }}
            className="btn-primary w-full"
          >
            Log in to book
          </Link>
        ) : user.role !== "customer" ? (
          <Alert kind="info">
            Provider accounts can’t book appointments. Use a customer account.
          </Alert>
        ) : (
          <button
            className="btn-primary w-full"
            disabled={!time || busy}
            onClick={submit}
          >
            {busy
              ? "Sending…"
              : time && service
                ? `Request ${formatTime(time)} · ${money(service.price)}`
                : "Choose a time"}
          </button>
        )}
      </div>
    </div>
  );
}

export default function ProviderDetail() {
  const { id } = useParams();
  const [request, setRequest] = useState({
    id: null,
    provider: null,
    error: "",
  });
  useEffect(() => {
    let active = true;
    api(`/provider/${id}`)
      .then((provider) => {
        if (active) {
          setRequest({
            id,
            provider: {
              ...provider,
              availability: provider.hours || [],
            },
            error: "",
          });
        }
      })
      .catch((e) => {
        if (active) {
          setRequest({
            id,
            provider: null,
            error: e.status === 404 ? "not-found" : e.message,
          });
        }
      });
    return () => {
      active = false;
    };
  }, [id]);
  const provider = request.id === id ? request.provider : null;
  const error = request.id === id ? request.error : "";

  if (error === "not-found")
    return (
      <div className="py-16 text-center">
        <h1 className="text-2xl font-bold">Provider not found</h1>
        <Link to="/providers" className="btn-primary mt-4">
          Browse professionals
        </Link>
      </div>
    );
  if (error) return <Alert>{error}</Alert>;
  if (!provider) return <Spinner />;

  const byDay = DAY_NAMES.map((name, i) => ({
    name,
    windows: provider.availability.filter((a) => a.day_of_week === i),
  }));
  const order = [1, 2, 3, 4, 5, 6, 0];

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_50%]">
      <div className="min-w-0 space-y-8">
        <div>
          <Link
            to="/providers"
            className="text-sm text-stone-500 hover:text-stone-800"
          >
            ← All professionals
          </Link>

          <div className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-center">
            <div
              className="grid h-16 w-16 place-items-center rounded-2xl bg-brand-100 text-2xl font-bold text-brand-700"
              aria-hidden="true"
            >
              {provider.business_name[0].toUpperCase()}
            </div>
            <div>
              <h1 className="text-3xl font-bold">{provider.business_name}</h1>
              <p className="text-stone-500">
                {provider.category}
                {provider.location ? ` · ${provider.location}` : ""}
              </p>
            </div>
          </div>

          {provider.bio && (
            <p className="mt-4 max-w-2xl text-stone-700">{provider.bio}</p>
          )}
        </div>

        <section>
          <h2 className="mb-3 text-xl font-bold">Services & prices</h2>
          <ul className="divide-y divide-sand-200 rounded-2xl border border-sand-200 bg-white">
            {provider.services.map((s) => (
              <li
                key={s.id}
                className="flex flex-col gap-3 p-4 lg:flex-row lg:items-start lg:justify-between lg:gap-4"
              >
                <div>
                  <p className="font-semibold">{s.name}</p>
                  {s.description && (
                    <p className="text-sm text-stone-500">{s.description}</p>
                  )}
                  <p className="mt-1 text-xs text-stone-500">
                    {duration(s.duration_minutes)}
                  </p>
                </div>
                <p className="font-bold lg:shrink-0">{money(s.price)}</p>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-bold">Weekly hours</h2>
          {provider.availability.length === 0 ? (
            <p className="text-sm text-stone-500">
              Hours haven’t been set yet.
            </p>
          ) : (
            <dl className="card grid grid-cols-1 gap-y-2 text-sm lg:grid-cols-2 lg:gap-x-8">
              {order.map((i) => (
                <div
                  key={i}
                  className="flex justify-between gap-4 border-b border-sand-100 pb-2"
                >
                  <dt className="text-stone-600">{byDay[i].name}</dt>
                  <dd className="text-right font-medium">
                    {byDay[i].windows.length ? (
                      byDay[i].windows
                        .map(
                          (w) =>
                            `${formatTime(w.start_time)} – ${formatTime(w.end_time)}`,
                        )
                        .join(", ")
                    ) : (
                      <span className="font-normal text-stone-400">Closed</span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </section>
      </div>

      <div className="w-full min-w-0 lg:sticky lg:top-24 lg:self-start">
        <BookingPanel key={provider.id} provider={provider} />
      </div>
    </div>
  );
}
