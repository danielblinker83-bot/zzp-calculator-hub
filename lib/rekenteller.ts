export const rekentools = [
  "belasting", "box3", "btw", "indexatie", "kilometers",
  "loondienst", "marge", "netto", "offerte", "uurtarief",
] as const;
export type Rekentool = typeof rekentools[number];
export type Actie = "open" | "uitkomst";

// Eén paar tellers per gemonteerde tool, zonder kenmerken van de bezoeker.
export function maakTeller(tool: Rekentool, stuur: (pad: string) => void) {
  const gezien = new Set<Actie>();
  return (actie: Actie) => {
    if (gezien.has(actie)) return;
    gezien.add(actie);
    stuur("/api/rekenteller/" + tool + "/" + actie);
  };
}
