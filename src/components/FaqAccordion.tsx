import React from "react";
import { GLOBAL_FAQS } from "@/data/site";

export function FaqAccordion() {
  return (
    <section aria-labelledby="bincan-faq-heading" className="bincan-faq mx-auto max-w-4xl">
      <div className="mb-10 text-center">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-bincan-600">
          FAQ
        </p>
        <h2
          id="bincan-faq-heading"
          className="mt-2 text-3xl font-bold tracking-tight text-arctic-900 sm:text-4xl"
        >
          Frequently Asked Questions
        </h2>
      </div>

      {/* Modern Web Guidance: native adjacent <details>, no heading inside <summary>, non-exclusive so buyers can compare answers */}
      <div className="space-y-3">
        {GLOBAL_FAQS.map((item, idx) => (
          <details key={item.question} open={idx === 0}>
            <summary>{item.question}</summary>
            <div className="px-6 pb-5 pl-12 text-sm leading-relaxed text-slate-600">
              {item.answer}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
