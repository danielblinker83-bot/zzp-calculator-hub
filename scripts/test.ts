import { indexeer, leesGetal, minimumPrijs } from "../lib/calc/prijzen";
import { maakTeller } from "../lib/rekenteller";
import { berekenBtw } from "../lib/calc/btw";
import { calculateBox3 } from "../lib/calc/box3";
import { berekenHeffing2026, berekenNettoLoondienst } from "../lib/calc/belasting2026";
import { berekenLoondienstZzp } from "../lib/calc/loondienstZzp";
import { berekenUurtarief } from "../lib/calc/uurtarief";
import { berekenNetto } from "../lib/calc/netto";
import { berekenBelastingReserve } from "../lib/calc/belasting";
import { berekenKilometervergoeding } from "../lib/calc/kilometer";
import { berekenMarge } from "../lib/calc/marge";
import { berekenOfferte } from "../lib/calc/offerte";
import { parseNumber, formatEUR } from "../lib/format";
import { maakBetalingsherinnering } from "../lib/gen/herinnering";
import { maakPrijsverhogingMail } from "../lib/gen/prijsverhoging";
import { maakFactuurteksten } from "../lib/gen/factuurtekst";

let fails = 0;
function check(name: string, cond: boolean, info?: unknown) {
  if (!cond) { fails++; console.log("FAIL:", name, info ?? ""); }
  else console.log("ok:", name);
}
const approx = (a: number, b: number) => Math.abs(a - b) < 0.005;

// parseNumber
check("parse 1.250,50", parseNumber("1.250,50") === 1250.5);
check("parse 1250.50", parseNumber("1250.50") === 1250.5);
check("parse 0,23", parseNumber("0,23") === 0.23);
check("parse leeg", parseNumber("") === null);
check("parse abc", parseNumber("abc") === null);

// btw
const b1 = berekenBtw(100, 21, "excl-naar-incl");
check("btw excl->incl", approx(b1.inclusief, 121) && approx(b1.btwBedrag, 21));
const b2 = berekenBtw(121, 21, "incl-naar-excl");
check("btw incl->excl", approx(b2.exclusief, 100) && approx(b2.btwBedrag, 21));
const b3 = berekenBtw(100, 0, "excl-naar-incl");
check("btw 0%", approx(b3.inclusief, 100) && approx(b3.btwBedrag, 0));

// heffing 2026: handmatig nagerekend met de tabellen van de Belastingdienst
// (zie commentaar in lib/calc/belasting2026.ts)
const approxEuro = (a: number, b: number) => Math.abs(a - b) < 0.5;
const h1 = berekenHeffing2026(60000, { urencriterium: true });
check("heffing2026 winst 60k", approxEuro(h1.belastbareWinst, 51332.4) && approxEuro(h1.ibVoorKortingen, 18576.67) && approxEuro(h1.algemeneHeffingskorting, 1733.26) && approxEuro(h1.arbeidskorting, 5311.3) && approxEuro(h1.zvwBijdrage, 2489.62) && approxEuro(h1.totaleHeffing, 14021.73), h1);
const h2 = berekenHeffing2026(30000, { urencriterium: true });
check("heffing2026 winst 30k", approxEuro(h2.belastbareWinst, 25142.4) && approxEuro(h2.algemeneHeffingskorting, 3115) && approxEuro(h2.arbeidskorting, 5082.18) && approxEuro(h2.totaleHeffing, 2010.63), h2);
const h3 = berekenHeffing2026(0, { urencriterium: true });
check("heffing2026 winst 0", h3.totaleHeffing === 0 && h3.nettoPerJaar === 0);
// zonder urencriterium geen zelfstandigenaftrek -> hogere heffing
const h4 = berekenHeffing2026(60000, { urencriterium: false });
check("heffing2026 zonder urencriterium", h4.zelfstandigenaftrek === 0 && h4.totaleHeffing > h1.totaleHeffing);

