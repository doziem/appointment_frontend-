import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../lib/api.js";
import { CATEGORIES } from "../lib/format.js";
import ProviderCard from "../component/ProviderCard.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const STEPS = [
  [
    "Find",
    "Browse tutors, barbers, photographers and more, with clear services and prices.",
  ],
  [
    "Pick a time",
    "See real open slots from the provider’s weekly hours. No back-and-forth.",
  ],
  [
    "Get confirmed",
    "The provider accepts your request and you track the status in one place.",
  ],
];

export default function Home() {
  const [query, setQuery] = useState("");
  const [featured, setFeatured] = useState(null);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    api("/provider?limit=6")
      .then((r) => setFeatured(r.data))
      .catch(() => setFeatured([]));
  }, []);

  const search = (e) => {
    e.preventDefault();
    navigate(
      `/providers${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ""}`,
    );
  };

  return (
    <div className="space-y-16">
      <section className="w-full rounded-3xl bg-brand-900 px-6 py-12 text-white sm:px-8 sm:py-16 lg:px-10">
        <p className="text-sm font-semibold uppercase tracking-wider text-brand-200">
          Appointments, simplified
        </p>
        <h1 className="mt-3 max-w-xl text-4xl font-bold leading-tight !text-white sm:text-5xl">
          Book the right professional, at the right time.
        </h1>
        <p className="mt-4 max-w-lg text-brand-100">
          Tutors, barbers, photographers and more — see availability, request a
          slot and manage every booking in one place.
        </p>
        <form
          onSubmit={search}
          className="mt-8 flex max-w-lg flex-col gap-2 sm:flex-row"
        >
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="input !border-transparent sm:flex-1"
            placeholder="Try “barber”, “maths tutor”, “Lagos”…"
            aria-label="Search professionals"
          />
          <button className="btn bg-amber-400 text-stone-900 hover:bg-amber-300">
            Search
          </button>
        </form>
        <div className="mt-5 flex flex-wrap gap-2">
          {CATEGORIES.slice(0, 5).map((cat) => (
            <Link
              key={cat}
              to={`/providers?category=${encodeURIComponent(cat)}`}
              className="rounded-full border border-white/25 px-3 py-1 text-sm text-brand-100 hover:bg-white/10"
            >
              {cat}
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-5 flex items-end justify-between">
          <h2 className="text-2xl font-bold">Popular professionals</h2>
          <Link
            to="/providers"
            className="text-sm font-semibold text-brand-700 hover:underline"
          >
            See all →
          </Link>
        </div>
        {featured === null ? (
          <div className="h-40 animate-pulse rounded-2xl bg-sand-100" />
        ) : featured.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((feat) => (
              <ProviderCard key={feat.id} provider={feat} />
            ))}
          </div>
        ) : (
          <p className="text-stone-500">No professionals listed yet.</p>
        )}
      </section>

      <section>
        <h2 className="mb-5 text-2xl font-bold">How it works</h2>
        <ol className="grid gap-4 sm:grid-cols-3">
          {STEPS.map(([title, description], i) => (
            <li key={title} className="card">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-100 text-sm font-bold text-brand-700">
                {i + 1}
              </span>
              <h3 className="mt-3 font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-stone-600">{description}</p>
            </li>
          ))}
        </ol>
      </section>

      {!user && (
        <section className="card flex flex-col items-start justify-between gap-4 bg-sand-100 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-bold">Offer your services?</h2>
            <p className="text-sm text-stone-600">
              Create a provider profile, set your hours and prices, and let
              customers book you.
            </p>
          </div>
          <Link to="/register?role=provider" className="btn-primary shrink-0">
            Join as a provider
          </Link>
        </section>
      )}
    </div>
  );
}
