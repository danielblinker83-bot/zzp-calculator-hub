import { berekenHeffing2026 } from "@/lib/calc/belasting2026";
import type { Metadata } from "next";
import Link from "next/link";
import ArtikelLayout, { TocItem } from "@/components/ArtikelLayout";
import { artikelBySlug, artikelMetadata } from "@/lib/kennisbank";

const artikel = artikelBySlug("hoeveel-belasting-betaal-je-als-zzper-2026")!;

export const metadata: Metadata = artikelMetadata(artikel, {
  title: "Hoeveel belasting betaal je als zzp'er in 2026? | Uitleg met voorbeelden",
});

const toc: TocItem[] = [
  { id: "route", label: "De route van winst naar belasting" },
  { id: "cijfers", label: "De cijfers van 2026" },
  { id: "effectief", label: "Wat je effectief betaalt per winstniveau" },
  { id: "waarom-lager", label: "Waarom je effectieve druk lager is dan de schijf" },
  { id: "veranderingen", label: "Wat er in 2026 is veranderd" },
  { id: "reserveren", label: "Reserveer op tijd" },
];

const faq = [
  {
    vraag: "Hoeveel procent belasting betaal je als zzp'er?",
    antwoord:
      "Bij €60.000 winst komt onze schatting voor 2026 uit op €14.586 aan inkomstenbelasting en Zvw samen. Dat is 24,3%. We gaan uit van recht op zelfstandigenaftrek, zonder startersaftrek of andere inkomsten.",
  },
  {
    vraag: "Betaal je als zzp'er inkomstenbelasting of vennootschapsbelasting?",
    antwoord:
      "Bij een eenmanszaak betaal je inkomstenbelasting over je belastbaar inkomen. Een bv is zelf belastingplichtig voor de vennootschapsbelasting. De berekening op deze pagina geldt voor ondernemers in de inkomstenbelasting.",
  },
  {
    vraag: "Tot welk bedrag betaal je als zzp'er geen belasting?",
    antwoord:
      "Bij €25.000 winst komt de inkomstenbelasting in ons voorbeeld na heffingskortingen uit op nul. Je betaalt nog wel circa €1.008 inkomensafhankelijke bijdrage Zvw. Andere inkomsten kunnen de uitkomst flink veranderen.",
  },
  {
    vraag: "Wat is de zelfstandigenaftrek in 2026?",
    antwoord:
      "Ben je ondernemer voor de inkomstenbelasting, ben je aan het begin van het jaar onder de AOW-leeftijd en voldoe je aan het urencriterium? De zelfstandigenaftrek bedraagt in 2026 maximaal €1.200. Bij recht op de gewone startersaftrek komt daar in 2026 €2.123 bij. In 2027 zijn die bedragen €900 en €10.",
  },
];

