"use client";

export function PrintButton({ label }: { label: string }) {
  return <button className="text-button print-button" type="button" onClick={() => window.print()}>{label}</button>;
}
