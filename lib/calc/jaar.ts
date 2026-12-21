import {
  berekenHeffing2026, berekenNettoLoondienst, type Heffing2026Opties,
  type Heffing2026Resultaat, type Loondienst2026Resultaat,
} from "./belasting2026";

export type Jaar = 2026 | 2027;

// Bron per rij en aannames in docs/rekenregels.md. Getallen zijn voor ondernemers
// onder de AOW-leeftijd met winst als enige inkomensbron, zonder verliesverrekening.
export const cijfers2027 = {
  grens1: 39337, grens2: 80819, tarief1: 0.3584, tarief2: 0.3802, tarief3: 0.495,
  zelfstandig: 900, starter: 10, mkb: 0.127,
  zvw: 0.0502, zvwMax: 82543,
} as const;

export function kortingen2027(inkomen: number, arbeid: number) {
  const algemeen = inkomen > 80819 ? 0 :
    Math.max(0, 3164 - 0.0634 * Math.max(0, inkomen - 30910));
  const arbeidskorting = arbeid <= 12438 ? 0.08273 * Math.max(0, arbeid)
    : arbeid <= 26865 ? 1029 + 0.30297 * (arbeid - 12438)
    : arbeid <= 47784 ? 5400 + 0.01869 * (arbeid - 26865)
    : arbeid <= 136740 ? Math.max(0, 5791 - 0.0651 * (arbeid - 47784)) : 0;
  return { algemeneHeffingskorting: algemeen, arbeidskorting };
}

export function schijven2027(inkomen: number) {
  const c = cijfers2027;
  return Math.max(0, Math.min(inkomen, c.grens1)) * c.tarief1
    + Math.max(0, Math.min(inkomen, c.grens2) - c.grens1) * c.tarief2
    + Math.max(0, inkomen - c.grens2) * c.tarief3;
}

export function berekenHeffing(winstPerJaar: number, opties: Heffing2026Opties, jaar: Jaar = 2026): Heffing2026Resultaat {
  if (jaar === 2026) return berekenHeffing2026(winstPerJaar, opties);
  const c = cijfers2027;
  const winst = Math.max(0, winstPerJaar);
  const startersaftrek = opties.urencriterium && opties.startersaftrek ? c.starter : 0;
  const zelfstandigenaftrek = !opties.urencriterium ? 0 : startersaftrek ? c.zelfstandig : Math.min(winst, c.zelfstandig);
  const naAftrek = winst - zelfstandigenaftrek - startersaftrek;
  const mkbVrijstelling = naAftrek * c.mkb;
  const belastbareWinst = naAftrek - mkbVrijstelling;
  // Het deel van de aftrek dat anders in de hoogste schijf zou vallen.
  const beperkt = Math.max(0, winst - Math.max(c.grens2, belastbareWinst));
  const ibVoorKortingen = schijven2027(belastbareWinst) + beperkt * (c.tarief3 - c.tarief2);
  const kortingen = kortingen2027(belastbareWinst, winst);
  const inkomstenbelasting = Math.max(0, ibVoorKortingen - kortingen.algemeneHeffingskorting - kortingen.arbeidskorting);
  const zvwBijdrage = Math.min(c.zvwMax, Math.max(0, belastbareWinst)) * c.zvw;
  const totaleHeffing = inkomstenbelasting + zvwBijdrage;
  return {
    winstPerJaar: winst, zelfstandigenaftrek, startersaftrek, mkbVrijstelling, belastbareWinst,
    ibVoorKortingen, ...kortingen, inkomstenbelasting, zvwBijdrage, totaleHeffing,
    nettoPerJaar: winst - totaleHeffing, effectieveDruk: winst ? totaleHeffing / winst : 0,
  };
}

export function loonVoorJaar(brutoPerJaar: number, jaar: Jaar = 2026): Loondienst2026Resultaat {
  if (jaar === 2026) return berekenNettoLoondienst(brutoPerJaar);
  const bruto = Math.max(0, brutoPerJaar);
  const kortingen = kortingen2027(bruto, bruto);
  const inkomstenbelasting = Math.max(0, schijven2027(bruto) - kortingen.algemeneHeffingskorting - kortingen.arbeidskorting);
  return { brutoPerJaar: bruto, inkomstenbelasting, ...kortingen, nettoPerJaar: bruto - inkomstenbelasting,
    effectieveDruk: bruto ? inkomstenbelasting / bruto : 0 };
}
