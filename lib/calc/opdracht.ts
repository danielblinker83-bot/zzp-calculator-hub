import { leesGetal } from "./prijzen";

// Afstand in honderdsten van een km, geld in centen. Eén afronding per factuurregel.
export function ritprijs(km: string, tarief: string, inclusief: boolean, btw: number) {
  const afstand = leesGetal(km);
  const prijs = leesGetal(tarief);
  if (!afstand || !prijs || afstand > 10000000 || prijs > 100000 || ![9, 21].includes(btw)) return null;
  const bedrag = Math.floor((afstand * prijs + 50) / 100);
  if (!bedrag) return null;
  const deler = inclusief ? 100 + btw : 100;
  const belasting = Math.floor((bedrag * btw + deler / 2) / deler);
  const excl = inclusief ? bedrag - belasting : bedrag;
  return { afstand: afstand/100, prijs: prijs/100, excl: excl/100, btw: belasting/100, totaal: (excl + belasting)/100 };
}

export function omzeteffect(oud: number, nieuw: number, urenNu: string, urenStraks: string) {
  const nu = leesGetal(urenNu), straks = leesGetal(urenStraks);
  if (!nu || nu > 74400 || straks === null || straks > 74400 ||
      ![oud, nieuw].every(c => Number.isSafeInteger(c) && c > 0 && c <= 99999999999)) return null;
  const vorig = Math.round(oud * nu / 100), volgend = Math.round(nieuw * straks / 100);
  return { vorig: vorig/100, volgend: volgend/100, verschil: (volgend - vorig)/100,
    heleUren: Math.ceil(vorig / nieuw) };
}