export default function Page() {
  return (
    <ArtikelLayout
      artikel={artikel}
      intro="Je betaalt als zelfstandig ondernemer inkomstenbelasting over je belastbare inkomen. Hoeveel je overhoudt, hangt onder meer af van je kosten, aftrekposten en heffingskortingen. Hieronder zie je per winstniveau hoe de schatting voor 2026 tot stand komt."
      inhoudsopgave={toc}
      faq={faq}
      disclaimerTekst="Dit artikel gebruikt de tarieven en heffingskortingen van 2026 en gaat uit van winst uit onderneming als enig inkomen, zonder fiscale partner of aanvullende aftrekposten. De genoemde bedragen zijn onderbouwde indicaties, geen belastingaangifte of financieel advies."
    >
      <p>Maak je alvast een begroting voor volgend jaar? Bekijk <Link className="font-medium text-petrol-700 underline" href="/belasting-reserveren-zzp#begroting-2027">wat er verandert voor je belastingreserve in 2027</Link>.</p>
      <section id="route" className="scroll-mt-20">
        <h2 className="text-xl font-bold text-ink">De route van winst naar belasting</h2>
        <p className="mt-2">
          Je betaalt als zzp'er geen belasting over je omzet en ook niet over je brutosalaris, want
          dat bestaat niet. Je betaalt over je winst: omzet min zakelijke kosten. Over die winst
          rekent de Belastingdienst niet meteen het schijftarief. Er gaan eerst twee ondernemers-
          voordelen af, en aan het eind komen er kortingen bij. De volgorde is:
        </p>
        <ol className="mt-2 list-decimal space-y-1 pl-5">
          <li>Winst uit onderneming</li>
          <li>Min de zelfstandigenaftrek (€1.200 in 2026, bij het urencriterium)</li>
          <li>Min de mkb-winstvrijstelling (12,7% van wat er dan overblijft)</li>
          <li>Over die belastbare winst bereken je de inkomstenbelasting per schijf</li>
          <li>Daar gaan de algemene heffingskorting en de arbeidskorting vanaf</li>
          <li>En je betaalt de inkomensafhankelijke bijdrage Zvw van 4,85%</li>
        </ol>
        <p className="mt-2">
          Die aftrekposten en kortingen zorgen ervoor dat je effectieve belastingdruk veel lager
          ligt dan het schijftarief van 35,75% of 37,56% doet vermoeden.
        </p>
      </section>

      <section id="cijfers" className="scroll-mt-20">
        <h2 className="text-xl font-bold text-ink">De cijfers van 2026</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[440px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left">
                <th className="py-2 pr-4 font-semibold text-ink">Onderdeel</th>
                <th className="py-2 font-semibold text-ink">2026</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-100"><td className="py-2 pr-4">Schijf 1 (t/m €38.883)</td><td className="py-2">35,75%</td></tr>
              <tr className="border-b border-slate-100"><td className="py-2 pr-4">Schijf 2 (€38.884 – €78.426)</td><td className="py-2">37,56%</td></tr>
              <tr className="border-b border-slate-100"><td className="py-2 pr-4">Schijf 3 (vanaf €78.427)</td><td className="py-2">49,50%</td></tr>
              <tr className="border-b border-slate-100"><td className="py-2 pr-4">Zelfstandigenaftrek</td><td className="py-2">€1.200</td></tr>
              <tr className="border-b border-slate-100"><td className="py-2 pr-4">Startersaftrek</td><td className="py-2">€2.123</td></tr>
              <tr className="border-b border-slate-100"><td className="py-2 pr-4">Mkb-winstvrijstelling</td><td className="py-2">12,7%</td></tr>
              <tr className="border-b border-slate-100"><td className="py-2 pr-4">Algemene heffingskorting</td><td className="py-2">max. €3.115</td></tr>
              <tr className="border-b border-slate-100"><td className="py-2 pr-4">Arbeidskorting</td><td className="py-2">max. €5.685</td></tr>
              <tr><td className="py-2 pr-4">Bijdrage Zvw</td><td className="py-2">4,85% (tot €79.409)</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="effectief" className="scroll-mt-20">
        <h2 className="text-xl font-bold text-ink">Wat je effectief betaalt per winstniveau</h2>
        <p className="mt-2">
          Onderstaande tabel laat zien wat een zzp'er die aan het urencriterium voldoet in 2026
          kwijt is aan inkomstenbelasting plus Zvw-bijdrage, en wat er netto overblijft. Het gaat om
          winst als enig inkomen, zonder startersaftrek.
        </p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left">
                <th className="py-2 pr-4 font-semibold text-ink">Winst per jaar</th>
                <th className="py-2 pr-4 font-semibold text-ink">Belasting + Zvw</th>
                <th className="py-2 pr-4 font-semibold text-ink">Netto</th>
                <th className="py-2 font-semibold text-ink">Effectieve druk</th>
              </tr>
            </thead>
            <tbody>
              {[25000, 40000, 60000, 80000, 100000].map(winst => {
                const h = berekenHeffing2026(winst, { urencriterium: true });
                return <tr key={winst} className="border-b border-slate-100">
                  {[winst, h.totaleHeffing, h.nettoPerJaar].map((n, i) => <td key={i} className="py-2 pr-4">€{Math.round(n).toLocaleString("nl-NL")}</td>)}
                  <td className="py-2">{(100 * h.effectieveDruk).toFixed(1).replace(".", ",")}%</td>
                </tr>;
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-2">
          Bij een hogere winst kunnen kortingen afnemen. Boven €78.426 kan bovendien het tariefvoordeel van de zelfstandigenaftrek en de mkb-winstvrijstelling beperkt worden tot 37,56%. Dit zit in het voorbeeld verwerkt.
        </p>
      </section>

      <section id="waarom-lager" className="scroll-mt-20">
        <h2 className="text-xl font-bold text-ink">Waarom je effectieve druk lager is dan de schijf</h2>
        <p className="mt-2">
          Bij €60.000 winst trek je in dit voorbeeld €1.200 zelfstandigenaftrek af. De mkb-winstvrijstelling is dan 12,7% van €58.800. Zo kom je op €51.332,40 belastbare winst. Voor de <a className="text-petrol-700 underline" href="https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/heffingskortingen/arbeidskorting/inkomen_uit_werk">arbeidskorting</a> telt juist de oorspronkelijke €60.000. Na heffingskortingen resteert circa €12.096 inkomstenbelasting. Tel daar €2.490 Zvw bij op en je komt op €14.586, ofwel 24,3% van de winst.
        </p>
      </section>

      <section id="veranderingen" className="scroll-mt-20">
        <h2 className="text-xl font-bold text-ink">Wat er in 2026 is veranderd</h2>
        <p className="mt-2">
          De zelfstandigenaftrek ging van €2.470 in 2025 naar €1.200 in 2026. De eigen bijdrage Zvw daalde van 5,26% naar 4,85%. Het effect hangt af van je winst. Maak je al een begroting voor volgend jaar? Kies dan 2027 bij <Link className="text-petrol-700 underline" href="/belasting-reserveren-zzp#begroting-2027">belasting reserveren</Link>.
        </p>
      </section>

      <section id="reserveren" className="scroll-mt-20">
        <h2 className="text-xl font-bold text-ink">Reserveer op tijd, want de aanslag komt laat</h2>
        <p className="mt-2">
          Houd je belastingreserve apart van het geld dat je kunt uitgeven. Betaal je al via een voorlopige aanslag? Trek voor hetzelfde jaar de betaalde bedragen af van je schatting. Controleer je reserve bij een nieuwe opdracht of een daling van je winst met de{" "}
          <Link href="/belasting-reserveren-zzp" className="font-medium text-petrol-700 underline">
            belasting reserveren
          </Link>{" "}
          tool, en gebruik de{" "}
          <Link href="/zzp-netto-inkomen-berekenen" className="font-medium text-petrol-700 underline">
            netto inkomen calculator
          </Link>{" "}
          om te zien wat je uiteindelijk overhoudt. Overweeg ook een voorlopige aanslag, dan betaal je
          maandelijks en voorkom je belastingrente.
        </p>
      </section>
    </ArtikelLayout>
  );
}
