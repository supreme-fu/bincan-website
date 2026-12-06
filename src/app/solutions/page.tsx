import React from "react";
import type { Metadata } from "next";
import { Layers, Sparkles, CheckCircle2 } from "lucide-react";
import {
  PROJECT_WORKFLOW_STEPS,
  STORE_INSTALLATION_CASES,
} from "@/data/solutions";
import { TurnkeySolutionsShowcase } from "@/components/TurnkeySolutionsShowcase";
import { QuoteButton } from "@/components/QuoteButton";
import { assetUrl } from "@/lib/assets";

export const metadata: Metadata = {
  title: "Turnkey Bar Solutions",
  description:
    "Modular 3.0m to 5.3m commercial beverage bar configurations, 3D store layouts, and custom 304 stainless steel fabrication direct from BINCAN Guangzhou.",
};

export default function SolutionsPage() {
  return (
    <div className="bg-white pb-24">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-arctic-950 py-16 text-white sm:py-22">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 60% 60% at 75% 40%, rgba(29, 123, 229, 0.25), transparent 72%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-cryo-400/30 bg-arctic-900 px-3.5 py-1 font-mono text-xs font-semibold text-cryo-300">
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                TURNKEY BAR SYSTEMS
              </span>
              <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                Complete Store Bar Systems
              </h1>
              <p className="text-base leading-relaxed text-slate-300">
                BINCAN designs and builds your ice makers, undercounter chillers, freezers, salad
                rails, and stainless steel workbenches as one unified bar line.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <QuoteButton
                  productName="Custom Turnkey Beverage Bar Project"
                  className="inline-flex items-center gap-2 rounded-xl bg-bincan-500 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-bincan-400"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  Submit Your Floor Plan
                </QuoteButton>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="studio-grid-blueprint rounded-3xl border border-arctic-700/60 p-6 shadow-2xl">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-bincan-700">
                  Full-Store 3D Equipment Planning
                </p>
                <div className="my-4 flex items-center justify-center">
                  <img
                    src={assetUrl("/images/solutions/store-full-3d.webp")}
                    alt="BINCAN 3D full-store beverage bar and kitchen equipment layout"
                    width={1400}
                    height={522}
                    fetchPriority="high"
                    className="cutout-shadow-light max-h-[280px] w-full object-contain"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-600">
                  <span>Custom millimeter dimensions • Brushed 304 SS or Matte Black</span>
                  <span className="font-mono font-bold text-bincan-700">OEM / ODM Ready</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 4 Modular Bar Configurations */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-bincan-600">
            Modular Templates
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-arctic-900 sm:text-4xl">
            Standard Bar Layouts
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Choose a size from 3.0 m to 5.3 m and rotate the 3D model to inspect every module. All
            layouts can be customized to your storefront.
          </p>
        </div>

        <TurnkeySolutionsShowcase showFullLink={false} />
      </section>

      {/* 5-Stage Global Delivery & Warranty Process */}
      <section className="mt-24 border-y border-slate-200 bg-glacier-50/70 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-bincan-600">
              Service Process
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-arctic-900 sm:text-4xl">
              How We Deliver
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
            {PROJECT_WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <span className="font-mono text-3xl font-extrabold text-bincan-600/25">
                  {item.step}
                </span>
                <h3 className="mt-3 text-base font-bold text-arctic-900">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Real Customer Store Gallery */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-bincan-600">
              Case Studies
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-arctic-900">
              Installed Projects
            </h2>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
            <CheckCircle2 className="h-4 w-4 text-bincan-600" aria-hidden="true" />
            <span>Direct photos from BINCAN customer openings</span>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {STORE_INSTALLATION_CASES.map((item) => (
            <figure
              key={item.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs"
            >
              <div className="h-60 overflow-hidden bg-slate-900">
                <img
                  src={assetUrl(item.image)}
                  alt={item.title}
                  width={640}
                  height={480}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="p-5">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-bincan-600">
                  {item.category}
                </span>
                <h3 className="mt-1 text-base font-bold text-arctic-900">{item.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{item.highlights}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
