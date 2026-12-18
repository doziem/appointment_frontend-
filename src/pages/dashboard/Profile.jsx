import { useEffect, useState } from "react";
import { api } from "../../lib/api.js";
import { CATEGORIES } from "../../lib/format.js";
import { Alert, Field, Spinner } from "../../component/UIComponent.jsx";

const Profile = () => {
  const [form, setForm] = useState(null);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api("/provider/me")
      .then((p) =>
        setForm({
          ...p,
          bio: p.bio || "",
          location: p.location || "",
          phone: p.phone || "",
        }),
      )
      .catch((e) => setError(e.message));
  }, []);

  if (!form) return error ? <Alert>{error}</Alert> : <Spinner />;
  const set = (key) => (e) => {
    setSaved(false);
    setForm({ ...form, [key]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await api("/provider/me", {
        method: "PUT",
        body: {
          business_name: form.business_name,
          category: form.category,
          bio: form.bio,
          location: form.location,
          phone: form.phone,
        },
      });
      setSaved(true);
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  };
  const cats = CATEGORIES.includes(form.category)
    ? CATEGORIES
    : [form.category, ...CATEGORIES];

  return (
    <form onSubmit={submit} className="card mx-auto max-w-xl space-y-4">
      <h2 className="text-lg font-bold">Public profile</h2>
      <Alert>{error}</Alert>
      <Alert kind="success">{saved && "Profile saved."}</Alert>
      <Field label="Business name">
        <input
          className="input"
          required
          minLength={2}
          value={form?.business_name}
          onChange={set("business_name")}
        />
      </Field>
      <Field label="Category">
        <select
          className="input"
          value={form?.category}
          onChange={set("category")}
        >
          {cats.map((cat) => (
            <option key={cat}>{cat}</option>
          ))}
        </select>
      </Field>
      <Field label="About you" hint="Shown on your public page.">
        <textarea
          className="input"
          rows={4}
          maxLength={2000}
          value={form?.bio}
          onChange={set("bio")}
        />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Location">
          <input
            className="input"
            value={form?.location}
            onChange={set("location")}
            placeholder="e.g. Wuse 2, Abuja"
          />
        </Field>
        <Field label="Phone">
          <input
            className="input"
            type="tel"
            value={form?.phone}
            onChange={set("phone")}
          />
        </Field>
      </div>
      <button className="btn-primary" disabled={busy}>
        {busy ? "Saving…" : "Save profile"}
      </button>
    </form>
  );
};

export default Profile;
