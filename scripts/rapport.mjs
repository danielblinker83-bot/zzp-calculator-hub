// Lees alleen dagtotalen met een aparte alleen-lezen sleutel, nooit via de publieke site.
const url = process.env.UPSTASH_REDIS_REST_URL ?? "";
const token = process.env.UPSTASH_REDIS_REST_READ_ONLY_TOKEN;
const n = Number(process.argv[2] ?? "7");
if (!Number.isInteger(n) || n < 1 || n > 88) throw Error("Kies 1 t/m 88 volledige dagen.");
if (!/^https:\/\/[a-z0-9-]+\.upstash\.io$/i.test(url) || !token) throw Error("Alleen-lezen toegang ontbreekt.");
const vandaag = new Intl.DateTimeFormat("sv-SE", { timeZone:"Europe/Amsterdam" }).format(new Date());
const dagen = Array.from({ length:n }, (_, i) => new Date(Date.parse(vandaag) - (n-i)*86400000).toISOString().slice(0,10));
const resp = await fetch(url + "/pipeline", {
  method:"POST", redirect:"error", signal:AbortSignal.timeout(10000),
  headers: { Authorization:"Bearer " + token, "Content-Type":"application/json" },
  body: JSON.stringify(dagen.map(d => ["HGETALL", "berekenzzp:dag:" + d])),
});
if (!resp.ok) throw Error("Rapport niet beschikbaar.");
const totaal = await resp.json();
if (!Array.isArray(totaal) || totaal.length !== n) throw Error("Onvolledig rapport.");
console.log("datum,functie,actie,aantal");
for (const [i, rij] of totaal.entries()) {
  const a = rij?.result;
  if (!Array.isArray(a) || a.length % 2 !== 0) throw Error("Fout op " + dagen[i]);
  if (!a.length) console.log(dagen[i] + ",,geen gegevens,");
  for (let j = 0; j < a.length; j += 2) {
    if (!/^[a-z0-9]+:[a-z]+$/.test(a[j]) || !/^\d+$/.test(a[j+1])) throw Error("Onverwachte waarde.");
    console.log([dagen[i], ...a[j].split(":"), a[j+1]].join(","));
  }
}
