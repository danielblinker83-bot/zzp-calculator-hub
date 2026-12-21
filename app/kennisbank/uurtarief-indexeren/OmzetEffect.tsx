"use client";

import { useState } from "react";
import { formatEUR } from "@/lib/format";
import { omzeteffect } from "@/lib/calc/opdracht";
import { useRekenteller } from "@/components/useRekenteller";
import InputField from "@/components/InputField";

export default function OmzetEffect({ oud, nieuw }: { oud: number; nieuw: number }) {
  const [nu, vulNu] = useState("");
  const [straks, vulStraks] = useState("");
  const [toon, vergelijk] = useState(false);
  const tel = useRekenteller("omzeteffect");
  const r = omzeteffect(Math.round(oud * 100), Math.round(nieuw * 100), nu, straks);
  return (
    <form className="mt-4 rounded-xl bg-white p-4" onChange={() => vergelijk(false)}
      onSubmit={e => { e.preventDefault(); vergelijk(true); if (r) tel(); }}>
      <h3 className="font-bold text-ink">Wat als je straks minder uren factureert?</h3>
      <p className="my-2 text-sm">Vergelijk twee maanden tegen je oude en nieuwe tarief. Alle bedragen zijn exclusief btw.</p>
      <div className="grid gap-3 sm:grid-cols-2">
        <InputField id="uren-nu" label="Uren tegen je oude tarief" value={nu} onChange={vulNu} placeholder="Bijv. 60" />
        <InputField id="uren-straks" label="Uren tegen je nieuwe tarief" value={straks} onChange={vulStraks} placeholder="Bijv. 58" />
      </div>
      <button className="btn-secondary mt-3" type="submit">Vergelijk mijn omzet</button>
      <div className="mt-2 break-words" aria-live="polite">
        {toon && (r ? <>
          <p className="font-bold text-petrol-800">{r.verschil === 0 ? "Je omzet blijft gelijk" : formatEUR(Math.abs(r.verschil)) + (r.verschil > 0 ? " meer omzet" : " minder omzet")}</p>
          <p>Je gaat van {formatEUR(r.vorig)} naar {formatEUR(r.volgend)}. {r.heleUren > 744 ? "Je oude omzet is tegen het nieuwe tarief niet haalbaar binnen één maand." : "Reken je in hele uren, dan heb je er minimaal " + r.heleUren + " nodig om je oude omzet te halen."}</p>
        </> : <p className="text-red-800">Vul twee aantallen uren in, maximaal 744 per maand en twee decimalen. De eerste maand moet boven nul liggen.</p>)}
      </div>
    </form>
  );
}
