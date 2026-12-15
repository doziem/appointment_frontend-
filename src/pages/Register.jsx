import { useState } from "react";
import {
  Link,
  Navigate,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { Alert, Field } from "../component/UIComponent.jsx";
import { CATEGORIES } from "../lib/format.js";

export default function Register() {
  const { user, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [params] = useSearchParams();
  const from = location.state?.from;
  const [role, setRole] = useState(
    params.get("role") === "provider" ? "provider" : "customer",
  );
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    business_name: "",
    category: CATEGORIES[0],
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (key) => (e) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  if (user) return <Navigate to={from || "/dashboard"} replace />;

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");

    const body = {
      name: form.name,
      email: form.email,
      phone: form.phone || undefined,
      password: form.password,
      role,
      ...(role === "provider" && {
        business_name: form.business_name,
        category: form.category,
      }),
    };
    try {
      await register(body);
      navigate(from || "/dashboard", { replace: true });
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-md">
      <h1 className="text-3xl font-bold">Create your account</h1>
      <div
        className="mt-5 grid grid-cols-2 gap-1 rounded-xl bg-sand-100 p-1"
        role="tablist"
        aria-label="Account type"
      >
        {[
          ["customer", "Book Appointment"],
          ["provider", "Services Provider"],
        ].map(([r, label]) => (
          <button
            key={r}
            type="button"
            role="tab"
            aria-selected={role === r}
            onClick={() => setRole(r)}
            className={`rounded-lg px-3 py-2 text-sm font-semibold ${role === r ? "bg-white shadow-sm text-brand-700" : "text-stone-600"}`}
          >
            {label}
          </button>
        ))}
      </div>
      <form onSubmit={submit} className="card mt-4 space-y-4">
        <Alert>{error}</Alert>
        <Field label="Full name">
          <input
            className="input"
            required
            minLength={2}
            autoComplete="name"
            value={form.name}
            onChange={set("name")}
          />
        </Field>
        {role === "provider" && (
          <>
            <Field label="Business or trading name">
              <input
                className="input"
                required
                minLength={2}
                value={form.business_name}
                onChange={set("business_name")}
                placeholder="e.g. Tunde’s Barber Lounge"
              />
            </Field>
            <Field label="Category">
              <select
                className="input"
                value={form.category}
                onChange={set("category")}
              >
                {CATEGORIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </Field>
          </>
        )}
        <Field label="Email">
          <input
            className="input"
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={set("email")}
          />
        </Field>
        <Field label="Phone (optional)">
          <input
            className="input"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={set("phone")}
          />
        </Field>
        <Field
          label="Password"
          hint="At least 8 characters, with a letter and a number."
        >
          <input
            className="input"
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
            value={form.password}
            onChange={set("password")}
          />
        </Field>
        <button className="btn-primary w-full" disabled={busy}>
          {busy ? "Creating account…" : "Create account"}
        </button>
      </form>
      <p className="mt-4 text-center text-sm text-stone-600">
        Already registered?{" "}
        <Link
          to="/login"
          state={location.state}
          className="font-semibold text-brand-700 hover:underline"
        >
          Log in
        </Link>
      </p>
    </div>
  );
}
