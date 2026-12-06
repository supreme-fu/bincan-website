"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Wrench } from "lucide-react";
import { useQuoteModal } from "./QuoteModalProvider";
import { assetUrl } from "@/lib/assets";

export function HeroShowcase() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section className="relative overflow-hidden bg-[#000713] text-white">
      {/* Studio-Lit BINCAN 4-Category Brushed 304 Stainless Lineup (object-contain on desktop = zero bottom/top cropping on wide displays) */}
      <img
        src={assetUrl("/images/brand/hero-bincan.webp")}
        alt="BINCAN commercial split cube ice maker, 4-door upright stainless steel refrigerator, illuminated glass display cabinet, and undercounter chiller"
        width={2880}
        height={1444}
        fetchPriority="high"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right lg:object-contain lg:object-right"
      />

      {/* Directional Scrim: keeps left text legible while leaving all 4 right-side metallic machines 100% pure and unveiled */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lg:hidden"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(0, 7, 19, 0.80) 0%, rgba(0, 7, 19, 0.68) 60%, rgba(0, 7, 19, 0.84) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden lg:block"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(0, 7, 19, 0.92) 0%, rgba(0, 7, 19, 0.56) 32%, rgba(0, 7, 19, 0) 44%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="max-w-lg space-y-7">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-cryo-300">
            Direct Manufacturer Since 2014 • Guangzhou, China
          </p>

          <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Commercial Ice Makers{" "}
            <span className="text-cryo-300">and Refrigeration</span>
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
            Direct from our Guangzhou factory: ice machines from 36 to 850 kg/24h, commercial
            fridges, and custom 304 stainless steel bar systems built for 40°C nonstop operation.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <Link
              href="/products/"
              className="inline-flex items-center gap-2 rounded-xl bg-bincan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-bincan-600/30 transition hover:bg-bincan-400"
            >
              Explore Products
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={() => openQuoteModal("")}
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-arctic-950/45 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition hover:border-cryo-300 hover:bg-arctic-900/70"
            >
              Request Quote
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 border-t border-white/15 pt-7 sm:grid-cols-3">
            <div className="flex items-center gap-2.5 text-sm font-medium text-slate-100">
              <ShieldCheck className="h-4 w-4 shrink-0 text-cryo-300" aria-hidden="true" />
              <span>2 Yr Machine / 5 Yr Compressor</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm font-medium text-slate-100">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-cryo-300" aria-hidden="true" />
              <span>Global Voltage Export</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm font-medium text-slate-100">
              <Wrench className="h-4 w-4 shrink-0 text-cryo-300" aria-hidden="true" />
              <span>OEM Custom Bars</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
