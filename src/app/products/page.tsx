import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { ProductCatalogClient } from "@/components/ProductCatalogClient";
import { QuoteButton } from "@/components/QuoteButton";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse all 17 BINCAN commercial equipment series: cube and crescent ice makers (36 to 850 kg/24h), commercial refrigeration, fruit display cabinets, and custom stainless bar workbenches.",
};

export default function ProductsPage() {
  return (
    <div className="bg-glacier-50/40 pb-24">
      {/* Page Hero Header */}
      <section className="bg-arctic-950 py-14 text-white sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cryo-300">
                Product Catalog
              </p>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                Our Products
              </h1>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                Compare technical specifications across all 6 equipment lines. Every model uses
                food-grade stainless steel, branded compressors, and export voltage options.
              </p>
            </div>
            <div className="flex flex-col items-start gap-3 lg:items-end">
              <div className="inline-flex items-center gap-2 rounded-xl border border-arctic-700 bg-arctic-900 px-4 py-2 text-xs font-semibold text-cryo-300">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>2 Yr Machine / 5 Yr Compressor Warranty</span>
              </div>
              <QuoteButton className="rounded-xl bg-bincan-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-bincan-400">
                Request Quote
              </QuoteButton>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Filterable Grid */}
      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <Suspense
          fallback={
            <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500">
              Loading equipment catalog...
            </div>
          }
        >
          <ProductCatalogClient />
        </Suspense>
      </div>
    </div>
  );
}
