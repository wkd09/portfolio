"use client";

import { useState } from "react";
import { email } from "@/data/ui";

export function CopyEmailButton({ label, copied, failed, className = "text-button" }: {
  label: string;
  copied: string;
  failed: string;
  className?: string;
}) {
  const [message, setMessage] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage(copied);
    } catch {
      setMessage(failed);
    }
  }

  return (
    <span className="copy-email">
      <button type="button" className={className} onClick={copy}>{label}</button>
      <span className="copy-feedback" role="status">{message}</span>
    </span>
  );
}
