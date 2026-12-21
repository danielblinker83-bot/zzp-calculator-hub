import type { Metadata } from "next";
import Link from "next/link";
import CalculatorLayout from "@/components/CalculatorLayout";
import BtwCalculator from "./BtwCalculator";

export const metadata: Metadata = {
  title: "Btw berekenen van exclusief naar inclusief en terug",
  description:
    "Bereken je btw bij 21%, 9% of 0%, van exclusief naar inclusief en omgekeerd. Gratis rekentool met direct het btw-bedrag en het totaalbedrag.",
  alternates: { canonical: "/btw-berekenen" },
  openGraph: {
    title: "Btw berekenen van exclusief naar inclusief en terug",
    description: "Bereken snel 21%, 9% of 0% btw, van en naar inclusief.",
    url: "/btw-berekenen",
  },
};

const faq = [
  {
    vraag: "Hoeveel is 21 procent btw over een bedrag?",
    antwoord:
      "Je vermenigvuldigt het bedrag exclusief btw met 0,21 om het btw-bedrag te krijgen, of met 1,21 om direct het totaal inclusief btw te krijgen. Bij €500 exclusief is de btw dus €105 en het totaal €605.",
  },
  {
    vraag: "Hoe bereken ik btw over een bedrag inclusief btw?",
    antwoord:
      "Deel het bedrag inclusief btw door 1,21 (bij 21%) of door 1,09 (bij 9%) om het bedrag exclusief btw te vinden. Trek dat af van het inclusief-bedrag voor het btw-bedrag zelf. Bij €605 inclusief en 21% btw kom je zo uit op €500 exclusief en €105 btw.",
  },
  {
    vraag: "Welk btw-tarief geldt voor mijn dienst of product?",
    antwoord:
      "De meeste zzp-diensten en producten vallen onder het algemene tarief van 21%. Het verlaagde tarief van 9% geldt voor een beperkte lijst, waaronder voedingsmiddelen, boeken, tijdschriften, kappersdiensten en enkele andere posten die de Belastingdienst met naam noemt. Het nultarief geldt vooral bij export naar landen buiten de EU en bij leveringen aan ondernemers in andere EU-landen. Twijfel je, raadpleeg dan de tarieventabel van de Belastingdienst of je boekhouder.",
  },
  {
    vraag: "Moet ik als zzp'er altijd btw op mijn factuur zetten?",
    antwoord:
      "Het hangt af van je prestatie, je klant en je btw-regeling. Controleer of een vrijstelling, verlegging of het nultarief geldt. Bij de KOR breng je voor de vrijgestelde omzet geen btw in rekening.",
  },
  {
    vraag: "Wat is het verschil tussen btw en omzetbelasting?",
    antwoord:
      "Geen verschil: btw (belasting toegevoegde waarde) en omzetbelasting zijn twee namen voor dezelfde belasting. De Belastingdienst gebruikt in officiële stukken vaak de term omzetbelasting, in de spreektaal hoor je vrijwel altijd btw.",
  },
  {
    vraag: "Reken ik btw over de kortingen die ik geef?",
    antwoord:
      "Nee, je berekent btw over het bedrag na aftrek van korting. Geef je bijvoorbeeld 10% korting op een factuur van €1.000 exclusief btw, dan reken je 21% btw over €900, niet over €1.000.",
  },
  {
    vraag: "Wat gebeurt er met de btw als mijn klant in het buitenland zit?",
    antwoord:
      "Bij een zakelijke klant binnen de EU verleg je de btw meestal naar de klant (0% op je factuur, met vermelding 'btw verlegd' en het btw-nummer van je klant). Bij een particuliere klant in de EU gelden vaak andere regels, en bij export buiten de EU geldt doorgaans het nultarief. Check per situatie de regels van de Belastingdienst, want dit hangt af van het type klant en het land.",
  },
  {
    vraag: "Is het bedrag dat deze calculator toont exact genoeg voor mijn btw-aangifte?",
    antwoord:
      "De rekenkundige uitkomst klopt tot op de cent. Of het toegepaste tarief (21%, 9% of 0%) voor jouw dienst het juiste is, blijft je eigen verantwoordelijkheid. Gebruik de uitkomst als betrouwbare basis, maar laat je btw-aangifte bij twijfel controleren door je boekhouder.",
  },
];

