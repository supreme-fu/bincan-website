"use client";

import React, { useState } from "react";
import { assetUrl } from "@/lib/assets";

interface GalleryItem {
  src: string;
  alt: string;
  isCutout?: boolean;
}

export function ProductGallery({ items }: { items: GalleryItem[] }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = items[selectedIdx] ?? items[0];

  return (
    <div className="space-y-4">
      {/* Main Stage: Cutouts blend onto soft studio glacier backdrop; detail photos frame cleanly */}
      <div
        className={`relative flex h-[360px] items-center justify-center overflow-hidden rounded-3xl border border-glacier-200 sm:h-[440px] ${
          current.isCutout ? "studio-stage-light p-8" : "bg-slate-950 p-3"
        }`}
      >
        <img
          src={assetUrl(current.src)}
          alt={current.alt}
          width={900}
          height={900}
          fetchPriority="high"
          className={
            current.isCutout
              ? "cutout-shadow-light relative z-10 max-h-[340px] w-auto object-contain sm:max-h-[390px]"
              : "h-full w-full rounded-2xl object-cover"
          }
        />
      </div>

      {/* Thumbnail Strip */}
      {items.length > 1 && (
        <div className="flex flex-wrap gap-3" role="group" aria-label="Product views">
          {items.map((item, idx) => {
            const active = idx === selectedIdx;
            return (
              <button
                key={item.src}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                aria-label={`View image ${idx + 1}: ${item.alt}`}
                aria-pressed={active}
                className={`flex h-20 w-20 items-center justify-center overflow-hidden rounded-xl border-2 transition ${
                  active
                    ? "border-bincan-600 ring-2 ring-bincan-600/20"
                    : "border-slate-200 hover:border-bincan-300"
                } ${item.isCutout ? "bg-glacier-50 p-2" : "bg-slate-900"}`}
              >
                <img
                  src={assetUrl(item.src)}
                  alt={item.alt}
                  width={80}
                  height={80}
                  className={
                    item.isCutout
                      ? "max-h-full max-w-full object-contain"
                      : "h-full w-full object-cover"
                  }
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
