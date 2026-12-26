import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { fetchCatalog } from "../Services/api";
import useAsync from "../hooks/useAsync";
import ProductGrid, { ProductGridSkeleton } from "./ProductGrid";
import ErrorMessage from "./ErrorMessage";

const PAGE_SIZE = 12;

const SORTERS = {
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
  rating: (a, b) => b.rating - a.rating,
};

// Search, category and sort live in the URL, so they combine with each other,
// survive a refresh and can be shared or linked to.
const ProductBrowser = ({ only }) => {
  const { status, data, retry } = useAsync(fetchCatalog);
  const [params, setParams] = useSearchParams();
  const [visible, setVisible] = useState(PAGE_SIZE);

  const query = params.get("q") ?? "";
  const category = params.get("category") ?? "";
  const sort = params.get("sort") ?? "";

  useEffect(() => setVisible(PAGE_SIZE), [query, category, sort]);

  const setParam = (name, value) =>
    setParams(
      (previous) => {
        const next = new URLSearchParams(previous);
        if (value) next.set(name, value);
        else next.delete(name);
        return next;
      },
      { replace: true }
    );

  const categories = useMemo(
    () =>
      (data?.categories ?? []).filter(
        (item) => !only || only.includes(item.slug)
      ),
    [data, only]
  );

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    const matches = (data?.products ?? []).filter(
      (item) =>
        (!only || only.includes(item.category)) &&
        (!category || item.category === category) &&
        (!term ||
          `${item.title} ${item.brand ?? ""}`.toLowerCase().includes(term))
    );
    return Object.hasOwn(SORTERS, sort) ? matches.sort(SORTERS[sort]) : matches;
  }, [data, only, query, category, sort]);

  if (status === "loading") return <ProductGridSkeleton />;
  if (status === "error") {
    return (
      <ErrorMessage onRetry={retry}>
        We couldn't load the products. Check your connection and try again.
      </ErrorMessage>
    );
  }

  return (
    <>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          type="search"
          aria-label="Search products"
          placeholder="Search products or brands"
          value={query}
          onChange={(e) => setParam("q", e.target.value)}
          className="field flex-1"
        />
        <select
          aria-label="Sort products"
          value={sort}
          onChange={(e) => setParam("sort", e.target.value)}
          className="field sm:w-56"
        >
          <option value="">Sort: Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Top rated</option>
        </select>
      </div>

      <div
        role="group"
        aria-label="Filter by category"
        className="my-4 flex gap-2 overflow-x-auto whitespace-nowrap p-1"
      >
        {[{ slug: "", name: "All" }, ...categories].map(({ slug, name }) => (
          <button
            key={slug}
            type="button"
            aria-pressed={category === slug}
            onClick={() => setParam("category", slug)}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
              category === slug
                ? "border-black bg-black text-white"
                : "border-gray-300 hover:border-black"
            }`}
          >
            {name}
          </button>
        ))}
      </div>

      <p className="mb-4 text-sm text-gray-600" aria-live="polite">
        {results.length} {results.length === 1 ? "product" : "products"}
      </p>

      {results.length === 0 ? (
        <div className="py-16 text-center">
          <p className="font-medium">No products match your filters.</p>
          <button
            type="button"
            className="btn-primary mt-4"
            onClick={() => setParams({}, { replace: true })}
          >
            Clear filters
          </button>
        </div>
      ) : (
        <ProductGrid products={results.slice(0, visible)} />
      )}

      {results.length > visible && (
        <div className="mt-8 text-center">
          <button
            type="button"
            className="btn-secondary"
            onClick={() => setVisible((n) => n + PAGE_SIZE)}
          >
            Show more
          </button>
        </div>
      )}
    </>
  );
};

export default ProductBrowser;
