import { useEffect, useState } from "react";
import { api } from "../../lib/api.js";
import { DAY_NAMES, formatTime } from "../../lib/format.js";
import { Alert, Field, Spinner } from "../../components/ui.jsx";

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

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[360px_minmax(0,1fr)]">
      <div className="space-y-4">
        <form className="card space-y-4">
          <h2 className="text-lg font-bold">Add working hours</h2>
          <Field label="Day">
            <select className="input">
              {ORDER.map((d) => (
                <option key={d} value={d}>
                  {DAY_NAMES[d]}
                </option>
              ))}
            </select>
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="From">
              <input
                className="input"
                type="time"
                required
                value={form.start_time}
              />
            </Field>
            <Field label="To">
              <input
                className="input"
                type="time"
                required
                value={form.end_time}
              />
            </Field>
          </div>
          <button className="btn-primary w-full" disabled={busy}>
            Add hours
          </button>
        </form>
        <button className="btn-secondary w-full" disabled={busy}>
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
            {ORDER.map((day) => {
              const week = items.filter((x) => x.day_of_week === day);
              return (
                <div
                  key={day}
                  className="flex items-start justify-between gap-4 px-5 py-3"
                >
                  <p className="w-28 shrink-0 font-semibold">
                    {DAY_NAMES[day]}
                  </p>
                  <div className="flex flex-1 flex-wrap justify-end gap-2">
                    {week.length === 0 ? (
                      <span className="text-sm text-stone-400">Closed</span>
                    ) : (
                      week.map((value) => (
                        <span
                          key={value.id}
                          className="inline-flex items-center gap-2 rounded-full bg-brand-50 py-1 pl-3 pr-1 text-sm text-brand-900"
                        >
                          {formatTime(value.start_time)} –{" "}
                          {formatTime(value.end_time)}
                          <button
                            aria-label={`Remove ${DAY_NAMES[day]} ${value.start_time}`}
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
