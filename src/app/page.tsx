import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Cpu,
  Factory,
  Globe2,
  ShieldCheck,
  Sparkles,
  ThermometerSnowflake,
  Wrench,
} from "lucide-react";
import { COMPANY_STATS } from "@/data/site";
import { PRODUCT_CATEGORIES } from "@/data/products";
import {
  AFTER_SALES_TRACK_RECORD,
  ENGINEERING_PILLARS,
  ICE_SHAPE_PROFILES,
  STORE_INSTALLATION_CASES,
} from "@/data/solutions";
import { HeroShowcase } from "@/components/HeroShowcase";
import { PartnerMarquee } from "@/components/PartnerMarquee";
import { TurnkeySolutionsShowcase } from "@/components/TurnkeySolutionsShowcase";
import { FaqAccordion } from "@/components/FaqAccordion";
import { QuoteButton } from "@/components/QuoteButton";
import { assetUrl } from "@/lib/assets";

export default function HomePage() {
  return (
    <>
      {/* 1. Product Studio Hero */}
      <HeroShowcase />

      {/* 2. Key Factory Metrics */}
      <section aria-label="Company highlights" className="border-b border-slate-200 bg-glacier-50">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-slate-200/80 px-4 sm:px-6 lg:grid-cols-4 lg:divide-x lg:divide-y-0 lg:px-8">
          {COMPANY_STATS.map((stat) => (
            <div key={stat.label} className="px-4 py-7 sm:px-6">
              <div className="font-mono text-2xl font-extrabold tracking-tight text-bincan-700 sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 text-sm font-bold text-arctic-900">{stat.label}</div>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{stat.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Partner Brand Marquee */}
      <PartnerMarquee />

      {/* 4. Our Products (6 Core Lines — Single Clean Showcase) */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-bincan-600">
                Product Lines
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-arctic-900 sm:text-4xl">
                Our Products
              </h2>
              <p className="mt-2.5 text-base text-slate-600">
                Ice makers, commercial refrigeration, display cabinets, and custom stainless steel
                bar workbenches — built in-house.
              </p>
            </div>
            <Link
              href="/products/"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-arctic-900 transition hover:border-bincan-500 hover:text-bincan-600"
            >
              View All 17 Series
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PRODUCT_CATEGORIES.map((category) => (
              <Link
                key={category.id}
                href={`/products/?category=${category.id}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:border-bincan-300 hover:shadow-xl hover:shadow-arctic-950/8"
              >
                <div className="studio-stage-light relative flex h-60 items-center justify-center p-6">
                  <span className="absolute left-4 top-4 z-10 rounded-full bg-white/95 px-3 py-1 font-mono text-[11px] font-semibold text-bincan-700 shadow-xs">
                    {category.metricBadge}
                  </span>
                  <img
                    src={assetUrl(category.heroImage)}
                    alt={category.name}
                    width={460}
                    height={460}
                    loading="lazy"
                    className="cutout-shadow-light relative z-10 max-h-44 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="text-lg font-bold text-arctic-900 group-hover:text-bincan-600">
                      {category.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {category.description}
                    </p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-bincan-600">
                    <span>Explore Series</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Ice Shapes */}
      <section className="border-y border-slate-200 bg-glacier-50/70 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-bincan-600">
              Crystal Ice
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-arctic-900 sm:text-4xl">
              Ice Shapes
            </h2>
            <p className="mt-2.5 text-base text-slate-600">
              Flow-water freezing removes impurities for crystal-clear, slow-melting ice with 2%
              moisture.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ICE_SHAPE_PROFILES.map((ice) => (
              <article
                key={ice.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:shadow-lg"
              >
                <div className="relative h-48 overflow-hidden bg-arctic-950">
                  <img
                    src={assetUrl(ice.image)}
                    alt={ice.name}
                    width={480}
                    height={320}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg bg-arctic-950/85 font-mono text-xs font-bold text-cryo-300 backdrop-blur-xs">
                    {ice.code}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="text-lg font-bold text-arctic-900">{ice.name}</h3>
                    <div className="mt-2.5 flex flex-wrap gap-1.5 font-mono text-[11px]">
                      <span className="rounded-md bg-glacier-50 px-2 py-1 font-semibold text-bincan-700">
                        {ice.dimensions}
                      </span>
                      <span className="rounded-md bg-slate-100 px-2 py-1 text-slate-700">
                        {ice.weight}
                      </span>
                      <span className="rounded-md bg-slate-100 px-2 py-1 text-slate-700">
                        {ice.moisture} H₂O
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {ice.description}
                    </p>
                  </div>
                  <div className="mt-4 border-t border-slate-100 pt-3 text-xs font-semibold text-arctic-900">
                    Best for: <span className="font-normal text-slate-600">{ice.bestFor}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Turnkey Bar Solutions (Interactive 3D) */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-bincan-600">
              One-Stop Bar Systems
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-arctic-900 sm:text-4xl">
              Turnkey Bar Solutions
            </h2>
            <p className="mt-2.5 text-base text-slate-600">
              Modular 3.0 m – 5.3 m stainless steel beverage bars combining ice makers, chillers,
              freezers, and prep sinks.
            </p>
          </div>

          <TurnkeySolutionsShowcase />
        </div>
      </section>

      {/* 7. Why BINCAN & Warranty */}
      <section className="bg-arctic-950 py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="space-y-6 lg:col-span-5">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cryo-300">
                Factory Quality
              </p>
              <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Why BINCAN
              </h2>
              <p className="text-base leading-relaxed text-slate-300">
                Built in Guangzhou with branded compressors, German EBM fans, Japanese valves, and
                Lianzhong 304 stainless steel. Six years of tracked field data confirm long-term
                commercial reliability.
              </p>

              <div className="rounded-2xl border border-cryo-400/30 bg-gradient-to-br from-arctic-900 to-arctic-800/80 p-6">
                <div className="flex items-center gap-2.5 text-cryo-300">
                  <ShieldCheck className="h-6 w-6 shrink-0" aria-hidden="true" />
                  <span className="font-mono text-xs font-bold uppercase tracking-wider">
                    Factory Warranty
                  </span>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-4">
                  <div className="rounded-xl bg-arctic-950/70 p-4">
                    <div className="font-mono text-3xl font-extrabold text-white">2 Years</div>
                    <div className="mt-1 text-xs text-slate-300">Full Machine</div>
                  </div>
                  <div className="rounded-xl bg-arctic-950/70 p-4">
                    <div className="font-mono text-3xl font-extrabold text-cryo-300">5 Years</div>
                    <div className="mt-1 text-xs text-slate-300">Compressor</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
              {ENGINEERING_PILLARS.map((pillar, index) => {
                const icons = [ThermometerSnowflake, Factory, Cpu, Wrench];
                const Icon = icons[index % icons.length];
                return (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-arctic-800 bg-arctic-900/70 p-6 transition hover:border-bincan-500/60"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-bincan-600/20 text-cryo-300">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xl font-extrabold text-cryo-300">
                        {pillar.metric}
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-white">{pillar.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 6-Year Verified After-Sales Reliability Strip */}
          <div className="mt-10 rounded-2xl border border-arctic-800 bg-arctic-900/60 p-6 sm:p-7">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cryo-300">
                {AFTER_SALES_TRACK_RECORD.periodLabel}
              </p>
              <p className="text-xs text-slate-400">
                Industry-leading long-term reliability
              </p>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-6 border-y border-arctic-800/90 py-5 lg:grid-cols-4">
              {AFTER_SALES_TRACK_RECORD.metrics.map((item) => (
                <div key={item.label}>
                  <div className="font-mono text-2xl font-extrabold text-white sm:text-3xl">
                    {item.value}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-cryo-200">{item.label}</div>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-400">{item.detail}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs leading-relaxed text-slate-400">
              {AFTER_SALES_TRACK_RECORD.summary}
            </p>
          </div>
        </div>
      </section>

      {/* 8. Installed Projects */}
      <section className="border-t border-slate-200 bg-glacier-50/60 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-bincan-600">
                Case Studies
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-arctic-900 sm:text-4xl">
                Installed Projects
              </h2>
            </div>
            <Link
              href="/solutions/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-bincan-600 hover:text-bincan-700"
            >
              View Turnkey Process
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {STORE_INSTALLATION_CASES.map((item) => (
              <figure
                key={item.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs"
              >
                <div className="h-56 overflow-hidden bg-slate-900">
                  <img
                    src={assetUrl(item.image)}
                    alt={item.title}
                    width={640}
                    height={480}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <figcaption className="p-5">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-bincan-600">
                    {item.category}
                  </span>
                  <h3 className="mt-1 text-base font-bold text-arctic-900">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {item.highlights}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ */}
      <div className="bg-white px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <FaqAccordion />
      </div>

      {/* 10. Pre-Footer CTA */}
      <section className="bg-gradient-to-r from-arctic-950 via-arctic-900 to-bincan-700 py-16 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-cryo-300">
              <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Global Export • OEM / ODM</span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Ready to Start Your Project?
            </h2>
            <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
              Share your daily ice capacity or store floor plan for a direct factory quote within
              24 hours.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <QuoteButton className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-arctic-950 shadow-lg transition hover:bg-glacier-50">
              <Sparkles className="h-4 w-4 text-bincan-600" aria-hidden="true" />
              Get Factory Quote
            </QuoteButton>
            <Link
              href="/contact/"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              Contact Us
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
