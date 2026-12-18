import { useEffect, useState } from "react";
import { api } from "../../lib/api.js";
import { DAY_NAMES, formatTime } from "../../lib/format.js";
import { Alert, Field, Spinner } from "../../component/UIComponent.jsx";

const ORDER = [1, 2, 3, 4, 5, 6, 0];

const Availability = () => {
  const [items, setItems] = useState(null);
  const [form, setForm] = useState({
    day_of_week: 1,
    start_time: "09:00",
    end_time: "17:00",
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const load = () =>
    api("/availability")
      .then((availability) => setItems(availability))
      .catch((e) => setError(e.message));

  useEffect(() => {
    load();
  }, []);

  const add = async (body) => api("/availability", { method: "POST", body });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await add({ ...form, day_of_week: Number(form.day_of_week) });
      await load();
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  };

  const quick = async () => {
    setBusy(true);
    setError("");
    const skipped = [];
    for (const d of [1, 2, 3, 4, 5]) {
      try {
        await add({ day_of_week: d, start_time: "09:00", end_time: "17:00" });
      } catch {
        skipped.push(DAY_NAMES[d]);
      }
    }
    if (skipped.length)
      setError(
        `Skipped ${skipped.join(", ")} (already overlaps existing hours).`,
      );
    await load();
    setBusy(false);
  };

  const remove = async (id) => {
    try {
      await api(`/availability/${id}`, { method: "DELETE" });
      load();
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[360px_minmax(0,1fr)]">
      <div className="space-y-4">
        <form onSubmit={submit} className="card space-y-4">
          <h2 className="text-lg font-bold">Add working hours</h2>
          <Field label="Day">
            <select
              className="input"
              value={form.day_of_week}
              onChange={(e) =>
                setForm({ ...form, day_of_week: e.target.value })
              }
            >
              {ORDER.map((d) => (
                <option key={d} value={d}>
                  {DAY_NAMES[d]}
                </option>
              ))}
            </select>
          </Field>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="From">
              <input
                className="input"
                type="time"
                required
                value={form.start_time}
                onChange={(e) =>
                  setForm({ ...form, start_time: e.target.value })
                }
              />
            </Field>
            <Field label="To">
              <input
                className="input"
                type="time"
                required
                value={form.end_time}
                onChange={(e) => setForm({ ...form, end_time: e.target.value })}
              />
            </Field>
          </div>
          <button className="btn-primary w-full" disabled={busy}>
            Add hours
          </button>
        </form>
        <button
          className="btn-secondary w-full"
          onClick={quick}
          disabled={busy}
        >
          Quick add: Mon–Fri, 9:00 AM – 5:00 PM
        </button>
        <p className="text-xs text-stone-500">
          Customers can book start times inside these windows. Hours repeat
          every week.
        </p>
      </div>

      <div>
        <Alert className="mb-4">{error}</Alert>
        {!items ? (
          <Spinner />
        ) : (
          <div className="card divide-y divide-sand-100 !p-0">
            {ORDER.map((d) => {
              const w = items.filter((x) => x.day_of_week === d);
              return (
                <div
                  key={d}
                  className="flex items-start justify-between gap-4 px-5 py-3"
                >
                  <p className="w-28 shrink-0 font-semibold">{DAY_NAMES[d]}</p>
                  <div className="flex flex-1 flex-wrap justify-end gap-2">
                    {w.length === 0 ? (
                      <span className="text-sm text-stone-400">Closed</span>
                    ) : (
                      w.map((x) => (
                        <span
                          key={x.id}
                          className="inline-flex items-center gap-2 rounded-full bg-brand-50 py-1 pl-3 pr-1 text-sm text-brand-900"
                        >
                          {formatTime(x.start_time)} – {formatTime(x.end_time)}
                          <button
                            onClick={() => remove(x.id)}
                            aria-label={`Remove ${DAY_NAMES[d]} ${x.start_time}`}
                            className="grid h-6 w-6 place-items-center rounded-full hover:bg-brand-200"
                          >
                            ×
                          </button>
                        </span>
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Availability;
