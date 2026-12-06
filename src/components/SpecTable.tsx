import React from "react";
import type { ProductSeries } from "@/data/products";

interface SpecTableProps {
  product: ProductSeries;
}

export function SpecTable({ product }: SpecTableProps) {
  const captionId = `spec-caption-${product.slug}`;
  const { capacityHeader, secondaryHeader, extraHeader } = product.specColumns;

  return (
    <div className="space-y-3">
      {/* Modern Web Guidance: keyboard-scrollable region + semantic table + @container responsive cards */}
      <div
        tabIndex={0}
        role="region"
        aria-labelledby={captionId}
        className="spec-table-wrapper"
      >
        <table className="spec-table">
          <caption id={captionId} className="sr-only">
            Technical specifications for {product.name}
          </caption>
          <thead>
            <tr>
              <th scope="col">Model</th>
              <th scope="col">Dimensions (L×W×H)</th>
              <th scope="col">{capacityHeader}</th>
              {secondaryHeader && <th scope="col">{secondaryHeader}</th>}
              <th scope="col">Power</th>
              <th scope="col">Voltage</th>
              <th scope="col">Cooling</th>
              {extraHeader && <th scope="col">{extraHeader}</th>}
            </tr>
          </thead>
          <tbody>
            {product.specs.map((row) => (
              <tr key={row.model}>
                <th scope="row">{row.model}</th>
                <td data-label="Dimensions" className="font-mono text-xs sm:text-sm">
                  {row.dimensions}
                </td>
                <td data-label={capacityHeader} className="font-semibold text-arctic-900">
                  {row.capacityLabel}
                </td>
                {secondaryHeader && (
                  <td data-label={secondaryHeader}>{row.secondaryCapacity || "—"}</td>
                )}
                <td data-label="Power" className="font-mono">
                  {row.power}
                </td>
                <td data-label="Voltage">{row.voltage}</td>
                <td data-label="Cooling">{row.cooling}</td>
                {extraHeader && <td data-label={extraHeader}>{row.extra || "—"}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs leading-relaxed text-slate-500">
        Note: {product.specNote}
      </p>
    </div>
  );
}
