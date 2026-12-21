"use client";

import { useEffect, useMemo } from "react";
import { maakTeller, type Rekentool } from "@/lib/rekenteller";

function verstuur(pad: string) {
  if (navigator.doNotTrack === "1" || ("globalPrivacyControl" in navigator && navigator.globalPrivacyControl === true)) return;
  void fetch(pad, {
    method: "POST", mode: "same-origin", credentials: "omit",
    referrerPolicy: "no-referrer", keepalive: true, cache: "no-store",
  }).catch(() => { /* Rekenen werkt ook als de telling is geblokkeerd. */ });
}

export function useRekenteller(tool: Rekentool, doel: "uitkomst" | "mailconcept" | "mailklik" = "uitkomst") {
  const tel = useMemo(() => maakTeller(tool, verstuur), [tool]);
  useEffect(() => { tel("open"); }, [tel]);
  return () => { tel("open"); tel(doel); };
}