// uurtarief: netto 3500 p/m, kosten 500, 100 uur, urencriterium.
// Consistentie: de gevonden winst moet via de heffing precies netto 42.000 p/j opleveren.
const u1 = berekenUurtarief({ gewenstNettoPerMaand: 3500, kostenPerMaand: 500, declarabeleUrenPerMaand: 100, urencriterium: true });
const u1winst = !("fout" in u1) ? u1.omzetDoelPerJaar - 500 * 12 : 0;
const u1netto = u1winst - berekenHeffing2026(u1winst, { urencriterium: true }).totaleHeffing;
check("uurtarief consistent met heffing", !("fout" in u1) && Math.abs(u1netto - 42000) < 1, { u1winst, u1netto });
// met 26 vrije weken halveren effectieve uren -> tarief verdubbelt, omzetdoel gelijk
const u2 = berekenUurtarief({ gewenstNettoPerMaand: 3500, kostenPerMaand: 500, declarabeleUrenPerMaand: 100, urencriterium: true, vrijeWekenPerJaar: 26 });
check("uurtarief vrije weken", !("fout" in u1) && !("fout" in u2) && approx(u2.uurtariefExcl, u1.uurtariefExcl * 2) && approx(u2.omzetDoelPerJaar, u1.omzetDoelPerJaar), u2);
// buffer 10% -> omzetdoel en tarief 10% hoger
const u3 = berekenUurtarief({ gewenstNettoPerMaand: 3500, kostenPerMaand: 500, declarabeleUrenPerMaand: 100, urencriterium: true, bufferPct: 10 });
check("uurtarief buffer", !("fout" in u1) && !("fout" in u3) && approx(u3.uurtariefExcl, u1.uurtariefExcl * 1.1), u3);
// startersaftrek verlaagt de heffing -> lager tarief nodig
const u4 = berekenUurtarief({ gewenstNettoPerMaand: 3500, kostenPerMaand: 500, declarabeleUrenPerMaand: 100, urencriterium: true, startersaftrek: true });
check("uurtarief startersaftrek", !("fout" in u1) && !("fout" in u4) && u4.uurtariefExcl < u1.uurtariefExcl);

// loondienst netto: bruto 50.000 -> netto 39.140,12 p/j (geverifieerd met scripts/check).
const ld = berekenNettoLoondienst(50000);
check("loondienst netto 50k", Math.abs(ld.nettoPerJaar - 39140.12) < 0.5, ld);
// loondienst->zzp: winst nodig moet via de zzp-heffing weer datzelfde netto opleveren.
const lz = berekenLoondienstZzp({ brutoJaarsalaris: 50000, declarabeleUrenPerJaar: 1400, urencriterium: true });
const lzNetto = lz.winstNodigKaal - berekenHeffing2026(lz.winstNodigKaal, { urencriterium: true }).totaleHeffing;
check("loondienst->zzp consistent", Math.abs(lzNetto - ld.nettoPerJaar) < 1 && approx(lz.uurtariefKaal, lz.winstNodigKaal / 1400), lz);
// reserveringen verhogen het benodigde tarief; kosten verhogen de omzet maar niet de winst-kaal
const lz2 = berekenLoondienstZzp({ brutoJaarsalaris: 50000, declarabeleUrenPerJaar: 1400, kostenPerJaar: 3000, reserveringenPerJaar: 8000, urencriterium: true });
check("loondienst->zzp reserveringen", lz2.uurtariefEerlijk > lz2.uurtariefKaal && lz2.omzetNodigKaal > lz.winstNodigKaal, lz2);

// netto: omzet 6000, kosten 800 -> winst 5200 p/m (62.400 p/j), urencriterium.
// Handmatig (zie lib/calc/netto.ts): heffing 15.180,75 p/j = 1.265,06 p/m; netto 3.934,94.
const n1 = berekenNetto({ omzetPerMaandExcl: 6000, kostenPerMaand: 800, urencriterium: true });
check("netto basis", approx(n1.winstVoorBelasting, 5200) && Math.abs(n1.heffingPerMaand - 1265.06) < 0.5 && Math.abs(n1.nettoIndicatie - 3934.94) < 0.5, n1);
// negatieve winst: geen heffing
const n2 = berekenNetto({ omzetPerMaandExcl: 1000, kostenPerMaand: 1500, urencriterium: true });
check("netto verlies", n2.heffingPerMaand === 0 && approx(n2.winstVoorBelasting, -500) && approx(n2.nettoIndicatie, -500));

// belasting: winst 4500 p/m (54.000 p/j), urencriterium. Handmatig: heffing 11.124,17 p/j
// = 927,01 p/m; kwartaal 2.781,04; met btw 2.100 -> totaal dit kwartaal 4.881,04.
const be1 = berekenBelastingReserve({ winstPerMaand: 4500, urencriterium: true, btwDitKwartaal: 2100 });
check("belastingreserve", Math.abs(be1.perMaand - 927.01) < 0.5 && Math.abs(be1.perKwartaal - 2781.04) < 1 && Math.abs(be1.perJaar - 11124.17) < 1 && Math.abs(be1.totaalDitKwartaal - 4881.04) < 1, be1);
// 10% marge -> per jaar 10% hoger
const be2 = berekenBelastingReserve({ winstPerMaand: 4500, urencriterium: true, margePct: 10 });
check("belastingreserve marge", Math.abs(be2.perJaar - be1.perJaar * 1.1) < 0.01);

