"use client";

import { useState } from "react";
import InputField from "@/components/InputField";
import CopyButton from "@/components/CopyButton";
import { useRekenteller } from "@/components/useRekenteller";
import { ritprijs } from "@/lib/calc/opdracht";
import { formatEUR } from "@/lib/format";

export default function Ritprijs() {
  const [km, afstand] = useState("");
  const [tarief, prijs] = useState("");
  const [incl, inclusief] = useState(false);
  const [btw, percentage] = useState(21);
  const [toon, berekend] = useState(false);
  const tel = useRekenteller("ritprijs");
  const r = ritprijs(km, tarief, incl, btw);
  const regel = r ? "Reiskosten " + r.afstand.toLocaleString("nl-NL") + " km × " + formatEUR(r.prijs)
    + (incl ? " incl." : " excl.") + " btw. Bedrag excl. btw " + formatEUR(r.excl)
    + ", " + btw + "% btw " + formatEUR(r.btw) + ", totaal " + formatEUR(r.totaal) + "." : "";
  return (
    <section id="ritprijs" className="scroll-mt-20 rounded-2xl border border-petrol-100 bg-petrol-50 p-4 sm:p-6">
      <h2 className="text-xl font-bold text-ink">Bereken je reiskosten met btw</h2>
      <p className="my-3 text-sm">Neem alle afgesproken kilometers mee, ook de terugweg als je die factureert. Gebruik deze hulp alleen voor één Nederlandse dienst met 9% of 21% btw.</p>
      <form onChange={() => berekend(false)} onSubmit={e => { e.preventDefault(); berekend(true); if (r) tel(); }}>
        <div className="grid gap-3 sm:grid-cols-2">
          <InputField label="Totaal aantal kilometers" id="rit-km" value={km} onChange={afstand} placeholder="Bijv. 80" suffix="km" />
          <InputField label="Afgesproken prijs per km" id="rit-prijs" value={tarief} onChange={prijs} placeholder="Bijv. 0,45" suffix="€" />
          <label className="text-sm font-medium">Prijsafspraak
            <select className="mt-1 block w-full rounded-xl border border-slate-300 bg-white p-3 text-base" value={incl ? "incl" : "excl"} onChange={e => inclusief(e.target.value === "incl")}>
              <option value="excl">Exclusief btw</option><option value="incl">Inclusief btw</option>
            </select>
          </label>
          <label className="text-sm font-medium">Btw op je dienst
            <select className="mt-1 block w-full rounded-xl border border-slate-300 bg-white p-3 text-base" value={btw} onChange={e => percentage(Number(e.target.value))}>
              <option value={21}>21%</option><option value={9}>9%</option>
            </select>
          </label>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="submit" className="btn-primary">Bereken mijn rit</button>
          <button type="button" className="btn-secondary" onClick={() => { afstand(""); prijs(""); inclusief(false); percentage(21); berekend(false); }}>Wissen</button>
        </div>
      </form>
      <div aria-live="polite">
        {toon && (r ? <div className="mt-4 rounded-xl bg-white p-4">
          <p className="font-medium">Je klant betaalt voor de rit</p>
          <p className="break-words text-3xl font-bold text-petrol-800">{formatEUR(r.totaal)}</p>
          <p className="my-3">{regel}</p>
          <CopyButton key={regel} text={regel} label="Kopieer factuurregel" />
          <p className="mt-2 text-sm">Voeg de datum en bestemming toe. De btw is per regel afgerond.</p>
        </div> : <p className="mt-3 text-red-800" role="alert">Vul een positieve afstand en prijs in met maximaal twee decimalen. Reken tot 100.000 km en €1.000 per km, met een ritprijs van minstens één cent.</p>)}
      </div>
    </section>
  );
}
