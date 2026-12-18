import { Link } from "react-router-dom";
import { money } from "../lib/format.js";

const TINTS = [
  "bg-brand-100 text-brand-700",
  "bg-amber-100 text-amber-800",
  "bg-sky-100 text-sky-800",
  "bg-rose-100 text-rose-800",
  "bg-violet-100 text-violet-800",
];

export default function ProviderCard({ provider }) {
  const tint = TINTS[provider.id % TINTS.length];
  return (
    <Link
      to={`/providers/${provider.id}`}
      className="card group flex flex-col transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="flex items-start gap-3">
        <div
          className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl text-lg font-bold ${tint}`}
          aria-hidden="true"
        >
          {provider.business_name.trim()[0].toUpperCase()}
        </div>
        <div className="min-w-0">
          <h3 className="truncate font-semibold text-stone-900 group-hover:text-brand-700">
            {provider.business_name}
          </h3>
          <p className="text-sm text-stone-500">
            {provider.category}
            {provider.location ? ` · ${provider.location}` : ""}
          </p>
        </div>
      </div>
      {provider.bio && (
        <p className="mt-3 line-clamp-2 text-sm text-stone-600">
          {provider.bio}
        </p>
      )}
      <div className="mt-auto flex items-center justify-between pt-4 text-sm">
        <span className="text-stone-500">
          {provider.service_count} service
          {provider.service_count === 1 ? "" : "s"}
        </span>
        <span className="font-semibold text-stone-900">
          from {money(provider.min_price)}
        </span>
      </div>
    </Link>
  );
}