export default function Page() {
  return (
    <CalculatorLayout
      slug="btw-berekenen"
      h1="Btw berekenen"
      intro="Bereken in een paar seconden hoeveel btw je moet rekenen of hebt betaald. Kies of je van exclusief naar inclusief rekent of andersom, selecteer 21%, 9% of 0% en zie direct het btw-bedrag en het totaal."
      tool={<BtwCalculator />}
      uitleg={
        <div className="space-y-6 text-slate-600">
          <p>
            Staan er meerdere tarieven op één bon? Lees hoe je{" "}
            <Link href="/kennisbank/btw-terugrekenen-gemengde-bon" className="font-medium text-petrol-700 underline">
              btw terugrekent op een gemengde bon
            </Link>{" "}
            en centverschillen controleert.
          </p>
          <section>
            <h2 className="text-xl font-bold text-ink">Hoe je btw berekent</h2>
            <p className="mt-2">
              Btw, voluit belasting toegevoegde waarde, reken je als ondernemer bovenop je prijs.
              Je int het geld namens de Belastingdienst en draagt het af bij je btw-aangifte. Er
              zijn daarbij twee rekenrichtingen, en de meeste verwarring ontstaat doordat mensen ze
              door elkaar halen.
            </p>
            <p className="mt-2">
              Ga je van exclusief naar inclusief, dan vermenigvuldig je je bedrag met de factor 1
              plus het tarief. Bij 21% is die factor 1,21, bij 9% is dat 1,09. Vraag je €1.000
              exclusief btw voor een klus, dan reken je 1.000 × 1,21 = €1.210 inclusief btw. Het
              btw-bedrag zelf is dan €210.
            </p>
            <p className="mt-2">
              Ga je de andere kant op, van inclusief naar exclusief, dan deel je door diezelfde
              factor. Ontvang je een factuur van €1.210 inclusief 21% btw, dan is het bedrag
              exclusief btw 1.210 ÷ 1,21 = €1.000. Een veelgemaakte fout is dan 21% van €1.210
              aftrekken in plaats van door 1,21 te delen; dat geeft een verkeerde uitkomst van
              €254,10 in plaats van de juiste €210.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink">Welk btw-tarief moet ik kiezen?</h2>
            <p className="mt-2">
              Bekijk de <a className="font-medium text-petrol-700 underline" href="https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/btw/btw_berekenen_aan_uw_klanten/btw_berekenen/btw_tarief/btw_tarief">btw-tarieven per dienst of product</a> bij de Belastingdienst. Het nultarief en een vrijstelling hebben verschillende gevolgen voor de aftrek van voorbelasting.
            </p>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[420px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-left">
                    <th className="py-2 pr-4 font-semibold text-ink">Tarief</th>
                    <th className="py-2 font-semibold text-ink">Van toepassing op</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-slate-100">
                    <td className="py-2 pr-4">21% (algemeen)</td>
                    <td className="py-2">De meeste diensten en producten, waaronder de meeste zzp-diensten.</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="py-2 pr-4">9% (verlaagd)</td>
                    <td className="py-2">Voedingsmiddelen, boeken, tijdschriften, kappersdiensten en enkele andere posten uit de tarieventabel.</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4">0% (nultarief)</td>
                    <td className="py-2">Export buiten de EU en, onder voorwaarden, leveringen aan btw-plichtige ondernemers in andere EU-landen.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink">Wat als je boven de omzetgrens van de KOR komt?</h2>
            <p className="mt-2">
              Heb je al €19.750 omzet die meetelt voor de KOR en komt er een opdracht bij van €500? Ook de levering of dienst waarmee je boven €20.000 uitkomt valt buiten de KOR. Meld je bij overschrijding direct af. Voor vrijwillig afmelden gelden andere termijnen. Bekijk de <a className="text-petrol-700 underline" href="https://www.belastingdienst.nl/wps/wcm/connect/nl/btw/content/afmelden-kor">voorwaarden voor afmelden bij de Belastingdienst</a>.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink">Btw en de kleineondernemersregeling</h2>
            <p className="mt-2">
              Val je onder de KOR, dan reken je geen btw over je omzet en vermeld je op je factuur
              dat de KOR van toepassing is. Deze calculator blijft dan nuttig om te controleren wat
              een klant zou betalen zónder KOR, of om een inkoopfactuur van een leverancier na te
              rekenen. Voor deelname aan de KOR geldt een omzetgrens van €20.000 per kalenderjaar,
              zowel voor het lopende jaar als het jaar ervoor. Meld je je aan bij Mijn Belastingdienst
              Zakelijk, dan geldt de regeling vanaf de eerstvolgende mogelijke datum.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink">Veelgemaakte fouten bij het rekenen met btw</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Een percentage van het inclusief-bedrag aftrekken in plaats van door de factor (1,21 of 1,09) te delen.</li>
              <li>Btw berekenen over het bedrag vóór korting in plaats van erna.</li>
              <li>
                Bij toepassing van de verleggingsregeling toch btw in rekening brengen. Vermeld dan{" "}
                <a href="https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/btw/btw_berekenen_aan_uw_klanten/waarover_btw_berekenen/verleggingsregeling/hoe_werkt_btw_verleggen" className="text-petrol-700 underline">
                  ‘btw verlegd’ en het btw-identificatienummer van de afnemer
                </a>.
              </li>
              <li>Vergeten dat je onder de KOR geen btw mag vermelden, ook niet 0%, maar juist een verwijzing naar de KOR-vrijstelling.</li>
              <li>Het verlaagde tarief van 9% toepassen op een dienst die daar niet onder valt, omdat de tarieventabel per productgroep verschilt.</li>
            </ul>
          </section>

          <section>
            <p className="mt-2">
              Ga je de uitkomst van deze berekening verwerken in een offerte, gebruik dan de{" "}
              <Link href="/offerte-calculator" className="font-medium text-petrol-700 underline">
                offerte calculator
              </Link>{" "}
              om uren, materiaal en btw in één keer om te rekenen naar een duidelijk voorstel. Moet
              je de bedragen daarna in een nette omschrijving op je factuur zetten, dan helpt{" "}
              <Link href="/factuurtekst-maken" className="font-medium text-petrol-700 underline">
                factuurtekst maken
              </Link>{" "}
              je daarbij. En wil je weten wat er van je omzet, na aftrek van btw en kosten,
              uiteindelijk netto overblijft, bekijk dan de{" "}
              <Link href="/zzp-netto-inkomen-berekenen" className="font-medium text-petrol-700 underline">
                netto inkomen calculator
              </Link>
              .
            </p>
          </section>
        </div>
      }
      faq={faq}
    />
  );
}
