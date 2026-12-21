import JaarUitleg from "@/components/JaarUitleg";
import type { Metadata } from "next";
import Link from "next/link";
import CalculatorLayout from "@/components/CalculatorLayout";
import UurtariefCalculator from "./UurtariefCalculator";

export const metadata: Metadata = {
  title: "Uurtarief berekenen als zzp’er in 2026 en 2027",
  description: "Bereken welk uurtarief past bij je gewenste netto inkomen, kosten, vakantie en declarabele uren. Bekijk het tarief exclusief en inclusief 21% btw.",
  alternates: { canonical: "/uurtarief-berekenen" },
  openGraph: {
    title: "Uurtarief berekenen als zzp’er in 2026 en 2027",
    description: "Bereken welk uurtarief past bij je gewenste netto inkomen, kosten, vakantie en declarabele uren. Bekijk het tarief exclusief en inclusief 21% btw.",
    url: "/uurtarief-berekenen",
  },
};

const faq = [
  {
    vraag: "Wat is een goed uurtarief voor een zzp'er?",
    antwoord:
      "Dat verschilt sterk per branche en ervaring: een timmerman rekent andere tarieven dan een IT-consultant. Deze calculator rekent terug vanuit wat jij netto wilt overhouden, met de echte belastingtarieven van 2026. Zo ken je je ondergrens. Vergelijk daarnaast tarieven in jouw vakgebied, want de markt bepaalt de bovengrens.",
  },
  {
    vraag: "Hoe bereken ik mijn uurtarief vanuit een gewenst netto inkomen?",
    antwoord:
      "Bepaal eerst welke winst je nodig hebt om na inkomstenbelasting en Zvw-bijdrage je netto doel over te houden. Tel daar je zakelijke kosten bij op voor je omzetdoel, en deel dat door je effectieve declarabele uren per maand. Deze calculator doet die stappen automatisch met de tarieven van het gekozen jaar.",
  },
  {
    vraag: "Waarom rekent de tool met declarabele uren en niet met gewerkte uren?",
    antwoord:
      "Niet elk gewerkt uur kun je factureren. Reserveer tijd voor je eigen administratie en het vinden van klanten. Voor klantgebonden voorbereiding en reistijd bepaalt je afspraak welke uren je in rekening brengt. Onderbouw je verwachte declarabele uren met je agenda en urenregistratie.",
  },
  {
    vraag: "Hoeveel belasting betaal ik als zzp’er in 2027?",
    antwoord:
      "Je betaalt in box 1 een oplopend tarief over je belastbaar inkomen. Aftrekposten en heffingskortingen hebben invloed op de uitkomst. Ook de bijdrage Zvw telt mee in het tarief dat je nodig hebt.",
  },
  {
    vraag: "Wat is het urencriterium en waarom vraagt de calculator ernaar?",
    antwoord:
      "Doorgaans moet je minimaal 1.225 uur in het kalenderjaar aan je onderneming besteden. Ook administratie en acquisitie kunnen meetellen. Er kunnen aanvullende voorwaarden gelden, zoals meer tijd aan je onderneming besteden dan aan ander werk.",
  },
  {
    vraag: "Moet ik vakantie en ziekte meenemen in mijn uurtarief?",
    antwoord:
      "Ja. Als zzp'er heb je geen doorbetaalde vakantie of ziektedagen. Vul bij vrije weken het aantal weken in dat je per jaar niet factureert, bijvoorbeeld 5 weken vakantie plus 1 week uitloop. De calculator verhoogt je tarief dan zo dat je jaardoel toch haalbaar blijft.",
  },
  {
    vraag: "Is de uitkomst van deze calculator financieel advies?",
    antwoord:
      "Het is een indicatie voor winst als enige inkomen. Ga voor een offerte ook na wat je opdracht kost, welke risico’s je loopt en welke vergoeding je wilt overhouden.",
  },
];

