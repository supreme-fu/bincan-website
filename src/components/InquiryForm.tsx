"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { CheckCircle2, Copy, Mail, MessageCircle, Send, AlertCircle } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { PRODUCTS } from "@/data/products";

interface InquiryFormProps {
  defaultProduct?: string;
  compact?: boolean;
  onSuccess?: () => void;
}

interface SubmittedRfq {
  name: string;
  email: string;
  company: string;
  country: string;
  phone: string;
  product: string;
  voltage: string;
  quantity: string;
  message: string;
}

export function InquiryForm({
  defaultProduct = "",
  compact = false,
  onSuccess,
}: InquiryFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const announcerRef = useRef<HTMLDivElement>(null);
  const uid = useId();

  const [productValue, setProductValue] = useState(defaultProduct);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<SubmittedRfq | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setProductValue(defaultProduct);
  }, [defaultProduct]);

  // Modern Web Guidance: sync aria-invalid and aria-describedby with :user-invalid
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const flagged = new WeakSet<Element>();
    const supportsUserInvalid =
      typeof CSS !== "undefined" && CSS.supports("selector(:user-invalid)");

    const linkError = (el: HTMLElement, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
      else el.removeAttribute("aria-describedby");
    };

    const syncField = (
      el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement,
      announce = false
    ) => {
      const invalid = supportsUserInvalid
        ? el.matches(":user-invalid")
        : el.classList.contains("user-invalid-fallback");
      if (invalid) {
        el.setAttribute("aria-invalid", "true");
        linkError(el, true);
        flagged.add(el);
        if (announce && announcerRef.current && el.dataset.error) {
          const errNode = document.getElementById(el.dataset.error);
          if (errNode) {
            announcerRef.current.textContent = errNode.textContent?.trim() || "";
          }
        }
      } else if (flagged.has(el) || el.getAttribute("aria-invalid") !== "true") {
        el.setAttribute("aria-invalid", "false");
        linkError(el, false);
        flagged.delete(el);
      }
    };

    form.querySelectorAll("input, select, textarea").forEach((node) => {
      if (
        node instanceof HTMLInputElement ||
        node instanceof HTMLSelectElement ||
        node instanceof HTMLTextAreaElement
      ) {
        node.setAttribute("aria-invalid", "false");
      }
    });

    const onBlur = (e: FocusEvent) => {
      const target = e.target;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLSelectElement ||
        target instanceof HTMLTextAreaElement
      ) {
        if (!supportsUserInvalid && target.value.trim() !== "") {
          target.classList.toggle("user-invalid-fallback", !target.validity.valid);
          target.classList.toggle("user-valid-fallback", target.validity.valid);
        }
        syncField(target, true);
      }
    };

    const onInput = (e: Event) => {
      const target = e.target;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLSelectElement ||
        target instanceof HTMLTextAreaElement
      ) {
        if (!supportsUserInvalid && target.classList.contains("user-invalid-fallback")) {
          target.classList.toggle("user-invalid-fallback", !target.validity.valid);
          target.classList.toggle("user-valid-fallback", target.validity.valid);
        }
        syncField(target, false);
      }
    };

    const onInvalid = (e: Event) => {
      const target = e.target;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLSelectElement ||
        target instanceof HTMLTextAreaElement
      ) {
        if (!supportsUserInvalid) {
          target.classList.add("user-invalid-fallback");
        }
        syncField(target, false);
      }
    };

    form.addEventListener("blur", onBlur, true);
    form.addEventListener("input", onInput);
    form.addEventListener("invalid", onInvalid, true);
    return () => {
      form.removeEventListener("blur", onBlur, true);
      form.removeEventListener("input", onInput);
      form.removeEventListener("invalid", onInvalid, true);
    };
  }, [submitted]);

  const buildPlainSummary = (data: SubmittedRfq) => {
    return [
      `BINCAN Factory Quotation Request`,
      `--------------------------------`,
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Company: ${data.company || "N/A"}`,
      `Country / Region: ${data.country}`,
      `Phone / WhatsApp: ${data.phone || "N/A"}`,
      `Product / System: ${data.product || "General Commercial Refrigeration Inquiry"}`,
      `Voltage / Power Standard: ${data.voltage}`,
      `Estimated Quantity: ${data.quantity}`,
      `Project Details: ${data.message}`,
    ].join("\n");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;

    const fd = new FormData(form);
    const payload: SubmittedRfq = {
      name: String(fd.get("name") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      company: String(fd.get("company") || "").trim(),
      country: String(fd.get("country") || "").trim(),
      phone: String(fd.get("phone") || "").trim(),
      product: String(fd.get("product") || "").trim(),
      voltage: String(fd.get("voltage") || "220V / 50Hz (Standard)").trim(),
      quantity: String(fd.get("quantity") || "1 – 5 Units").trim(),
      message: String(fd.get("message") || "").trim(),
    };

    setSubmitting(true);
    try {
      if (SITE_CONFIG.contact.inquiryWebhookUrl) {
        await fetch(SITE_CONFIG.contact.inquiryWebhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
        });
      }
      setSubmitted(payload);
      onSuccess?.();
    } catch {
      // Fallback gracefully to direct email dispatch view so lead is never lost
      setSubmitted(payload);
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    const summaryText = buildPlainSummary(submitted);
    const whatsappHref = `${SITE_CONFIG.contact.whatsappUrl}?text=${encodeURIComponent(
      summaryText
    )}`;
    const mailtoHref = `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
      `BINCAN Quotation Request: ${submitted.product || "Commercial Refrigeration"}`
    )}&body=${encodeURIComponent(summaryText)}`;

    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 text-slate-900">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" aria-hidden="true" />
          <div className="space-y-2">
            <h3 className="text-lg font-bold text-slate-900">
              Quotation Brief Ready to Send
            </h3>
            <p className="text-sm leading-relaxed text-slate-700">
              Thank you, <span className="font-semibold">{submitted.name}</span>. Your technical
              specifications have been formatted for our Guangzhou export desk. Send directly via
              WhatsApp, Email, or copy the brief below.
            </p>
          </div>
        </div>

        <pre className="mt-4 overflow-x-auto whitespace-pre-wrap break-words rounded-xl border border-slate-200 bg-white p-4 font-mono text-xs leading-relaxed text-slate-700">
          {summaryText}
        </pre>

        <div className="mt-4 flex flex-wrap gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-[#1ebe5d]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Send via WhatsApp
          </a>
          <a
            href={mailtoHref}
            className="inline-flex items-center gap-2 rounded-xl bg-bincan-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-bincan-700"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Send via Email
          </a>
          <button
            type="button"
            onClick={async () => {
              await navigator.clipboard?.writeText(summaryText);
              setCopied(true);
              setTimeout(() => setCopied(false), 2500);
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
          >
            <Copy className="h-4 w-4" aria-hidden="true" />
            {copied ? "Copied to Clipboard" : "Copy Brief"}
          </button>
          <button
            type="button"
            onClick={() => setSubmitted(null)}
            className="inline-flex items-center rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900"
          >
            Submit Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
      <div ref={announcerRef} aria-live="polite" className="visually-hidden" />

      <div className={compact ? "grid grid-cols-1 gap-4 sm:grid-cols-2" : "grid grid-cols-1 gap-4 md:grid-cols-2"}>
        <div>
          <label htmlFor={`${uid}-name`} className="block text-sm font-semibold text-slate-800">
            Full Name <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <input
            id={`${uid}-name`}
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Alex Morgan"
            data-error={`${uid}-name-err`}
            className="rfq-input mt-1.5"
          />
          <div id={`${uid}-name-err`} className="rfq-error-msg">
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Error: Please enter your full name.</span>
          </div>
        </div>

        <div>
          <label htmlFor={`${uid}-email`} className="block text-sm font-semibold text-slate-800">
            Business Email <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <span id={`${uid}-email-hint`} className="mt-0.5 block text-xs text-slate-500">
            Format: name@company.com
          </span>
          <input
            id={`${uid}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="procurement@company.com"
            aria-describedby={`${uid}-email-hint`}
            data-error={`${uid}-email-err`}
            className="rfq-input mt-1"
          />
          <div id={`${uid}-email-err`} className="rfq-error-msg">
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Error: Enter a valid business email address.</span>
          </div>
        </div>

        <div>
          <label htmlFor={`${uid}-company`} className="block text-sm font-semibold text-slate-800">
            Company / Brand Name
          </label>
          <input
            id={`${uid}-company`}
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Pacific Beverage Group"
            className="rfq-input mt-1.5"
          />
        </div>

        <div>
          <label htmlFor={`${uid}-country`} className="block text-sm font-semibold text-slate-800">
            Country / Destination <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <input
            id={`${uid}-country`}
            name="country"
            type="text"
            required
            autoComplete="country-name"
            placeholder="United States / UAE / Australia"
            data-error={`${uid}-country-err`}
            className="rfq-input mt-1.5"
          />
          <div id={`${uid}-country-err`} className="rfq-error-msg">
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Error: Enter your country or shipping destination.</span>
          </div>
        </div>

        <div>
          <label htmlFor={`${uid}-phone`} className="block text-sm font-semibold text-slate-800">
            Phone / WhatsApp
          </label>
          <input
            id={`${uid}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+1 555 019 2834"
            className="rfq-input mt-1.5"
          />
        </div>

        <div>
          <label htmlFor={`${uid}-voltage`} className="block text-sm font-semibold text-slate-800">
            Target Voltage / Power
          </label>
          <select id={`${uid}-voltage`} name="voltage" className="rfq-input mt-1.5">
            {SITE_CONFIG.exportCapabilities.voltages.map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="sm:col-span-2">
          <label htmlFor={`${uid}-product`} className="block text-sm font-semibold text-slate-800">
            Product Series or Bar Solution
          </label>
          <select
            id={`${uid}-product`}
            name="product"
            value={productValue}
            onChange={(e) => setProductValue(e.target.value)}
            className="rfq-input mt-1.5"
          >
            <option value="">General Inquiry / Multiple Equipment</option>
            <optgroup label="Turnkey Bar Systems">
              <option value="3.0 m Water Bar System">3.0 m Water Bar System</option>
              <option value="3.5 m Tea Bar System">3.5 m Tea Bar System</option>
              <option value="4.0 m Coffee Bar System">4.0 m Coffee Bar System</option>
              <option value="5.3 m Flagship Tea Bar">5.3 m Flagship Tea Bar</option>
            </optgroup>
            <optgroup label="Equipment Series">
              {PRODUCTS.map((p) => (
                <option key={p.slug} value={p.name}>
                  {p.name}
                </option>
              ))}
            </optgroup>
          </select>
        </div>

        <div>
          <label htmlFor={`${uid}-qty`} className="block text-sm font-semibold text-slate-800">
            Est. Quantity
          </label>
          <select id={`${uid}-qty`} name="quantity" className="rfq-input mt-1.5">
            <option value="1 – 5 Units">1 – 5 Units</option>
            <option value="6 – 20 Units">6 – 20 Units</option>
            <option value="21 – 50 Units">21 – 50 Units</option>
            <option value="Full Container / Distributor">Full Container / Distributor</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor={`${uid}-message`} className="block text-sm font-semibold text-slate-800">
          Project Requirements &amp; Customization Notes{" "}
          <span className="text-red-600" aria-hidden="true">*</span>
        </label>
        <span id={`${uid}-msg-hint`} className="mt-0.5 block text-xs text-slate-500">
          Include target daily ice output (kg/24h), ice shape, bar dimensions, or OEM/ODM requests.
        </span>
        <textarea
          id={`${uid}-message`}
          name="message"
          rows={compact ? 3 : 4}
          required
          minLength={10}
          aria-describedby={`${uid}-msg-hint`}
          data-error={`${uid}-msg-err`}
          placeholder="We are opening 3 specialty coffee & tea stores and need 225 kg/24h cube ice makers plus 3.5m custom stainless water bars (110V/60Hz)..."
          className="rfq-input mt-1 resize-y"
        />
        <div id={`${uid}-msg-err`} className="rfq-error-msg">
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Error: Please provide at least 10 characters about your project requirements.</span>
        </div>
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-500">
          Factory-direct response within 24 business hours •{" "}
          <span className="font-medium text-slate-700">2-Yr Machine / 5-Yr Compressor Warranty</span>
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-bincan-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-bincan-700 disabled:opacity-60"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          {submitting ? "Preparing Quote..." : "Request Factory Quote"}
        </button>
      </div>
    </form>
  );
}
