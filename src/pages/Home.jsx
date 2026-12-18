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
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_440px]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-200">
              Appointments, simplified
            </p>
            <h1 className="mt-3 max-w-xl text-4xl font-bold leading-tight !text-white sm:text-5xl">
              Book the right professional, at the right time.
            </h1>
            <p className="mt-4 max-w-lg text-brand-100">
              Tutors, barbers, photographers and more — see availability,
              request a slot and manage every booking in one place.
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
          </div>

          <div className="relative w-full lg:max-w-[440px] lg:justify-self-end">
            <div className="absolute -inset-4 rounded-[2rem] bg-brand-500/20 blur-2xl" />
            <div className="relative rounded-3xl border border-white/15 bg-white/10 p-5 shadow-2xl backdrop-blur-sm sm:p-6">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-brand-100">
                  Your next appointment
                </p>
                <span className="rounded-full bg-emerald-300/20 px-3 py-1 text-xs font-semibold text-emerald-100">
                  Confirmed
                </span>
              </div>
              <div className="mt-5 rounded-2xl bg-white p-5 text-stone-900 shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-brand-100 text-lg font-bold text-brand-700">
                    AC
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-bold">Avery Creative Studio</p>
                    <p className="text-sm text-stone-500">Photography</p>
                  </div>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-sand-50 p-3">
                    <p className="text-xs font-semibold uppercase tracking-wide text-stone-400">
                      Date
                    </p>
                    <p className="mt-1 text-sm font-semibold">Tue, 22 Dec</p>
                  </div>
                  <div className="rounded-xl bg-sand-50 p-3">
                    <p className="text-xs font-semibold uppercase tracking-wide text-stone-400">
                      Time
                    </p>
                    <p className="mt-1 text-sm font-semibold">10:30 AM</p>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-sand-200 pt-4">
                  <div>
                    <p className="text-sm font-semibold">Portrait session</p>
                    <p className="text-xs text-stone-500">60 minutes</p>
                  </div>
                  <p className="font-bold text-brand-700">₦18,000</p>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2 text-xs text-brand-100">
                <span className="h-2 w-2 rounded-full bg-emerald-300" />
                Reminder set for 30 minutes before
              </div>
            </div>
          </div>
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
