import { berekenHeffing, type Jaar } from "./jaar";
import type { Heffing2026Resultaat } from "./belasting2026";

export interface BelastingInput {
  belastingjaar?: Jaar;
  winstPerMaand: number;
  urencriterium: boolean;
  startersaftrek?: boolean;
  margePct?: number; // optionele veiligheidsmarge bovenop de berekende heffing
  btwDitKwartaal?: number;
}

export interface BelastingResultaat {
  perMaand: number;
  perKwartaal: number;
  perJaar: number;
  effectieveDruk: number;
  btwDitKwartaal: number;
  totaalDitKwartaal: number;
  jaar: Heffing2026Resultaat;
}

/**
 * Berekent hoeveel je opzij zet voor de inkomstenbelasting en Zvw-bijdrage,
 * op basis van de werkelijke heffing in het gekozen jaar over je verwachte jaarwinst
 * (maandwinst x 12). Een optionele veiligheidsmarge dekt schommelingen in
 * je winst af. Btw staat hier los van: dat is geld dat je al voor de
 * Belastingdienst vasthoudt, geen reserve.
 */
export function berekenBelastingReserve(input: BelastingInput): BelastingResultaat {
  const winstJaar = Math.max(input.winstPerMaand, 0) * 12;
  const jaar = berekenHeffing(winstJaar, {
    urencriterium: input.urencriterium,
    startersaftrek: input.startersaftrek,
  }, input.belastingjaar);
  const marge = 1 + Math.max(input.margePct ?? 0, 0) / 100;

  const perJaar = jaar.totaleHeffing * marge;
  const perMaand = perJaar / 12;
  const btw = Math.max(input.btwDitKwartaal ?? 0, 0);

  return {
    perMaand,
    perKwartaal: perMaand * 3,
    perJaar,
    effectieveDruk: jaar.effectieveDruk,
    btwDitKwartaal: btw,
    totaalDitKwartaal: perMaand * 3 + btw,
    jaar,
  };
}