export default function Page() {
  return (
    <CalculatorLayout
      slug="uurtarief-berekenen"
      h1="Uurtarief berekenen als zzp'er"
      intro="Wat moet je per uur vragen om aan het eind van de maand genoeg over te houden? Vul je netto doel, kosten en uren in. Je ziet welk uurtarief daarbij past en wat vrije weken met dat bedrag doen."
      tool={<UurtariefCalculator />}
      uitleg={
        <div className="space-y-6 text-slate-600">
          <p>
            Heb je al een tarief en wil je een afgesproken index toepassen? Gebruik de{" "}
            <Link href="/kennisbank/uurtarief-indexeren#calculator" className="font-medium text-petrol-700 underline">
              calculator voor uurtariefindexatie
            </Link>.
          </p>
          <p>
            Wil je weten hoeveel uur je realistisch kunt factureren? Lees hoe je{" "}
            <Link href="/kennisbank/declarabele-uren-plannen" className="font-medium text-petrol-700 underline">
              declarabele uren per week, jaar en maand plant
            </Link>{" "}
            en vakantie één keer in de berekening verwerkt.
          </p>
          <section>
            <h2 className="text-xl font-bold text-ink">Wat moet je vragen voor €3.500 netto per maand?</h2>
            <p className="mt-2">Stel dat je in 2027 elke maand €500 kosten hebt en 100 uur kunt factureren. Je hebt recht op zelfstandigenaftrek, gebruikt geen startersaftrek en rekent zonder extra buffer. Voor €3.500 netto heb je dan circa €59.054 omzet per jaar nodig. Dat komt neer op ongeveer €49,21 per uur exclusief btw.</p>
            <p className="mt-2">Stop je zes weken per jaar met factureren? Bij hetzelfde werktempo stijgt het tarief naar ongeveer €55,63. Zijn die vrije weken al van je gemiddelde uren afgetrokken, vul dan bij vrije weken nul in.</p>
          </section>
          <JaarUitleg />

          <section>
            <h2 className="text-xl font-bold text-ink">Vergeet de onzichtbare kosten niet</h2>
            <p className="mt-2">
              Een uurtarief moet meer dekken dan alleen je inkomen. Denk aan een
              arbeidsongeschiktheidsverzekering of broodfonds (al snel €100 tot €400 per maand),
              pensioenopbouw, een telefoon- en software-abonnement, een werkplek, vervoer en
              opleidingen. Zet die posten bij de zakelijke kosten in de calculator. En reken jezelf
              niet rijk met declarabele uren: wie fulltime werkt, factureert zelden meer dan 100 tot
              120 uur per maand, omdat acquisitie en administratie ook tijd kosten.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink">Veelgemaakte fouten bij het bepalen van een uurtarief</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Je oude bruto maandsalaris delen door 160 uur. Daarmee vergeet je belasting, kosten, vakantie en niet-declarabele tijd.</li>
              <li>Rekenen met te veel declarabele uren, waardoor het tarief op papier laag genoeg lijkt maar het jaardoel nooit gehaald wordt.</li>
              <li>Vakantie en ziekte niet meerekenen. Zes weken niet factureren betekent ruim 10% minder omzet in dat jaar.</li>
              <li>De verzekeringen en pensioenopbouw vergeten die een werkgever normaal betaalt.</li>
              <li>Het tarief jaren niet aanpassen terwijl de kosten en de belastingdruk wel veranderen, zoals de gedaalde zelfstandigenaftrek in 2026.</li>
            </ul>
          </section>

          <section>
            <p className="mt-2">
              Wil je zien wat een bepaalde omzet je netto per maand oplevert, in plaats van andersom
              te rekenen? Gebruik dan de{" "}
              <Link href="/zzp-netto-inkomen-berekenen" className="font-medium text-petrol-700 underline">
                netto inkomen calculator
              </Link>
              . Weet je je tarief en wil je bepalen hoeveel je maandelijks opzij moet zetten voor de
              aangifte, kijk dan bij{" "}
              <Link href="/belasting-reserveren-zzp" className="font-medium text-petrol-700 underline">
                belasting reserveren
              </Link>
              . En ga je met je nieuwe tarief een prijsvoorstel maken, dan rekent de{" "}
              <Link href="/offerte-calculator" className="font-medium text-petrol-700 underline">
                offerte calculator
              </Link>{" "}
              uren, materiaal en btw voor je om naar een compleet voorstel.
            </p>
            <p className="mt-2">
              Lees ook de uitleg over{" "}
              <Link href="/kennisbank/wat-is-een-goed-uurtarief-als-zzper" className="font-medium text-petrol-700 underline">
                wat een goed uurtarief als zzp’er is
              </Link>
              , met de punten die je meeneemt naast de uitkomst van deze calculator.
            </p>
          </section>
        </div>
      }
      faq={faq}
      disclaimerTekst="Indicatie voor het gekozen belastingjaar. Controleer je situatie bij de Belastingdienst of een adviseur, vooral als je meerdere inkomstenbronnen hebt of de AOW-leeftijd bereikt."
    />
  );
}
