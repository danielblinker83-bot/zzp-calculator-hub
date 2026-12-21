/** Bewaar euro's als centen en lees twee indexcijfers op dezelfde schaal. */
export function leesGetal(tekst: string, decimalen = 2): number | null {
  const invoer = tekst.trim();
  const match = /^(\d{1,9})(?:[,.](\d+))?$/.exec(invoer);
  if (!match || (match[2]?.length ?? 0) > decimalen) return null;
  return Number(match[1] + (match[2] ?? "").padEnd(decimalen, "0"));
}

// Reken met gehele getallen zodat ook een halve cent exact wordt afgerond.
export function indexeer(centen: number, oud: number, nieuw: number) {
  if (![centen, oud, nieuw].every(n => Number.isSafeInteger(n) && n > 0)) return null;
  const teller = BigInt(centen) * BigInt(nieuw);
  const deler = BigInt(oud);
  const prijs = Number((teller + deler / BigInt(2)) / deler);
  if (prijs < 1 || prijs > 99999999999) return null;
  return {
    huidig: centen / 100,
    tarief: prijs / 100,
    verschil: (prijs - centen) / 100,
    wijziging: (nieuw - oud) * 100 / oud,
  };
}

/** Marge in honderdsten van een procent. Rond omhoog om de ondergrens te halen. */
export function minimumPrijs(kostenCent: number, marge: number) {
  if (!Number.isSafeInteger(kostenCent) || kostenCent <= 0 ||
      !Number.isInteger(marge) || marge < 0 || marge >= 10000) return null;
  const teller = BigInt(kostenCent) * BigInt(10000);
  const deler = BigInt(10000 - marge);
  const prijs = Number((teller + deler - BigInt(1)) / deler);
  return prijs <= 99999999999 ? prijs / 100 : null;
}
