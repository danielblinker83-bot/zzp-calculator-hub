import { berekenHeffing, type Jaar, loonVoorJaar } from "./jaar";

export interface LoondienstZzpInput {
  belastingjaar?: Jaar;
  brutoJaarsalaris: number; // loondienst, inclusief vakantiegeld
  declarabeleUrenPerJaar: number;
  kostenPerJaar?: number; // zakelijke kosten als zzp'er
  reserveringenPerJaar?: number; // pensioen + AOV + buffer die je zelf draagt
  urencriterium?: boolean;
}

export interface LoondienstZzpResultaat {
  nettoLoondienstPerJaar: number;
  nettoLoondienstPerMaand: number;
  // Kale vergelijking: winst nodig voor hetzelfde netto
  winstNodigKaal: number;
  omzetNodigKaal: number;
  uurtariefKaal: number;
  // Eerlijke vergelijking: inclusief eigen reserveringen (pensioen/AOV/buffer)
  winstNodigEerlijk: number;
  omzetNodigEerlijk: number;
  uurtariefEerlijk: number;
}

/**
 * Zoekt de zzp-winst waarbij het netto (winst min heffing in het gekozen jaar) een doelbedrag
 * bereikt. Netto stijgt monotoon met de winst, dus binair zoeken vindt precies
 * een oplossing.
 */
function winstVoorNetto(nettoDoel: number, urencriterium: boolean, belastingjaar?: Jaar): number {
  let laag = 0;
  let hoog = Math.max(nettoDoel * 3, 10_000);
  for (let i = 0; i < 60; i++) {
    const midden = (laag + hoog) / 2;
    const netto = midden - berekenHeffing(midden, { urencriterium }, belastingjaar).totaleHeffing;
    if (netto < nettoDoel) laag = midden;
    else hoog = midden;
  }
  return hoog;
}

export function berekenLoondienstZzp(input: LoondienstZzpInput): LoondienstZzpResultaat {
  const urencriterium = input.urencriterium ?? true;
  const kosten = Math.max(input.kostenPerJaar ?? 0, 0);
  const reserveringen = Math.max(input.reserveringenPerJaar ?? 0, 0);
  const uren = Math.max(input.declarabeleUrenPerJaar, 1);

  const loondienst = loonVoorJaar(input.brutoJaarsalaris, input.belastingjaar);
  const nettoDoel = loondienst.nettoPerJaar;

  // Kaal: alleen hetzelfde netto evenaren.
  const winstNodigKaal = winstVoorNetto(nettoDoel, urencriterium, input.belastingjaar);
  const omzetNodigKaal = winstNodigKaal + kosten;

  // Eerlijk: je moet ook pensioen, AOV en buffer zelf betalen die een werkgever
  // (deels) draagt, dus die tel je bij het te evenaren netto op.
  const winstNodigEerlijk = winstVoorNetto(nettoDoel + reserveringen, urencriterium, input.belastingjaar);
  const omzetNodigEerlijk = winstNodigEerlijk + kosten;

  return {
    nettoLoondienstPerJaar: nettoDoel,
    nettoLoondienstPerMaand: nettoDoel / 12,
    winstNodigKaal,
    omzetNodigKaal,
    uurtariefKaal: omzetNodigKaal / uren,
    winstNodigEerlijk,
    omzetNodigEerlijk,
    uurtariefEerlijk: omzetNodigEerlijk / uren,
  };
}
