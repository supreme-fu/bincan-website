import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-28 text-center">
      <p className="font-mono text-sm font-bold text-bincan-600">404</p>
      <h1 className="mt-2 text-3xl font-extrabold text-arctic-900">Page Not Found</h1>
      <p className="mt-3 text-sm text-slate-600">
        The page you requested could not be found. Browse our commercial equipment catalog or
        return to the homepage.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-bincan-600 px-5 py-3 text-sm font-semibold text-white hover:bg-bincan-700"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Homepage
        </Link>
        <Link
          href="/products/"
          className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800 hover:border-bincan-500 hover:text-bincan-600"
        >
          View Products
        </Link>
      </div>
    </div>
  );
}
