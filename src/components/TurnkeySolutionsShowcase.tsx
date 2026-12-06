"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Ruler } from "lucide-react";
import { TURNKEY_BAR_SYSTEMS } from "@/data/solutions";
import { useQuoteModal } from "./QuoteModalProvider";
import { Bar3DViewer } from "./Bar3DViewer";

export function TurnkeySolutionsShowcase({ showFullLink = true }: { showFullLink?: boolean }) {
  const [activeId, setActiveId] = useState(TURNKEY_BAR_SYSTEMS[1].id);
  const { openQuoteModal } = useQuoteModal();

  const current =
    TURNKEY_BAR_SYSTEMS.find((s) => s.id === activeId) ?? TURNKEY_BAR_SYSTEMS[0];

  return (
    <div className="space-y-8">
      {/* Length Selector Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        {TURNKEY_BAR_SYSTEMS.map((sys) => {
          const active = sys.id === current.id;
          return (
            <button
              key={sys.id}
              type="button"
              onClick={() => setActiveId(sys.id)}
              aria-pressed={active}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                active
                  ? "border-bincan-600 bg-bincan-600 text-white shadow-md shadow-bincan-600/20"
                  : "border-slate-200 bg-white text-slate-700 hover:border-bincan-400 hover:text-bincan-600"
              }`}
            >
              <Ruler className="h-4 w-4" aria-hidden="true" />
              <span>{sys.length} System</span>
            </button>
          );
        })}
      </div>

      {/* Interactive Blueprint Stage + Module Spec Card */}
      <div className="overflow-hidden rounded-3xl border border-glacier-200 bg-white shadow-xl shadow-arctic-950/5">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Interactive 360° Draggable 3D Modular Bar Assembly */}
          <div className="studio-grid-blueprint flex flex-col justify-between border-b border-glacier-200 p-5 sm:p-7 lg:col-span-7 lg:border-r lg:border-b-0">
            <Bar3DViewer systemId={current.id} systemLength={current.length} />

            {/* Module Dimension Strip */}
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {current.modules.map((mod) => (
                <div
                  key={mod.code}
                  className="flex items-center gap-3 rounded-xl border border-glacier-200/80 bg-white/95 px-3.5 py-2.5"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-arctic-900 font-mono text-xs font-bold text-white">
                    {mod.code}
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-xs font-bold text-slate-900">{mod.name}</div>
                    <div className="font-mono text-[11px] text-bincan-700">{mod.dimensions}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Engineering Details */}
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
            <div className="space-y-5">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-bincan-600">
                  {current.targetStore}
                </p>
                <h3 className="mt-1.5 text-2xl font-bold text-arctic-900">{current.name}</h3>
              </div>

              <p className="text-sm leading-relaxed text-slate-600">{current.summary}</p>

              <div className="space-y-2.5 pt-2">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Integrated Capabilities
                </p>
                <ul className="space-y-2">
                  {current.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-bincan-600"
                        aria-hidden="true"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-6">
              <button
                type="button"
                onClick={() => openQuoteModal(current.name)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-bincan-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-bincan-700"
              >
                Request Custom Layout
              </button>
              {showFullLink && (
                <Link
                  href="/solutions/"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-bincan-400 hover:text-bincan-600"
                >
                  All Solutions
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