// kilometer: 45 km * 0.25 (tarief 2026) = 11.25; 8 ritten -> 90 p/m; 1080 p/j
const k1 = berekenKilometervergoeding({ kilometersPerRit: 45, vergoedingPerKm: 0.25, rittenPerMaand: 8 });
check("kilometer", approx(k1.perRit, 11.25) && k1.perMaand !== null && approx(k1.perMaand, 90) && approx(k1.perJaar!, 1080));
const k2 = berekenKilometervergoeding({ kilometersPerRit: 45, vergoedingPerKm: 0.25 });
check("kilometer zonder ritten", approx(k2.perRit, 11.25) && k2.perMaand === null);

// marge: inkoop 60, verkoop 100 -> winst 40, marge 40%, opslag 66.67%
const m1 = berekenMarge({ inkoop: 60, verkoop: 100 });
check("marge", approx(m1.winst, 40) && approx(m1.margePct!, 40) && approx(m1.opslagPct!, 66.6667));
const m2 = berekenMarge({ inkoop: 60, verkoop: 100, extraKosten: 5 });
check("marge extra kosten", approx(m2.winst, 35) && approx(m2.margePct!, 35));

// offerte: 24u * 75 = 1800 + 350 + 50 = 2200; 10% korting -> 1980; btw 21% = 415.80; totaal 2395.80
const o1 = berekenOfferte({ uren: 24, uurtarief: 75, materiaal: 350, extraKosten: 50, btwPct: 21, kortingPct: 10 });
check("offerte", approx(o1.subtotaalExcl, 1980) && approx(o1.btwBedrag, 415.8) && approx(o1.totaalIncl, 2395.8), o1);

// formatEUR
check("formatEUR", formatEUR(1250.5).includes("1.250,50"));

// generators produceren tekst met kernvelden
const h = maakBetalingsherinnering({ klantnaam: "Jansen BV", factuurnummer: "2026-014", bedrag: 1250, vervaldatum: "1 juli 2026", toon: "zakelijk" });
check("herinnering", h.tekst.includes("Jansen BV") && h.tekst.includes("2026-014") && h.tekst.includes("1 juli 2026") && h.tekst.includes("1.250,00"));
const p = maakPrijsverhogingMail({ bedrijfsnaam: "Studio X", huidigePrijs: 75, nieuwePrijs: 85, ingangsdatum: "1 september 2026", toon: "kort" });
check("prijsverhoging", p.tekst.includes("Studio X") && p.tekst.includes("75,00") && p.tekst.includes("85,00"));
const f = maakFactuurteksten({ dienst: "webdesign", periode: "juni 2026", klantType: "bedrijf", toon: "uitgebreid" });
check("factuurtekst", f.length === 3 && f.every((t) => t.includes("webdesign") && t.includes("juni 2026")));

