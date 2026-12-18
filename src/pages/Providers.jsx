import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { api } from "../lib/api.js";
import { CATEGORIES } from "../lib/format.js";
import ProviderCard from "../component/ProviderCard.jsx";
import { Alert, Empty } from "../component/UIComponent.jsx";

export default function Providers() {
  const [params, setParams] = useSearchParams();
  const q = params.get("q") || "";
  const category = params.get("category") || "";
  const page = Number(params.get("page") || 1);
  const requestKey = `${q}|${category}|${page}`;
  const [textState, setTextState] = useState({ q, text: q });
  const [request, setRequest] = useState({
    key: null,
    res: null,
    error: "",
  });
  const text = textState.q === q ? textState.text : q;
  const res = request.key === requestKey ? request.res : null;
  const error = request.key === requestKey ? request.error : "";

  useEffect(() => {
    let live = true;
    const qs = new URLSearchParams({
      limit: "12",
      page: String(page),
      ...(q && { q }),
      ...(category && { category }),
    });
    api(`/provider?${qs}`)
      .then((r) => {
        if (!live) return;
        const providers = r.data;
        const total = providers[0]?.total || 0;
        setRequest({
          key: requestKey,
          res: {
            data: providers,
            total,
            pages: Math.ceil(total / 12),
          },
          error: "",
        });
      })
      .catch((e) => {
        if (live) {
          setRequest({
            key: requestKey,
            res: null,
            error: e.message,
          });
        }
      });
    return () => {
      live = false;
    };
  }, [q, category, page, requestKey]);

  const set = (patch) => {
    const next = new URLSearchParams(params);
    Object.entries(patch).forEach(([k, v]) =>
      v ? next.set(k, v) : next.delete(k),
    );
    if (!("page" in patch)) next.delete("page");
    setParams(next);
  };

  return (
    <div>
      <h1 className="text-3xl font-bold">Find a professional</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          set({ q: text.trim() });
        }}
        className="mt-5 flex flex-col gap-2 sm:flex-row"
      >
        <input
          className="input sm:flex-1"
          value={text}
          onChange={(e) => setTextState({ q, text: e.target.value })}
          placeholder="Search by name, skill or location"
          aria-label="Search"
        />
        <select
          className="input sm:w-56"
          value={category}
          onChange={(e) => set({ category: e.target.value })}
          aria-label="Category"
        >
          <option value="">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <button className="btn-primary">Search</button>
      </form>

      <div className="mt-6">
        <Alert>{error}</Alert>
        {!res && !error && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-40 animate-pulse rounded-2xl bg-sand-100"
              />
            ))}
          </div>
        )}
        {res &&
          (res.data.length === 0 ? (
            <Empty title="No professionals match your search">
              Try a different keyword or clear the category filter.
            </Empty>
          ) : (
            <>
              <p className="mb-3 text-sm text-stone-500">
                {res.total} result{res.total === 1 ? "" : "s"}
              </p>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {res.data.map((p) => (
                  <ProviderCard key={p.id} provider={p} />
                ))}
              </div>
              {res.pages > 1 && (
                <div className="mt-8 flex items-center justify-center gap-3">
                  <button
                    className="btn-secondary btn-sm"
                    disabled={page <= 1}
                    onClick={() => set({ page: String(page - 1) })}
                  >
                    ← Previous
                  </button>
                  <span className="text-sm text-stone-500">
                    Page {page} of {res.pages}
                  </span>
                  <button
                    className="btn-secondary btn-sm"
                    disabled={page >= res.pages}
                    onClick={() => set({ page: String(page + 1) })}
                  >
                    Next →
                  </button>
                </div>
              )}
            </>
          ))}
      </div>
    </div>
  );
}
