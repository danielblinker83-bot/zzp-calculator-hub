"use client";
import { useRekenteller } from "@/components/useRekenteller";

import { useState } from "react";
import InputField from "@/components/InputField";
import ResultCard from "@/components/ResultCard";
import CopyButton from "@/components/CopyButton";
import { parseNumber, formatEUR, formatPct } from "@/lib/format";
import { leesGetal, minimumPrijs } from "@/lib/calc/prijzen";
import { berekenMarge, MargeResultaat } from "@/lib/calc/marge";

export default function MargeCalculator() {
  const tel = useRekenteller("marge");
  const [omgekeerd, kies] = useState(false);
  const [doel, setDoel] = useState("");
  const [prijs, setPrijs] = useState<number | null>(null);
  const [inkoop, setInkoop] = useState("");
  const [verkoop, setVerkoop] = useState("");
  const [extra, setExtra] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [resultaat, setResultaat] = useState<MargeResultaat | null>(null);

  function bereken() {
    const e: Record<string, string> = {};
    const inkoopN = parseNumber(inkoop);
    const verkoopN = parseNumber(verkoop);
    const extraN = extra.trim() === "" ? 0 : parseNumber(extra);

    if (inkoopN === null || inkoopN < 0) e.inkoop = "Vul je inkoopprijs in.";
    if (!omgekeerd && (verkoopN === null || verkoopN < 0)) e.verkoop = "Vul je verkoopprijs in.";
    if (extraN === null || extraN < 0) e.extra = "Vul een geldig bedrag in.";

    let verkoopprijs = verkoopN;
    if (omgekeerd) {
      const centen = leesGetal(inkoop);
      const extraCenten = extra.trim() ? leesGetal(extra) : 0;
      const marge = leesGetal(doel);
      if (centen === null) e.inkoop = "Vul een bedrag in, bijvoorbeeld 60,00.";
      if (extraCenten === null) e.extra = "Vul een bedrag in, bijvoorbeeld 5,00.";
      if (marge === null || marge >= 10000) e.doel = "Kies 0 tot en met 99,99%.";
      if (centen !== null && extraCenten !== null && marge !== null && marge < 10000) {
        verkoopprijs = minimumPrijs(centen + extraCenten, marge);
        if (!verkoopprijs) e.inkoop = centen + extraCenten === 0
          ? "Vul kosten boven nul in om een minimumprijs te berekenen."
          : "Deze verkoopprijs is te hoog. Controleer je bedragen en marge.";
      }
    }
    setErrors(e);
    if (Object.keys(e).length > 0) { setResultaat(null); return; }

    setPrijs(omgekeerd ? verkoopprijs : null);
    setResultaat(berekenMarge({ inkoop: inkoopN!, verkoop: verkoopprijs!, extraKosten: extraN! }));
    tel();
  }

  function reset() {
    setDoel(""); setPrijs(null); setInkoop(""); setVerkoop(""); setExtra(""); setErrors({}); setResultaat(null);
  }

  const copyText = resultaat
    ? (prijs !== null ? `Minimale verkoopprijs: ${formatEUR(prijs)}\n` : "") + `Over na ingevulde kosten per verkoop: ${formatEUR(resultaat.winst)}\nVóór overige bedrijfskosten.\nMarge: ${resultaat.margePct !== null ? formatPct(resultaat.margePct) : "-"}\nOpslag: ${resultaat.opslagPct !== null ? formatPct(resultaat.opslagPct) : "-"}`
    : "";

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        bereken();
      }}
      onChange={() => setResultaat(null)}
    >
      <fieldset className="mb-4">
        <legend className="mb-2 font-semibold">Wat wil je berekenen?</legend>
        <div className="flex flex-wrap gap-2">
          {["Mijn winstmarge", "Mijn minimale verkoopprijs"].map((label, i) => (
            <button type="button" key={label} aria-pressed={omgekeerd === (i === 1)}
              className={omgekeerd === (i === 1) ? "btn-primary" : "btn-secondary"}
              onClick={() => { kies(i === 1); setResultaat(null); setErrors({}); }}>
              {label}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-4 sm:grid-cols-3">
        <InputField id="inkoop" label="Inkoopprijs" value={inkoop} onChange={setInkoop} placeholder="Bijv. 60" suffix="€" error={errors.inkoop} />
        {omgekeerd ?
          <InputField id="doel" label="Gewenste marge" value={doel} onChange={setDoel} placeholder="Bijv. 40" suffix="%" error={errors.doel} /> :
          <InputField id="verkoop" label="Verkoopprijs" value={verkoop} onChange={setVerkoop} placeholder="Bijv. 100" suffix="€" error={errors.verkoop} />}
        <InputField id="extra" label="Extra kosten" value={extra} onChange={setExtra} placeholder="Bijv. 5" suffix="€" optional error={errors.extra} />
      </div>

      {omgekeerd && <p className="mt-3 text-sm text-slate-600">Vul bedragen per verkoop in met maximaal twee decimalen, zonder punten voor duizendtallen. Tel vaste kosten per stuk mee als je die wilt terugverdienen.</p>}
      <div className="mt-6 flex flex-wrap gap-3">
        <button type="submit" className="btn-primary">{omgekeerd ? "Bereken verkoopprijs" : "Bereken marge"}</button>
        <button type="button" onClick={reset} className="btn-secondary">Opnieuw beginnen</button>
        {resultaat && <CopyButton text={copyText} />}
      </div>

      {resultaat && (
        <div role="status" className="mt-6">
          {prijs !== null && <div className="mb-3 rounded-2xl bg-petrol-700 p-4 text-white">
            <p className="text-sm">Minimale verkoopprijs exclusief btw</p>
            <p className="text-3xl font-bold">{formatEUR(prijs)}</p>
            <p className="mt-1 text-sm">Zo haal je ten minste {doel}% marge over de verkoopprijs. We ronden zo nodig naar boven af op hele centen.</p>
          </div>}
          <div className="grid gap-3 sm:grid-cols-3">
            <ResultCard label="Over na ingevulde kosten" value={formatEUR(resultaat.winst)} sub="Per verkoop, vóór overige bedrijfskosten" highlight={!omgekeerd} />
            <ResultCard label="Marge" value={resultaat.margePct !== null ? formatPct(resultaat.margePct) : "n.v.t."} sub="Winst als percentage van de verkoopprijs" />
            <ResultCard label="Opslag (markup)" value={resultaat.opslagPct !== null ? formatPct(resultaat.opslagPct) : "n.v.t."} sub="Winst als percentage van je kosten" />
          </div>
          {resultaat.winst < 0 && (
            <p className="mt-3 rounded-xl bg-red-50 p-4 text-sm text-red-700">
              Je maakt verlies op deze verkoop: je kosten ({formatEUR(resultaat.totaleKosten)}) zijn hoger dan je verkoopprijs.
            </p>
          )}
        </div>
      )}
    </form>
  );
}
