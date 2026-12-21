import { berekenHeffing, type Jaar } from "./jaar";
import type { Heffing2026Resultaat } from "./belasting2026";

export interface NettoInput {
  belastingjaar?: Jaar;
  omzetPerMaandExcl: number;
  kostenPerMaand: number;
  urencriterium: boolean;
  startersaftrek?: boolean;
  verzekeringPensioenPerMaand?: number;
  bufferPct?: number; // percentage van de winst dat extra apart gaat
}

export interface NettoResultaat {
  winstVoorBelasting: number; // per maand
  heffingPerMaand: number; // inkomstenbelasting + Zvw, tarieven van het gekozen jaar
  bufferBedrag: number;
  verzekeringPensioen: number;
  nettoIndicatie: number;
  totaalApartZetten: number;
  effectieveDruk: number;
  jaar: Heffing2026Resultaat; // volledige jaarberekening voor de detailweergave
}

/**
 * Route van omzet naar netto voor een IB-ondernemer:
 * omzet - kosten = winst; over de jaarwinst berekenen we de inkomstenbelasting
 * en Zvw-bijdrage met de tarieven en kortingen van het gekozen jaar (zie jaar.ts).
 * De maandwinst wordt daarvoor met 12 vermenigvuldigd en de heffing weer
 * door 12 gedeeld; dat veronderstelt een gelijkmatige winst over het jaar.
 */
export function berekenNetto(input: NettoInput): NettoResultaat {
  const winstVoorBelasting = input.omzetPerMaandExcl - input.kostenPerMaand;
  const basis = Math.max(winstVoorBelasting, 0);

  const jaar = berekenHeffing(basis * 12, {
    urencriterium: input.urencriterium,
    startersaftrek: input.startersaftrek,
  }, input.belastingjaar);
  const heffingPerMaand = jaar.totaleHeffing / 12;

  const bufferBedrag = basis * (Math.max(input.bufferPct ?? 0, 0) / 100);
  const verzekeringPensioen = Math.max(input.verzekeringPensioenPerMaand ?? 0, 0);
  const nettoIndicatie = winstVoorBelasting - heffingPerMaand - bufferBedrag - verzekeringPensioen;

  return {
    winstVoorBelasting,
    heffingPerMaand,
    bufferBedrag,
    verzekeringPensioen,
    nettoIndicatie,
    totaalApartZetten: heffingPerMaand + bufferBedrag,
    effectieveDruk: jaar.effectieveDruk,
    jaar,
  };
}
