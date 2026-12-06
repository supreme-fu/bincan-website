"use client";

import React from "react";
import { useQuoteModal } from "./QuoteModalProvider";

interface QuoteButtonProps {
  productName?: string;
  children: React.ReactNode;
  className?: string;
}

export function QuoteButton({ productName = "", children, className = "" }: QuoteButtonProps) {
  const { openQuoteModal } = useQuoteModal();
  return (
    <button type="button" onClick={() => openQuoteModal(productName)} className={className}>
      {children}
    </button>
  );
}
