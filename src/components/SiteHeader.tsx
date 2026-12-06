"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Mail,
  Menu,
  Phone,
  X,
  ArrowRight,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { PRODUCT_CATEGORIES } from "@/data/products";
import { useQuoteModal } from "./QuoteModalProvider";
import { assetUrl } from "@/lib/assets";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/products/", label: "Products", hasDropdown: true },
  { href: "/solutions/", label: "Bar Solutions" },
  { href: "/about/", label: "About Us" },
  { href: "/contact/", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname() || "/";
  const { openQuoteModal } = useQuoteModal();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsMenuOpen, setProductsMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);

  const normalize = (p: string) => (p.endsWith("/") ? p : `${p}/`);
  const current = normalize(pathname);

  useEffect(() => {
    setMobileOpen(false);
    setProductsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setProductsMenuOpen(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProductsMenuOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      {/* Top Utility Bar: Right-Aligned Extensible Contact & Social Icon Strip */}
      <div className="bg-arctic-950 text-slate-300">
        <div className="mx-auto flex max-w-7xl items-center justify-end gap-2 px-4 py-1.5 sm:px-6 lg:px-8">
          <a
            href={SITE_CONFIG.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            title="WhatsApp"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-slate-300 transition hover:bg-white/10 hover:text-[#25D366]"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm5.8 14.08c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.14.1-1.84-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.59.84 2.05.91 2.2.07.15.12.32.02.52-.1.2-.15.32-.3.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.35.07.12.07.72-.17 1.4Z" />
            </svg>
          </a>
          <a
            href={SITE_CONFIG.contact.phoneHref}
            aria-label="Call BINCAN"
            title="Call Us"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-slate-300 transition hover:bg-white/10 hover:text-cryo-300"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${SITE_CONFIG.contact.email}`}
            aria-label="Email BINCAN"
            title="Email"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-slate-300 transition hover:bg-white/10 hover:text-cryo-300"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href={SITE_CONFIG.social.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow BINCAN on Facebook"
            title="Facebook"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-slate-300 transition hover:bg-white/10 hover:text-[#1877F2]"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
              <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.84c0-2.52 1.49-3.91 3.78-3.91 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.44 2.91h-2.34V22c4.78-.76 8.43-4.92 8.43-9.94Z" />
            </svg>
          </a>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Identity */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3 focus-visible:rounded-lg"
          aria-label="BINCAN Commercial Refrigeration — Home"
        >
          <img
            src={assetUrl("/images/brand/bincan-logo.svg")}
            alt="BINCAN Logo"
            width={44}
            height={44}
            className="h-11 w-11 rounded-full object-contain"
          />
          <div className="flex flex-col leading-none">
            <span className="font-display text-xl font-extrabold tracking-tight text-arctic-900">
              BINCAN
            </span>
            <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-bincan-600">
              Commercial Refrigeration
            </span>
          </div>
        </Link>

        {/* Primary Semantic Navigation */}
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? current === "/"
                  : current.startsWith(normalize(item.href));

              if (item.hasDropdown) {
                return (
                  <li
                    key={item.href}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setProductsMenuOpen(true)}
                    onMouseLeave={() => setProductsMenuOpen(false)}
                  >
                    <div className="flex items-center">
                      <Link
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        className={`rounded-l-lg px-3.5 py-2 text-sm font-semibold transition ${
                          isActive
                            ? "text-bincan-600 underline decoration-2 underline-offset-8"
                            : "text-slate-700 hover:text-bincan-600"
                        }`}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        aria-expanded={productsMenuOpen}
                        aria-controls="desktop-products-submenu"
                        aria-label="Toggle product categories menu"
                        onClick={() => setProductsMenuOpen((o) => !o)}
                        className="rounded-r-lg py-2 pr-2.5 pl-0.5 text-slate-500 transition hover:text-bincan-600"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            productsMenuOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    {/* Mega Dropdown */}
                    {productsMenuOpen && (
                      <div
                        id="desktop-products-submenu"
                        className="absolute left-1/2 top-full z-50 w-[640px] -translate-x-1/2 pt-2"
                      >
                        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl shadow-arctic-950/15">
                          <div className="grid grid-cols-2 gap-2">
                            {PRODUCT_CATEGORIES.map((cat) => (
                              <Link
                                key={cat.id}
                                href={`/products/?category=${cat.id}`}
                                className="group flex items-center gap-3 rounded-xl p-2.5 transition hover:bg-glacier-50"
                              >
                                <div className="studio-stage-light flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-glacier-100 p-1.5">
                                  <img
                                    src={assetUrl(cat.heroImage)}
                                    alt={cat.name}
                                    width={56}
                                    height={56}
                                    fetchPriority="low"
                                    className="max-h-11 max-w-11 object-contain"
                                  />
                                </div>
                                <div className="min-w-0">
                                  <div className="text-sm font-semibold text-slate-900 group-hover:text-bincan-600">
                                    {cat.shortName}
                                  </div>
                                  <div className="font-mono text-[11px] text-slate-500">
                                    {cat.tagline}
                                  </div>
                                </div>
                              </Link>
                            ))}
                          </div>
                          <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
                            <span className="text-xs text-slate-500">
                              17 commercial equipment series • Custom OEM/ODM supported
                            </span>
                            <Link
                              href="/products/"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-bincan-600 hover:text-bincan-700"
                            >
                              View All Products
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    )}
                  </li>
                );
              }

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`rounded-lg px-3.5 py-2 text-sm font-semibold whitespace-nowrap transition ${
                      isActive
                        ? "text-bincan-600 underline decoration-2 underline-offset-8"
                        : "text-slate-700 hover:text-bincan-600"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => openQuoteModal("")}
            className="hidden items-center gap-2 rounded-xl bg-bincan-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-bincan-600/20 transition hover:bg-bincan-700 sm:inline-flex"
          >
            Request Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition hover:bg-slate-50 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-panel"
          className="border-t border-slate-200 bg-white px-4 py-5 shadow-xl lg:hidden"
        >
          <nav aria-label="Mobile Primary">
            <ul className="space-y-1">
              {NAV_LINKS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? current === "/"
                    : current.startsWith(normalize(item.href));
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={`block rounded-xl px-4 py-3 text-base font-semibold ${
                        isActive
                          ? "bg-glacier-50 text-bincan-600"
                          : "text-slate-800 hover:bg-slate-50"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-4 border-t border-slate-100 pt-4">
              <p className="px-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Equipment Lines
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2 px-2">
                {PRODUCT_CATEGORIES.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/products/?category=${cat.id}`}
                    className="rounded-lg bg-glacier-50 px-3 py-2 text-xs font-semibold text-arctic-900 hover:bg-glacier-100"
                  >
                    {cat.shortName}
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-5 px-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openQuoteModal("");
                }}
                className="w-full rounded-xl bg-bincan-600 px-5 py-3 text-center text-sm font-semibold text-white hover:bg-bincan-700"
              >
                Request Factory Quote
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
