"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Search, SlidersHorizontal, X } from "lucide-react";
import {
  PRODUCT_CATEGORIES,
  PRODUCTS,
  type CategoryId,
} from "@/data/products";
import { useQuoteModal } from "./QuoteModalProvider";
import { assetUrl } from "@/lib/assets";

export function ProductCatalogClient() {
  const searchParams = useSearchParams();
  const { openQuoteModal } = useQuoteModal();

  const initialCategory = (searchParams.get("category") as CategoryId | null) || "all";
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | "all">(
    PRODUCT_CATEGORIES.some((c) => c.id === initialCategory) ? initialCategory : "all"
  );
  const [query, setQuery] = useState("");

  useEffect(() => {
    const param = searchParams.get("category") as CategoryId | null;
    if (param && PRODUCT_CATEGORIES.some((c) => c.id === param)) {
      setSelectedCategory(param);
    } else if (!param) {
      setSelectedCategory("all");
    }
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      if (selectedCategory !== "all" && product.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        product.name,
        product.subtitle,
        product.summary,
        product.capacityMetric,
        product.iceType || "",
        ...product.specs.map((s) => `${s.model} ${s.capacityLabel} ${s.extra || ""}`),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [selectedCategory, query]);

  const activeCategoryObj = PRODUCT_CATEGORIES.find((c) => c.id === selectedCategory);

  return (
    <div className="space-y-10">
      {/* Filter & Search Bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by equipment category">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              aria-pressed={selectedCategory === "all"}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                selectedCategory === "all"
                  ? "bg-arctic-900 text-white shadow-xs"
                  : "bg-slate-100 text-slate-700 hover:bg-glacier-100 hover:text-bincan-700"
              }`}
            >
              All Equipment ({PRODUCTS.length})
            </button>
            {PRODUCT_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  aria-pressed={active}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                    active
                      ? "bg-bincan-600 text-white shadow-xs"
                      : "bg-slate-100 text-slate-700 hover:bg-glacier-100 hover:text-bincan-700"
                  }`}
                >
                  {cat.shortName} ({cat.productCount})
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search model (e.g. BX-500, R290)..."
              aria-label="Search equipment by model or feature"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pr-9 pl-10 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-bincan-500 focus:bg-white focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:text-slate-700"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Active Category Description */}
        {activeCategoryObj && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 text-sm text-slate-600">
            <p>
              <span className="font-bold text-arctic-900">{activeCategoryObj.name}:</span>{" "}
              {activeCategoryObj.description}
            </p>
            <span className="font-mono text-xs font-semibold text-bincan-700">
              {activeCategoryObj.metricBadge}
            </span>
          </div>
        )}
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-sm text-slate-600">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-bincan-600" aria-hidden="true" />
          <span>
            Showing <strong className="text-slate-900">{filteredProducts.length}</strong>{" "}
            equipment {filteredProducts.length === 1 ? "series" : "series"}
          </span>
        </div>
        <span className="hidden font-mono text-xs text-slate-500 sm:inline">
          All models support 110V/220V/380V export customization
        </span>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center">
          <p className="text-lg font-semibold text-slate-800">No matching models found</p>
          <p className="mt-1 text-sm text-slate-500">
            Try clearing your search filter or ask our engineers for custom non-standard models.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("all");
              setQuery("");
            }}
            className="mt-5 rounded-xl bg-bincan-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-bincan-700"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <article
              key={product.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-0.5 hover:border-bincan-300 hover:shadow-xl hover:shadow-arctic-950/8"
            >
              {/* Studio-Lit Transparent Cutout Container */}
              <Link
                href={`/products/${product.slug}/`}
                className="studio-stage-light relative flex h-64 items-center justify-center p-6"
              >
                <span className="absolute left-4 top-4 z-10 rounded-full bg-white/95 px-3 py-1 font-mono text-[11px] font-semibold text-bincan-700 shadow-xs">
                  {product.capacityMetric}
                </span>
                <span className="absolute right-4 top-4 z-10 rounded-full bg-arctic-900/90 px-2.5 py-1 text-[11px] font-semibold text-white">
                  {product.specs.length} {product.specs.length === 1 ? "Model" : "Models"}
                </span>
                <img
                  src={assetUrl(product.heroImage)}
                  alt={product.name}
                  width={480}
                  height={480}
                  loading="lazy"
                  className="cutout-shadow-light relative z-10 max-h-48 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </Link>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-bincan-600">
                    {product.badge}
                  </p>
                  <h2 className="mt-1 text-lg font-bold leading-snug text-arctic-900 group-hover:text-bincan-600">
                    <Link href={`/products/${product.slug}/`}>{product.name}</Link>
                  </h2>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
                    {product.summary}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-2.5 border-t border-slate-100 pt-4">
                  <Link
                    href={`/products/${product.slug}/`}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-glacier-50 px-4 py-2.5 text-xs font-bold text-arctic-900 transition hover:bg-bincan-600 hover:text-white"
                  >
                    View Specs
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => openQuoteModal(product.name)}
                    className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-bincan-500 hover:text-bincan-600"
                  >
                    Inquire
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
