"use client";

import { Printer } from "lucide-react";

export function PrintCvButton() {
  const handlePrint = () => {
    if (typeof window !== "undefined") window.print();
  };

  return (
    <button
      type="button"
      onClick={handlePrint}
      className="inline-flex items-center gap-2 rounded-xl bg-electric-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-electric-500"
    >
      <Printer className="h-4 w-4" aria-hidden="true" />
      Simpan / Cetak PDF
    </button>
  );
}