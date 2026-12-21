"use client";

import { useState } from "react";

export default function CopyButton({ text, label = "Kopieer resultaat" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  const [handmatig, toonTekst] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      toonTekst(false);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toonTekst(true);
    }
  }
  return (
    <>
    <button type="button" onClick={copy} className="btn-secondary">
      {copied ? "Gekopieerd ✓" : label}
    </button>
    {handmatig && <label className="mt-2 block text-sm">Kopiëren is geblokkeerd. Selecteer de tekst en kopieer zelf.
      <textarea className="mt-1 block w-full rounded-lg border p-2" rows={3} readOnly value={text} onFocus={e => e.currentTarget.select()} />
    </label>}
    </>
  );
}
