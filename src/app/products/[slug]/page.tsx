import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Globe2,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import {
  PRODUCT_CATEGORIES,
  PRODUCTS,
  getProductBySlug,
} from "@/data/products";
import { ProductGallery } from "@/components/ProductGallery";
import { SpecTable } from "@/components/SpecTable";
import { QuoteButton } from "@/components/QuoteButton";
import { assetUrl } from "@/lib/assets";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };

  return {
    title: product.name,
    description: `${product.subtitle}. ${product.summary} Backed by our 2 Year Machine and 5 Year Compressor Warranty.`,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const category = PRODUCT_CATEGORIES.find((c) => c.id === product.category);
  const related = PRODUCTS.filter(
    (p) => p.slug !== product.slug && p.category === product.category
  ).slice(0, 3);
  const fallbackRelated =
    related.length >= 3
      ? related
      : [
          ...related,
          ...PRODUCTS.filter(
            (p) => p.slug !== product.slug && p.category !== product.category
          ).slice(0, 3 - related.length),
        ];

  return (
    <div className="bg-white pb-24">
      {/* Breadcrumb Strip */}
      <div className="border-b border-slate-200 bg-glacier-50/70">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-3.5 text-xs sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-slate-500">
            <Link href="/" className="hover:text-bincan-600">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/products/" className="hover:text-bincan-600">
              Products
            </Link>
            {category && (
              <>
                <span aria-hidden="true">/</span>
                <Link
                  href={`/products/?category=${category.id}`}
                  className="hover:text-bincan-600"
                >
                  {category.shortName}
                </Link>
              </>
            )}
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-arctic-900">{product.name}</span>
          </nav>

          <Link
            href="/products/"
            className="inline-flex items-center gap-1 font-semibold text-bincan-600 hover:text-bincan-700"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Catalog
          </Link>
        </div>
      </div>

      {/* Top Split Showcase */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8 lg:pt-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Studio Gallery */}
          <div className="lg:col-span-6">
            <ProductGallery items={product.gallery} />
          </div>

          {/* Technical Overview & Quote Actions */}
          <div className="space-y-6 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-glacier-100 px-3 py-1 font-mono text-xs font-semibold text-bincan-700">
                  {product.badge}
                </span>
                <span className="rounded-full bg-arctic-900 px-3 py-1 font-mono text-xs font-semibold text-cryo-300">
                  {product.capacityMetric}
                </span>
                {product.iceType && (
                  <span className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600">
                    {product.iceType}
                  </span>
                )}
              </div>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-arctic-900 sm:text-4xl">
                {product.name}
              </h1>
              <p className="mt-2 text-base font-medium text-bincan-700">{product.subtitle}</p>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                {product.summary}
              </p>
            </div>

            {/* Key Engineering Highlights */}
            <div className="rounded-2xl border border-slate-200 bg-glacier-50/50 p-5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-arctic-900">
                Engineering Highlights
              </h2>
              <ul className="mt-3.5 space-y-2.5">
                {product.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-bincan-600"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Applications Tags */}
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Recommended Applications
              </h2>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.applications.map((app) => (
                  <span
                    key={app}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700"
                  >
                    {app}
                  </span>
                ))}
              </div>
            </div>

            {/* Global Export & Warranty Bar */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex items-start gap-2.5 rounded-xl border border-glacier-200 bg-glacier-50 p-3.5">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-bincan-600" aria-hidden="true" />
                <div>
                  <div className="text-xs font-bold text-arctic-900">
                    2 Yr Machine / 5 Yr Compressor
                  </div>
                  <div className="text-[11px] text-slate-600">
                    Direct Guangzhou factory warranty
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-2.5 rounded-xl border border-glacier-200 bg-glacier-50 p-3.5">
                <Globe2 className="mt-0.5 h-5 w-5 shrink-0 text-bincan-600" aria-hidden="true" />
                <div>
                  <div className="text-xs font-bold text-arctic-900">
                    Export Voltage and OEM
                  </div>
                  <div className="text-[11px] text-slate-600">
                    110V/60Hz, 220V/50Hz, 220V/60Hz and custom branding
                  </div>
                </div>
              </div>
            </div>

            {/* Primary Conversion Buttons */}
            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <QuoteButton
                productName={product.name}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-bincan-600 px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-bincan-600/20 transition hover:bg-bincan-700"
              >
                <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Request Factory Quote</span>
              </QuoteButton>
              <a
                href={`${SITE_CONFIG.contact.whatsappUrl}?text=${encodeURIComponent(
                  `Hello BINCAN, I am interested in the ${product.name}. Could you share factory pricing and export specifications?`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3.5 text-sm font-bold text-slate-950 shadow-sm transition hover:bg-[#1ebe5d]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <Link
                href="/solutions/"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3.5 text-sm font-semibold text-slate-800 transition hover:border-bincan-500 hover:text-bincan-600"
              >
                <Wrench className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Custom Bar</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Multi-Model Technical Specification Table */}
      <section
        aria-labelledby="specs-section-heading"
        className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-bincan-600">
              Engineering Datasheet
            </p>
            <h2
              id="specs-section-heading"
              className="mt-1 text-2xl font-extrabold text-arctic-900 sm:text-3xl"
            >
              Model Specifications
            </h2>
          </div>
          <span className="font-mono text-xs text-slate-500">
            {product.specs.length} {product.specs.length === 1 ? "Model" : "Models"} in Series
          </span>
        </div>

        <SpecTable product={product} />
      </section>

      {/* Related Equipment */}
      <section className="mx-auto mt-20 max-w-7xl border-t border-slate-200 px-4 pt-16 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-bincan-600">
              Continue Exploring
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-arctic-900">
              Related Products
            </h2>
          </div>
          <Link
            href="/products/"
            className="inline-flex items-center gap-1 text-sm font-semibold text-bincan-600 hover:text-bincan-700"
          >
            All Products
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {fallbackRelated.map((item) => (
            <Link
              key={item.slug}
              href={`/products/${item.slug}/`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:border-bincan-300 hover:shadow-lg"
            >
              <div className="studio-stage-light relative flex h-52 items-center justify-center p-5">
                <span className="absolute left-3.5 top-3.5 z-10 rounded-full bg-white/95 px-2.5 py-1 font-mono text-[11px] font-semibold text-bincan-700">
                  {item.capacityMetric}
                </span>
                <img
                  src={assetUrl(item.heroImage)}
                  alt={item.name}
                  width={360}
                  height={360}
                  loading="lazy"
                  className="cutout-shadow-light relative z-10 max-h-36 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h3 className="text-sm font-bold text-arctic-900 group-hover:text-bincan-600">
                  {item.name}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs text-slate-600">{item.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
