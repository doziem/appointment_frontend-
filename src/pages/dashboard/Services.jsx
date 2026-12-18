import { useEffect, useState } from "react";
import { api } from "../../lib/api.js";
import { duration, money } from "../../lib/format.js";
import { Alert, Empty, Field, Spinner } from "../../component/UIComponent.jsx";

const blank = { name: "", description: "", duration_minutes: 60, price: "" };

const Services = () => {
  const [items, setItems] = useState(null);
  const [form, setForm] = useState(blank);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  const load = () =>
    api("/services")
      .then((services) => setItems(services))
      .catch((e) => setError(e.message));
  useEffect(() => {
    load();
  }, []);
  const set = (key) => (e) =>
    setForm((form) => ({
      ...form,
      [key]:
        key === "duration_minutes" || key === "price"
          ? e.target.value === ""
            ? ""
            : Number(e.target.value)
          : e.target.value,
    }));
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      if (editing) {
        await api(`/services/${editing}`, {
          method: "PUT",
          body: form,
        });
        setNotice("Service updated successfully.");
      } else {
        await api("/services", { method: "POST", body: form });
        setNotice("Service added successfully.");
      }
      setForm(blank);
      setEditing(null);
      load();
    } catch (e) {
      setError(e.message);
    }
    setBusy(false);
  };

  const edit = (service) => {
    setEditing(service?.id);
    setForm({
      name: service.name,
      description: service.description || "",
      duration_minutes: service.duration_minutes,
      price: service.price,
      is_active: service.is_active,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const toggle = async (service) => {
    try {
      await api(`/services/${service?.id}`, {
        method: "PUT",
        body: {
          name: service.name,
          description: service.description,
          duration_minutes: service.duration_minutes,
          price: service.price,
          is_active: !service.is_active,
        },
      });
      load();
    } catch (e) {
      setError(e.message);
    }
  };
  const remove = async (service) => {
    if (!window.confirm(`Remove “${service.name}”?`)) return;
    try {
      const r = await api(`/services/${service.id}`, {
        method: "DELETE",
      });
      if (r.deactivated) setNotice(r.message);
      load();
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[360px_minmax(0,1fr)]">
      <form onSubmit={submit} className="card h-fit space-y-4">
        <h2 className="text-lg font-bold">
          {editing ? "Edit service" : "Add a service"}
        </h2>
        <Field label="Name">
          <input
            className="input"
            required
            minLength={2}
            maxLength={100}
            value={form.name}
            onChange={set("name")}
            placeholder="e.g. Haircut"
          />
        </Field>
        <Field label="Description (optional)">
          <textarea
            className="input"
            rows={2}
            maxLength={500}
            value={form.description}
            onChange={set("description")}
          />
        </Field>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Duration (min)" hint="5–600">
            <input
              className="input"
              type="number"
              required
              min={5}
              max={600}
              step={5}
              value={form.duration_minutes}
              onChange={set("duration_minutes")}
            />
          </Field>
          <Field label="Price">
            <input
              className="input"
              type="number"
              required
              min={0}
              step="0.01"
              value={form.price}
              onChange={set("price")}
            />
          </Field>
        </div>
        <div className="flex gap-2">
          <button className="btn-primary flex-1" disabled={busy}>
            {editing ? "Save changes" : "Add service"}
          </button>
          {editing && (
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                setEditing(null);
                setForm(blank);
              }}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div>
        <Alert className="mb-4">{error}</Alert>
        <Alert kind="info" className="mb-4">
          {notice}
        </Alert>
        {!items ? (
          <Spinner />
        ) : items.length === 0 ? (
          <Empty title="No services yet">
            Add your first service so customers can book you.
          </Empty>
        ) : (
          <ul className="space-y-3">
            {items.map((service) => (
              <li
                key={service.id}
                className={`card flex flex-wrap items-center justify-between gap-3 ${service.is_active ? "" : "opacity-60"}`}
              >
                <div>
                  <p className="font-semibold">
                    {service.name}{" "}
                    {!service.is_active && (
                      <span className="ml-1 rounded bg-stone-200 px-1.5 py-0.5 text-xs font-medium">
                        Hidden
                      </span>
                    )}
                  </p>
                  <p className="text-sm text-stone-500">
                    {duration(service.duration_minutes)} ·{" "}
                    {money(service.price)}
                  </p>
                  {service.description && (
                    <p className="mt-1 text-sm text-stone-600">
                      {service.description}
                    </p>
                  )}
                </div>
                <div className="flex gap-2">
                  <button
                    className="btn-secondary btn-sm"
                    onClick={() => edit(service)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn-secondary btn-sm"
                    onClick={() => toggle(service)}
                  >
                    {service.is_active ? "Hide" : "Show"}
                  </button>
                  <button
                    className="btn-danger btn-sm"
                    onClick={() => remove(service)}
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Services;
