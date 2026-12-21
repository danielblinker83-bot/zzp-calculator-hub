"use client";

import { Suspense, useEffect, useState } from "react";
import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";

export default function Bezoek({ paden }: { paden: string[] }) {
  const [actief, zetActief] = useState(false);
  useEffect(() => {
    if (location.hostname === "www.berekenzzp.nl" && navigator.doNotTrack !== "1" &&
        !("globalPrivacyControl" in navigator && navigator.globalPrivacyControl === true)) zetActief(true);
  }, []);
  if (!actief) return null;
  function schoon(event: BeforeSendEvent) {
    if (event.type !== "pageview") return null;
    const url = new URL(event.url, location.origin);
    if (url.origin !== location.origin || !paden.includes(url.pathname)) return null;
    return { ...event, url: url.origin + url.pathname };
  }
  return <Suspense fallback={null}><Analytics beforeSend={schoon} /></Suspense>;
}
