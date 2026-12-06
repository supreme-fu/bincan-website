import React from "react";
import type { Metadata } from "next";
import {
  Clock,
  ExternalLink,
  Facebook,
  Globe2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { InquiryForm } from "@/components/InquiryForm";
import { assetUrl } from "@/lib/assets";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Guangzhou Bincan Refrigeration Equipment Co., Ltd. for factory quotes on commercial ice makers, refrigeration, custom beverage bars, and OEM projects.",
};

export default function ContactPage() {
  const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    "No. 7 Songzhuang Road, Liantang Village, Xinhua Street, Huadu District, Guangzhou, Guangdong, China"
  )}`;

  return (
    <div className="bg-glacier-50/40 pb-24">
      {/* Header */}
      <section className="bg-arctic-950 py-14 text-white sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cryo-300">
              Factory Direct
            </p>
            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Contact Us
            </h1>
            <p className="text-base leading-relaxed text-slate-300">
              Share your target ice capacity, refrigeration specs, or bar floor plan. Our Guangzhou
              export team responds within 24 business hours.
            </p>
          </div>
        </div>
      </section>

      {/* Main Split: RFQ Form + Direct Factory Details */}
      <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Working Accessible Inquiry Form */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            <div className="mb-6 border-b border-slate-100 pb-5">
              <h2 className="text-2xl font-extrabold text-arctic-900">
                Request a Quote
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Fields marked with <span className="font-semibold text-red-600">*</span> are
                required so we can match the right voltage, capacity, and shipping estimate.
              </p>
            </div>
            <InquiryForm />
          </div>

          {/* Right: Factory Details & Export Info */}
          <aside className="space-y-6 lg:col-span-5">
            {/* Instant WhatsApp Business QR & Facebook Card */}
            <div className="rounded-3xl border border-emerald-200/80 bg-white p-6 shadow-sm sm:p-7">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-700">
                    Fastest Response
                  </span>
                  <h2 className="mt-0.5 text-lg font-extrabold text-arctic-900">
                    WhatsApp and Facebook
                  </h2>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>

              <div className="mt-5 flex flex-col items-center gap-5 rounded-2xl border border-slate-100 bg-glacier-50/70 p-4 sm:flex-row">
                <div className="shrink-0 rounded-xl border border-slate-200 bg-white p-2 shadow-xs">
                  <img
                    src={assetUrl(SITE_CONFIG.contact.whatsappQrImage)}
                    alt="Scan to chat with BINCAN Ice Machine Factory on WhatsApp"
                    width={136}
                    height={136}
                    className="h-32 w-32 object-contain"
                  />
                </div>
                <div className="space-y-2 text-center sm:text-left">
                  <div className="text-sm font-bold text-arctic-900">
                    {SITE_CONFIG.contact.whatsappContactName}
                  </div>
                  <div className="font-mono text-sm font-semibold text-emerald-700">
                    {SITE_CONFIG.contact.whatsappDisplay}
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600">
                    Scan the QR code with WhatsApp or click below for instant factory pricing,
                    videos, and bar layout advice.
                  </p>
                  <div className="flex flex-wrap justify-center gap-2 pt-1 sm:justify-start">
                    <a
                      href={SITE_CONFIG.contact.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#25D366] px-4 py-2 text-xs font-bold text-slate-950 transition hover:bg-[#1ebe5d]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      Chat on WhatsApp
                    </a>
                    <a
                      href={SITE_CONFIG.social.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:border-bincan-500 hover:text-bincan-600"
                    >
                      <Facebook className="h-3.5 w-3.5 text-bincan-600" aria-hidden="true" />
                      Facebook Page
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
              <h2 className="text-lg font-extrabold text-arctic-900">
                Factory Headquarters
              </h2>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-bincan-600">
                {SITE_CONFIG.companyLegalName}
              </p>

              <ul className="mt-6 space-y-4 text-sm text-slate-700">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-bincan-600" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-slate-900">Factory Address</div>
                    <p className="mt-0.5 text-slate-600">{SITE_CONFIG.contact.address}</p>
                    <a
                      href={mapsSearchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-bincan-600 hover:text-bincan-700"
                    >
                      Open in Google Maps
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-bincan-600" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-slate-900">Direct Telephone</div>
                    <a
                      href={SITE_CONFIG.contact.phoneHref}
                      className="mt-0.5 block font-mono text-bincan-700 hover:underline"
                    >
                      {SITE_CONFIG.contact.phone}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-bincan-600" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-slate-900">Email</div>
                    <a
                      href={`mailto:${SITE_CONFIG.contact.email}`}
                      className="mt-0.5 block break-all text-bincan-700 hover:underline"
                    >
                      {SITE_CONFIG.contact.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-bincan-600" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-slate-900">Business Hours</div>
                    <span className="mt-0.5 block text-slate-600">
                      {SITE_CONFIG.contact.workingHours}
                    </span>
                  </div>
                </li>
              </ul>
            </div>

            {/* Global Warranty & Export Support Box */}
            <div className="rounded-3xl bg-arctic-950 p-6 text-white sm:p-7">
              <div className="flex items-center gap-2 text-cryo-300">
                <ShieldCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span className="font-mono text-xs font-bold uppercase tracking-wider">
                  Warranty
                </span>
              </div>
              <h3 className="mt-3 text-lg font-bold">
                2 Year Machine, 5 Year Compressor
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Every exported BINCAN unit includes remote engineering support, spare-parts supply,
                and pre-shipment run-in verification.
              </p>

              <div className="mt-5 border-t border-arctic-800 pt-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-cryo-300">
                  <Globe2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Supported International Power Standards</span>
                </div>
                <ul className="mt-2.5 grid grid-cols-1 gap-1.5 text-xs text-slate-300">
                  {SITE_CONFIG.exportCapabilities.voltages.map((v) => (
                    <li key={v} className="font-mono">
                      • {v}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
