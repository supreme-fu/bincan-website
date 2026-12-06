"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { X, ShieldCheck } from "lucide-react";
import { InquiryForm } from "./InquiryForm";

interface QuoteModalContextValue {
  openQuoteModal: (productName?: string) => void;
}

const QuoteModalContext = createContext<QuoteModalContextValue>({
  openQuoteModal: () => {},
});

export function useQuoteModal() {
  return useContext(QuoteModalContext);
}

export function QuoteModalProvider({ children }: { children: React.ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selectedProduct, setSelectedProduct] = useState("");
  const [formKey, setFormKey] = useState(0);

  const openQuoteModal = useCallback((productName = "") => {
    setSelectedProduct(productName);
    setFormKey((k) => k + 1);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  const closeQuoteModal = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
  }, []);

  // Modern Web Guidance: light-dismiss pointer fallback where closedby="any" is unsupported (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
    };
    dialog.addEventListener("close", handleClose);

    if ("closedBy" in HTMLDialogElement.prototype) {
      return () => dialog.removeEventListener("close", handleClose);
    }

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  return (
    <QuoteModalContext.Provider value={{ openQuoteModal }}>
      {children}
      {/* Native <dialog> modal — no redundant role="dialog" or aria-modal per Modern Web Guidance */}
      <dialog
        ref={dialogRef}
        id="bincan-rfq-modal"
        aria-labelledby="bincan-rfq-modal-title"
        {...({ closedby: "any" } as Record<string, string>)}
        className="bincan-dialog"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-arctic-900 px-6 py-4 text-white">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-cryo-300">
              Factory-Direct Global Export
            </p>
            <h1 id="bincan-rfq-modal-title" className="text-lg font-bold tracking-tight text-white">
              Request a Technical Quote
            </h1>
          </div>
          <button
            type="button"
            onClick={closeQuoteModal}
            aria-label="Close quotation dialog"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-300 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6">
          <div className="mb-5 flex flex-wrap items-center gap-2 rounded-xl border border-glacier-200 bg-glacier-50 px-4 py-2.5 text-xs font-medium text-arctic-900">
            <ShieldCheck className="h-4 w-4 shrink-0 text-bincan-600" aria-hidden="true" />
            <span>
              Direct from Guangzhou Bincan Factory • Custom 110V/220V/380V • 2-Year Machine &amp;
              5-Year Compressor Warranty
            </span>
          </div>
          <InquiryForm key={formKey} defaultProduct={selectedProduct} compact />
        </div>
      </dialog>
    </QuoteModalContext.Provider>
  );
}
