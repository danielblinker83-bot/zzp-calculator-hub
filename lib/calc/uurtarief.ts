import { berekenHeffing, type Jaar } from "./jaar";

export interface UurtariefInput {
  belastingjaar?: Jaar;
  gewenstNettoPerMaand: number;
  kostenPerMaand: number;
  declarabeleUrenPerMaand: number;
  urencriterium: boolean;
  startersaftrek?: boolean;
  vrijeWekenPerJaar?: number; // optioneel
  bufferPct?: number; // optioneel
}

export interface UurtariefResultaat {
  uurtariefExcl: number;
  uurtariefIncl21: number;
  omzetDoelPerMaand: number;
  omzetDoelPerJaar: number;
  effectieveUrenPerMaand: number;
  geschatteHeffingPerJaar: number;
  effectieveDruk: number;
}

/**
 * Redenering:
 * Netto per jaar = winst - heffing in het gekozen jaar (IB + Zvw, met zelfstandigenaftrek,
 * mkb-winstvrijstelling en heffingskortingen). De heffing hangt niet-lineair
 * van de winst af, dus we zoeken de benodigde winst met binair zoeken:
 * netto(winst) stijgt monotoon met de winst, waardoor er precies een oplossing is.
 * Omzetdoel = benodigde winst + kosten, plus een optionele buffer.
 * Vrije weken verlagen het aantal effectieve declarabele uren per maand.
 * De buffer is bewust omzet bovenop het doel; de heffing daarover rekenen we
 * niet mee, omdat de buffer juist bedoeld is als marge voor tegenvallers.
 */
export function berekenUurtarief(input: UurtariefInput): UurtariefResultaat | { fout: string } {
  const buffer = Math.max(input.bufferPct ?? 0, 0) / 100;
  const vrijeWeken = Math.min(Math.max(input.vrijeWekenPerJaar ?? 0, 0), 51);

  const werkbareFractie = (52 - vrijeWeken) / 52;
  const effectieveUrenPerMaand = input.declarabeleUrenPerMaand * werkbareFractie;
  if (effectieveUrenPerMaand <= 0) {
    return { fout: "Het aantal declarabele uren komt op nul uit. Controleer je uren en vrije weken." };
  }

  const nettoDoelJaar = input.gewenstNettoPerMaand * 12;
  const opties = { urencriterium: input.urencriterium, startersaftrek: input.startersaftrek };

  // Binair zoeken naar de winst waarbij netto het doel bereikt.
  // Bovengrens ruim: bij 49,5% marginaal tarief is 3x het doel altijd genoeg.
  let laag = 0;
  let hoog = Math.max(nettoDoelJaar * 3, 10_000);
  for (let i = 0; i < 60; i++) {
    const midden = (laag + hoog) / 2;
    const netto = midden - berekenHeffing(midden, opties, input.belastingjaar).totaleHeffing;
    if (netto < nettoDoelJaar) laag = midden;
    else hoog = midden;
  }
  const winstNodigJaar = hoog;
  const heffing = berekenHeffing(winstNodigJaar, opties, input.belastingjaar);

  const kostenJaar = input.kostenPerMaand * 12;
  const omzetDoelPerJaar = (winstNodigJaar + kostenJaar) * (1 + buffer);
  const omzetDoelPerMaand = omzetDoelPerJaar / 12;

  const uurtariefExcl = omzetDoelPerMaand / effectieveUrenPerMaand;
  return {
    uurtariefExcl,
    uurtariefIncl21: uurtariefExcl * 1.21,
    omzetDoelPerMaand,
    omzetDoelPerJaar,
    effectieveUrenPerMaand,
    geschatteHeffingPerJaar: heffing.totaleHeffing,
    effectieveDruk: heffing.effectieveDruk,
  };
}
