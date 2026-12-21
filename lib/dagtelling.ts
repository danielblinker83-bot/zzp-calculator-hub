export function dagSleutel(tijd: Date) {
  const dag = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Amsterdam" }).format(tijd);
  return "berekenzzp:dag:" + dag;
}

// Server-only. Nooit dynamische URL's of gegevens uit de request doorsturen.
// Enkel aanzetten na controle van opslaglocatie, verwerkersafspraak en kosten.
export async function registreer(tool: string, actie: string) {
  if (process.env.BZZP_DAGTOTALEN !== "aan") return "uit";
  const url = process.env.UPSTASH_REDIS_REST_URL ?? "";
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!/^https:\/\/[a-z0-9-]+\.upstash\.io$/i.test(url) || !token) return "fout";
  const key = dagSleutel(new Date());
  try {
    const res = await fetch(url + "/multi-exec", {
      method: "POST", cache: "no-store", redirect: "error", signal: AbortSignal.timeout(1500),
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
      body: JSON.stringify([["HINCRBY", key, tool + ":" + actie, 1], ["EXPIRE", key, 89*86400]]),
    });
    if (!res.ok) return "fout";
    const data = await res.json();
    return Array.isArray(data) && data.length === 2 && Number.isSafeInteger(data[0]?.result)
      && data[0].result > 0 && data[1]?.result === 1 ? "opgeslagen" : "fout";
  } catch {
    return "fout";
  }
}