// Box 3 voor zzp’ers: testgevallen T1–T11 uit het Claude-ontwerp (2026-forfaits).
const box3Test = (x: Partial<Parameters<typeof calculateBox3>[0]> = {}) => calculateBox3({ savings: 0, investments: 0, debts: 0, fiscalPartner: false, ...x });
const round2 = (n: number) => Math.round(n * 100) / 100;
const t1=box3Test({savings:40000}), t2=box3Test({savings:59357}), t3=box3Test({savings:70000}), t4=box3Test({savings:100000});
check("box3 T1", t1.netAssets===40000 && t1.deemedReturn===512 && t1.taxableBase===0 && t1.tax===0);
check("box3 T2", t2.netAssets===59357 && approx(t2.deemedReturn,759.7696) && t2.taxableBase===0 && t2.tax===0);
check("box3 T3", t3.netAssets===70000 && round2(t3.deemedReturn)===896 && t3.taxableBase===10643 && round2(t3.taxableReturn)===136.23 && round2(t3.tax)===49.04);
check("box3 T4", t4.netAssets===100000 && t4.deemedReturn===1280 && t4.taxableBase===40643 && round2(t4.taxableReturn)===520.23 && round2(t4.tax)===187.28);
const t5=box3Test({savings:100000,taxReserve:30000});
check("box3 T5", round2(t5.reserveTaxCost)===138.24 && round2(t5.tax)===187.28);
const t6=box3Test({investments:100000});
check("box3 T6", t6.netAssets===100000 && t6.deemedReturn===6000 && t6.taxableBase===40643 && round2(t6.taxableReturn)===2438.58 && round2(t6.tax)===877.89);
const t7=box3Test({savings:50000,investments:50000});
check("box3 T7", t7.netAssets===100000 && t7.deemedReturn===3640 && t7.taxableBase===40643 && round2(t7.taxableReturn)===1479.41 && round2(t7.tax)===532.59);
const t8=box3Test({savings:100000,debts:10000});
check("box3 T8", t8.netAssets===93800 && round2(t8.deemedReturn)===1112.6 && t8.taxableBase===34443 && round2(t8.taxableReturn)===408.54 && round2(t8.tax)===147.08);
const t9=box3Test({savings:150000,fiscalPartner:true});
check("box3 T9", t9.netAssets===150000 && t9.deemedReturn===1920 && t9.taxableBase===31286 && round2(t9.taxableReturn)===400.46 && round2(t9.tax)===144.17);
const t10=box3Test({savings:100000,eligibleTaxDebt:12000});
check("box3 T10", t10.netAssets===88000 && t10.deemedReturn===1126.4 && t10.taxableBase===28643 && round2(t10.taxableReturn)===366.63 && round2(t10.tax)===131.99);
const t11=box3Test({savings:5000,eligibleTaxDebt:12000});
check("box3 T11", t11.savingsAfterEligibleTaxDebt===0 && t11.netAssets===0 && t11.deemedReturn===0 && t11.taxableBase===0 && t11.tax===0);

// Indexatie, omgekeerde marge en meetmomenten
check("invoer komma en punt", leesGetal("80,50") === 8050 && leesGetal(" 80.5 ") === 8050);
check("invoer decimale index", leesGetal("108,15001", 5) === 10815001);
check("ongeldige prijs afwijzen", ["", "-1", "3,555", "1.200,50", "1e2", "0x45", "∞", "x"].every(v => leesGetal(v) === null));
const voorbeeld = indexeer(8000, 10500, 10815);
check("indexatie €80 naar €82,40", voorbeeld?.tarief === 82.4 && voorbeeld.verschil === 2.4 && voorbeeld.wijziging === 3);
check("indexatie gelijk", indexeer(8750, 105, 105)?.verschil === 0);
check("indexatie omlaag", indexeer(8000, 100, 95)?.verschil === -4);
check("indexatie halve cent", indexeer(100, 1000, 1005)?.tarief === 1.01);
check("indexatie ongeldige invoer", !indexeer(8000, 0, 105) && !indexeer(-1, 1, 2) && !indexeer(100, 1, NaN));
const mailIndex = maakPrijsverhogingMail({bedrijfsnaam: "Voorbeeld", huidigePrijs: 80, nieuwePrijs: 82.4, ingangsdatum: "1 januari 2027", toon: "professioneel", indexatie: true});
check("indexmail met beide tarieven", ["80,00", "82,40", "1 januari 2027", "exclusief btw"].every(v => mailIndex.tekst.includes(v)));
check("minimum 40% bij €60", minimumPrijs(6000, 4000) === 100);
check("minimum met extra kosten 30%", minimumPrijs(6500, 3000) === 92.86);
check("afgerond naar boven", minimumPrijs(6000, 3000) === 85.72);
check("minimum nul procent", minimumPrijs(1200, 0) === 12);
check("minimum ongeldig", [10000, 10001, -1, NaN].every(m => minimumPrijs(6000, m) === null) && !minimumPrijs(0, 3000));
let grensKlopt = true;
for (let kosten = 1; kosten < 15000; kosten += 211) {
  for (let marge = 0; marge < 10000; marge += 53) {
    const prijs = Math.round(minimumPrijs(kosten, marge)! * 100);
    if (prijs * (10000 - marge) < kosten * 10000 || (prijs - 1) * (10000 - marge) >= kosten * 10000) grensKlopt = false;
  }
}
check("minimum dekt marge, één cent minder niet", grensKlopt);
const paden: string[] = [];
const meet = maakTeller("marge", p => paden.push(p));
meet("open"); meet("open"); meet("uitkomst"); meet("uitkomst");
check("één telling per stap zonder gebruikersinvoer", paden.join(",") === "/api/rekenteller/marge/open,/api/rekenteller/marge/uitkomst");

console.log(fails === 0 ? "\nALLE TESTS GESLAAGD" : `\n${fails} TESTS GEFAALD`);
process.exit(fails === 0 ? 0 : 1);
