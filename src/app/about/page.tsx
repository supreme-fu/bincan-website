import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, Factory, ShieldCheck, Wrench } from "lucide-react";
import { COMPANY_STATS, CORE_VALUES, SITE_CONFIG } from "@/data/site";
import { QuoteButton } from "@/components/QuoteButton";
import { PartnerMarquee } from "@/components/PartnerMarquee";
import { assetUrl } from "@/lib/assets";

export const metadata: Metadata = {
  title: "About",
  description:
    "Founded in 2014 in Guangzhou, BINCAN manufactures commercial ice makers, refrigeration cabinets, and custom stainless steel bar systems.",
};

const FACTORY_GALLERY = [
  {
    src: "/images/brand/factory-exterior.webp",
    title: "Guangzhou Factory",
    caption: "Huadu District, Guangzhou, with direct access to global sea and air freight hubs",
  },
  {
    src: "/images/brand/factory-assembly.webp",
    title: "Assembly Line",
    caption: "Standardized refrigeration assembly with branded compressor integration",
  },
  {
    src: "/images/brand/factory-cnc.webp",
    title: "CNC Forming",
    caption: "Imported CNC punching and bending achieving 99% dimensional precision",
  },
  {
    src: "/images/brand/factory-testing.webp",
    title: "Quality Testing",
    caption: "Every unit undergoes performance verification before export crating",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white pb-24">
      {/* Header Banner */}
      <section className="bg-arctic-950 py-16 text-white sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cryo-300">
              Since {SITE_CONFIG.foundedYear} • Guangzhou
            </p>
            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              About BINCAN
            </h1>
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              {SITE_CONFIG.companyLegalName} is a commercial refrigeration manufacturer uniting R&amp;D,
              precision CNC production, global sales, and technical support in Huadu District,
              Guangzhou.
            </p>
          </div>
        </div>
      </section>

      {/* Metrics Strip */}
      <section className="border-b border-slate-200 bg-glacier-50">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-slate-200 px-4 sm:px-6 lg:grid-cols-4 lg:divide-x lg:divide-y-0 lg:px-8">
          {COMPANY_STATS.map((stat) => (
            <div key={stat.label} className="px-4 py-7 sm:px-6">
              <div className="font-mono text-2xl font-extrabold text-bincan-700 sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 text-sm font-bold text-arctic-900">{stat.label}</div>
              <p className="mt-1 text-xs text-slate-600">{stat.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Flowing Partner Brand Marquee */}
      <PartnerMarquee compact />

      {/* Story + Factory Capabilities */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-bincan-600">
              Manufacturing
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-arctic-900">
              Our Guangzhou Factory
            </h2>
            <div className="space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              <p>
                Founded in 2014 in Guangzhou, BINCAN was established with a clear industrial mission:
                engineer commercial ice makers and cold-chain equipment that stay stable, efficient,
                and easy to service under punishing commercial kitchen and beverage bar conditions.
              </p>
              <p>
                Our engineering team includes senior refrigeration and electrical specialists with
                more than 20 years of hands-on industry experience. Inside our production plant, we
                operate imported CNC turret punch presses, CNC precision bending brakes, and
                CFC-free high-pressure polyurethane foaming machines under strict lean-manufacturing
                workflows.
              </p>
              <p>
                Core refrigeration assemblies are built with world-renowned imported compressors,
                German EBM ultra-quiet fans, Japanese solenoid valves, thickened copper-nickel
                evaporators, and genuine Lianzhong 304 food-grade stainless steel. From standalone
                ice machines to full-store non-standard bar fabrication, we deliver one-stop
                procurement directly from the factory floor.
              </p>
            </div>

            <div className="rounded-2xl border border-glacier-200 bg-glacier-50 p-6">
              <div className="flex items-center gap-2.5 text-bincan-700">
                <ShieldCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
                <h3 className="text-sm font-bold uppercase tracking-wider">
                  Our Service Philosophy
                </h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                &ldquo;We begin with the product and stand behind its quality. Delivery is not the
                finish line — service is where our partnership starts.&rdquo; Every machine is
                protected by our{" "}
                <strong className="text-arctic-900">
                  2-Year Full Machine Warranty &amp; 5-Year Compressor Warranty
                </strong>
                .
              </p>
            </div>
          </div>

          {/* Cleanly Framed Factory Mosaic (Sized Appropriately for Native Image Sharpness) */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-6">
            {FACTORY_GALLERY.map((photo) => (
              <figure
                key={photo.title}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs"
              >
                <div className="h-44 overflow-hidden bg-slate-900">
                  <img
                    src={assetUrl(photo.src)}
                    alt={photo.title}
                    width={480}
                    height={320}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="p-4">
                  <h3 className="text-sm font-bold text-arctic-900">{photo.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{photo.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="mx-auto mt-20 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-glacier-50/70 p-8 sm:p-12">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-bincan-600">
              Culture
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-arctic-900">
              Our Core Values
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {CORE_VALUES.map((val, idx) => (
              <div key={val.title} className="rounded-2xl border border-slate-200 bg-white p-5">
                <span className="font-mono text-xs font-bold text-bincan-600">0{idx + 1}</span>
                <h3 className="mt-2 text-base font-bold text-arctic-900">{val.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OEM / Distributor Callout */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-arctic-950 p-8 text-white sm:p-12 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cryo-300">
              <Factory className="h-4 w-4" aria-hidden="true" />
              <span>OEM and Wholesale Partnerships</span>
            </div>
            <h2 className="text-2xl font-extrabold sm:text-3xl">
              Partner With Our Factory
            </h2>
            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-1 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-cryo-400" aria-hidden="true" />
                Custom 110V/220V/380V Export Specs
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Wrench className="h-4 w-4 text-cryo-400" aria-hidden="true" />
                Non-Standard Bar Counter Fabrication
              </span>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <QuoteButton className="rounded-xl bg-bincan-500 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-bincan-400">
              Start a Partnership Inquiry
            </QuoteButton>
            <Link
              href="/products/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 px-5 py-3.5 text-sm font-semibold text-white transition hover:border-cryo-400"
            >
              Explore Products
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
