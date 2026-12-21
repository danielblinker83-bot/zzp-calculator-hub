"use client";
import JaarKeuze from "@/components/JaarKeuze";
import { useRekenteller } from "@/components/useRekenteller";
import { useMemo, useState } from "react";
import { calculateBox3 } from "@/lib/calc/box3";
const euro = (value: number) => new Intl.NumberFormat("nl-NL", { style: "currency", currency: "EUR" }).format(value);
function Amount({ label, value, onChange, hint }: { label: string; value: number; onChange: (n: number) => void; hint?: string }) {
  return <label className="block text-sm font-medium text-ink">{label}<span className="mt-1 flex items-center rounded-xl border border-slate-300 bg-white px-3"><span className="mr-2">€</span><input className="w-full py-2 text-base outline-none" type="number" min="0" step="any" value={value} onChange={e => onChange(Math.max(0, Number(e.target.value)))} /></span>{hint && <span className="mt-1 block text-xs font-normal text-slate-500">{hint}</span>}</label>;
}
export default function Box3Calculator() {
  const [jaar, kies] = useState<2026 | 2027>(2026);
  const tel = useRekenteller("box3");
  const [savings, setSavings] = useState(100000), [investments, setInvestments] = useState(0), [debts, setDebts] = useState(0), [eligibleTaxDebt, setEligibleTaxDebt] = useState(0), [taxReserve, setTaxReserve] = useState(30000), [fiscalPartner, setFiscalPartner] = useState(false);
  const result = useMemo(() => calculateBox3({ jaar, savings, investments, debts, eligibleTaxDebt, taxReserve, fiscalPartner }), [jaar, savings, investments, debts, eligibleTaxDebt, taxReserve, fiscalPartner]);
  return <div className="space-y-5" onChange={event => {
    const field = event.target;
    if (field instanceof HTMLInputElement && (field.type === "checkbox" ||
        (field.value !== "" && field.valueAsNumber >= 0 && Number.isFinite(field.valueAsNumber)))) tel();
  }}>
    <JaarKeuze jaar={jaar} kies={j => { if (j !== jaar) { kies(j); tel(); } }} vermogen />
    <div className="grid gap-4 sm:grid-cols-2">
    <Amount label="Spaargeld op je privérekeningen" value={savings} onChange={setSavings} hint="Inclusief geld dat je voor inkomstenbelasting reserveert." />
    <Amount label="Beleggingen en overige box 3-bezittingen" value={investments} onChange={setInvestments} />
    <Amount label="Andere box 3-schulden" value={debts} onChange={setDebts} hint="Exclusief een eigenwoningschuld die in box 1 valt." />
    <Amount label="Belastingschuld die mogelijk aftrekbaar is" value={eligibleTaxDebt} onChange={setEligibleTaxDebt} hint="Alleen invullen als je tijdig een voorlopige aanslag aanvroeg (8 weken) of aangifte deed (13 weken) én de aanslag niet op tijd is opgelegd." />
    <Amount label="Waarvan belastingreserve" value={taxReserve} onChange={setTaxReserve} hint="Onderdeel van het ingevulde spaargeld, geen extra bezit." />
    <label className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 text-sm font-medium text-ink"><input type="checkbox" checked={fiscalPartner} onChange={e => setFiscalPartner(e.target.checked)} className="h-5 w-5" />Ik heb een fiscale partner</label>
  </div><div className="rounded-2xl bg-white p-5 shadow-sm"><h2 className="text-lg font-bold text-ink">Indicatie voor belastingjaar {jaar}</h2><p className="mt-3 text-3xl font-extrabold text-petrol-800">{euro(result.tax)}</p><p className="mt-2 text-sm text-slate-600">{result.taxableBase === 0 ? "Met deze invoer blijft de berekende grondslag op of onder de vrijstelling." : "Geschatte box 3-belasting op basis van de forfaitaire berekening."}</p><dl className="mt-4 grid gap-2 border-t border-slate-200 pt-4 text-sm sm:grid-cols-2"><div><dt className="text-slate-500">Rendementsgrondslag na schulden</dt><dd className="font-semibold">{euro(result.netAssets)}</dd></div><div><dt className="text-slate-500">Deel boven de vrijstelling</dt><dd className="font-semibold">{euro(result.taxableBase)}</dd></div><div><dt className="text-slate-500">Heffing zonder deze reserve</dt><dd className="font-semibold">{euro(result.taxWithoutReserve)}</dd></div><div><dt className="text-slate-500">Verschil door de reserve</dt><dd className="font-semibold">{euro(result.reserveTaxCost)}</dd></div></dl></div>
  <details className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-600"><summary className="cursor-pointer font-semibold text-ink">Hoe rekent deze tool?</summary><p className="mt-2">{jaar === 2026 ? "Voor 2026 rekenen we met 1,28% voor banktegoeden, 6% voor overige bezittingen en 2,70% voor aftrekbare schulden. De schuldendrempel is €3.800 per persoon." : "Voor 2027 rekenen we met 1,27% voor banktegoeden, 6,38% voor overige bezittingen en 2,85% voor aftrekbare schulden. De schuldendrempel is €3.900 per persoon."} We passen de vrijstelling van het gekozen jaar toe en rekenen 36% belasting over het belastbare rendement. Bij fiscale partners verdubbelen de persoonsgebonden bedragen. De belastingschuld wordt alleen van de banktegoeden afgetrokken als jij die zelf als mogelijk aftrekbaar invult. Bekijk de exacte voorwaarden bij <a href="https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/vermogen_en_aanmerkelijk_belang/vermogen/wat_zijn_uw_bezittingen_en_schulden/uw_schulden/belastingschulden" target="_blank" rel="noopener noreferrer" className="text-petrol-700 underline">Belastingschulden in box 3</a>.</p><p className="mt-2">Het verschil vergelijkt de berekening met de reserve met dezelfde berekening waarbij het reservebedrag van het spaargeld wordt afgetrokken.</p></details><p className="text-xs text-slate-500">Dit is een indicatie, geen aangifteberekening. De forfaits voor spaargeld en schulden zijn voorlopig en afronding kan afwijken van de uiteindelijke aanslag. De werkelijke-rendementmethode wordt hier niet berekend. We rekenen met ongeronde tussenstappen en ronden de getoonde bedragen af op centen.</p></div>;
}
