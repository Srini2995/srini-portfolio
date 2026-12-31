'use client';

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="border-ink hover:bg-bloom min-h-12 border-2 px-5 font-semibold print:hidden"
    >
      Print or save as PDF
    </button>
  );
}
