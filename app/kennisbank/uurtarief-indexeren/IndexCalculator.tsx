"use client";

import { useState } from "react";
import OmzetEffect from "./OmzetEffect";
import InputField from "@/components/InputField";
import PrijsverhogingGenerator from "@/app/prijsverhoging-mail-maken/PrijsverhogingGenerator";
import { formatEUR } from "@/lib/format";
import { indexeer, leesGetal } from "@/lib/calc/prijzen";
import { useRekenteller } from "@/components/useRekenteller";

const leeg = { tarief: "", oud: "", nieuw: "" };
const velden = [
  ["tarief", "Uurtarief excl. btw", "80,00"],
  ["oud", "Oud indexcijfer", "105"],
  ["nieuw", "Nieuw indexcijfer", "108,15"],
] as const;

export default function IndexCalculator() {
  const [invoer, vul] = useState(leeg);
  const [fouten, meld] = useState<Record<string, string>>({});
  const [uitkomst, toon] = useState<ReturnType<typeof indexeer>>(null);
  const [mail, openMail] = useState(false);
  const tel = useRekenteller("indexatie");

  function wijzig(waarden: typeof leeg) {
    vul(waarden);
    toon(null);
    meld({});
    openMail(false);
  }

  function bereken() {
    const tarief = leesGetal(invoer.tarief);
    const oud = leesGetal(invoer.oud, 5);
    const nieuw = leesGetal(invoer.nieuw, 5);
    const fouten: Record<string, string> = {};
    if (!tarief) fouten.tarief = "Vul een positief bedrag in, bijvoorbeeld 80,50.";
    if (!oud) fouten.oud = "Vul een index boven nul in, bijvoorbeeld 105.";
    if (!nieuw) fouten.nieuw = "Vul een index boven nul in, bijvoorbeeld 108,15.";
    const resultaat = tarief && oud && nieuw ? indexeer(tarief, oud, nieuw) : null;
    if (tarief && oud && nieuw && !resultaat) fouten.tarief = "Controleer je cijfers. De uitkomst valt buiten €0,01 tot €999.999.999,99.";
    meld(fouten);
    toon(resultaat);
    if (resultaat) tel();
  }

  return (
    <div className="mt-4 rounded-2xl border border-petrol-100 bg-petrol-50 p-4 sm:p-5">
      <form onSubmit={event => { event.preventDefault(); bereken(); }}>
        <div className="grid gap-3 sm:grid-cols-3">
          {velden.map(([id, label, voorbeeld]) => (
            <InputField key={id} id={"index-" + id} label={label} value={invoer[id]}
              onChange={waarde => wijzig({ ...invoer, [id]: waarde })}
              placeholder={"Bijv. " + voorbeeld} error={fouten[id]} />
          ))}
        </div>
        <p className="mt-2 text-sm text-slate-600">Vul indexcijfers in zoals 105 en 108,15. Laat punten voor duizendtallen weg.</p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button type="submit" className="btn-primary">Bereken nieuw uurtarief</button>
          <button type="button" className="btn-secondary" onClick={() => wijzig(leeg)}>Wissen</button>
        </div>
      </form>
      <div aria-live="polite">
        {uitkomst && (
          <div className="mt-4 rounded-xl bg-white p-4">
            <p className="text-sm font-semibold">Nieuw uurtarief exclusief btw</p>
            <p className="break-words text-3xl font-extrabold text-petrol-800">{formatEUR(uitkomst.tarief)}</p>
            <p className="mt-1">De index {uitkomst.wijziging === 0 ? "blijft gelijk" :
              (uitkomst.wijziging > 0 ? "stijgt" : "daalt") + " met " + Math.abs(uitkomst.wijziging).toLocaleString("nl-NL", { maximumFractionDigits: 5 }) + "%"}.
              {" "}{uitkomst.verschil === 0 ? "Je tarief blijft op de cent gelijk." :
              "Dat is " + formatEUR(Math.abs(uitkomst.verschil)) + (uitkomst.verschil > 0 ? " meer" : " minder") + " per uur."}</p>
            <p className="mt-2 text-sm text-slate-600">Afgerond op centen. Controleer of je afspraak een minimum, maximum of andere afronding bevat.</p>
          </div>
        )}
      </div>
      {uitkomst && <OmzetEffect key={uitkomst.huidig + "-" + uitkomst.tarief} oud={uitkomst.huidig} nieuw={uitkomst.tarief} />}
      {uitkomst && uitkomst.verschil > 0 && (
        <div className="mt-4">
          <button type="button" className="btn-secondary" aria-expanded={mail} onClick={() => openMail(!mail)}>
            {mail ? "Sluit voorbeeldmail" : "Maak een mail met deze tarieven"}
          </button>
          {mail && <div className="mt-4">
            <p className="mb-3 text-sm">Vul de ingangsdatum uit je afspraak in. Je maakt hier een concept dat je zelf kunt controleren en versturen.</p>
            <PrijsverhogingGenerator indexatie={uitkomst} />
          </div>}
        </div>
      )}
    </div>
  );
}
