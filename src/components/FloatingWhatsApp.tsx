"use client";

import React, { useEffect, useRef, useState } from "react";
import { ExternalLink, MessageCircle, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { assetUrl } from "@/lib/assets";

export function FloatingWhatsApp() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onMouseDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onMouseDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onMouseDown);
    };
  }, []);

  const chatHref = `${SITE_CONFIG.contact.whatsappUrl}?text=${encodeURIComponent(
    "Hello BINCAN, I would like a factory quotation for your commercial ice makers / refrigeration equipment."
  )}`;

  return (
    <div ref={containerRef} className="fixed right-5 bottom-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div
          id="whatsapp-quick-card"
          className="w-72 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-arctic-950/25"
        >
          <div className="flex items-center justify-between bg-[#075E54] px-4 py-3 text-white">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-200">
                WhatsApp Business
              </div>
              <div className="text-sm font-bold">BINCAN Export Desk</div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp card"
              className="rounded-lg p-1 text-emerald-100 transition hover:bg-white/15 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="p-4 text-center">
            <p className="text-xs font-medium text-slate-600">
              Scan with WhatsApp camera to chat directly with{" "}
              <strong className="text-slate-900">YuNan Huang</strong>
            </p>
            <div className="mx-auto my-3 inline-flex rounded-xl border border-slate-200 bg-white p-2 shadow-xs">
              <img
                src={assetUrl(SITE_CONFIG.contact.whatsappQrImage)}
                alt="BINCAN WhatsApp Business QR Code"
                width={156}
                height={156}
                className="h-36 w-36 object-contain"
              />
            </div>
            <div className="font-mono text-xs font-semibold text-slate-700">
              {SITE_CONFIG.contact.whatsappDisplay}
            </div>
            <a
              href={chatHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-[#1ebe5d]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Start WhatsApp Chat</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="whatsapp-quick-card"
        aria-label="WhatsApp Business instant chat and QR code"
        className="group inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-slate-950 shadow-xl shadow-slate-950/20 ring-2 ring-white transition hover:scale-[1.03] hover:bg-[#1ebe5d]"
      >
        <MessageCircle className="h-5 w-5 fill-slate-950/15" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp Us</span>
      </button>
    </div>
  );
}
