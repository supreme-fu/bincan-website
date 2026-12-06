import React from "react";
import Link from "next/link";
import {
  Facebook,
  Globe2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { PRODUCT_CATEGORIES } from "@/data/products";
import { assetUrl } from "@/lib/assets";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-arctic-800 bg-arctic-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="space-y-5 lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <img
                src={assetUrl("/images/brand/bincan-logo.svg")}
                alt="BINCAN Logo"
                width={48}
                height={48}
                loading="lazy"
                className="h-12 w-12 rounded-full object-contain"
              />
              <div>
                <div className="font-display text-xl font-extrabold tracking-tight text-white">
                  BINCAN
                </div>
                <div className="text-[11px] font-medium uppercase tracking-[0.15em] text-cryo-300">
                  Commercial Refrigeration
                </div>
              </div>
            </Link>

            <p className="text-sm leading-relaxed text-slate-400">
              {SITE_CONFIG.companyLegalName} — dedicated commercial ice machine, refrigeration, and
              turnkey stainless steel beverage bar manufacturer in Guangzhou since{" "}
              {SITE_CONFIG.foundedYear}.
            </p>

            <div className="rounded-xl border border-arctic-800 bg-arctic-900/80 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cryo-300">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Factory Warranty Commitment</span>
              </div>
              <p className="mt-1.5 text-sm font-medium text-white">
                {SITE_CONFIG.warranty.summary}
              </p>
            </div>

            {/* Social & Instant Messaging */}
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={SITE_CONFIG.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/20"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a
                href={SITE_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-sky-400/30 bg-sky-500/10 px-3.5 py-2 text-xs font-semibold text-sky-200 transition hover:bg-sky-500/20"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
                <span>Facebook Page</span>
              </a>
            </div>
          </div>

          {/* Equipment Links */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-white">
              Equipment Lines
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PRODUCT_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/products/?category=${cat.id}`}
                    className="text-slate-400 transition hover:text-white"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Solutions */}
          <div className="lg:col-span-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-white">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/products/" className="text-slate-400 transition hover:text-white">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/solutions/" className="text-slate-400 transition hover:text-white">
                  Turnkey Bar Solutions
                </Link>
              </li>
              <li>
                <Link href="/about/" className="text-slate-400 transition hover:text-white">
                  About BINCAN
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="text-slate-400 transition hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Factory Contact */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-white">
              Factory Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cryo-400" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.address}</span>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-emerald-300 transition hover:text-emerald-200"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="font-mono">WhatsApp: {SITE_CONFIG.contact.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="inline-flex items-center gap-2.5 transition hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-cryo-400" aria-hidden="true" />
                  <span className="font-mono">{SITE_CONFIG.contact.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="inline-flex items-center gap-2.5 transition hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-cryo-400" aria-hidden="true" />
                  <span className="break-all">{SITE_CONFIG.contact.email}</span>
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-xs text-slate-400">
                <Globe2 className="h-4 w-4 shrink-0 text-cryo-400" aria-hidden="true" />
                <span>Export voltages: 110V / 220V / 380V (50/60Hz)</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-arctic-800 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>
            &copy; {year} {SITE_CONFIG.companyLegalName}. All rights reserved.
          </p>
          <p>Made by BINCAN Commercial Refrigeration</p>
        </div>
      </div>
    </footer>
  );
}
