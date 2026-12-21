import JaarUitleg from "@/components/JaarUitleg";
import type { Metadata } from "next";
import Link from "next/link";
import CalculatorLayout from "@/components/CalculatorLayout";
import LoondienstZzpCalculator from "./LoondienstZzpCalculator";

export const metadata: Metadata = {
  title: "Van loondienst naar zzp in 2026 of 2027",
  description:
    "Zet je bruto jaarsalaris om naar een zzp-uurtarief. Vergelijk je nettoloon met en zonder budget voor pensioen, ziekte en vakantie.",
  alternates: { canonical: "/loondienst-naar-zzp" },
  openGraph: {
    title: "Van loondienst naar zzp berekenen in 2026 en 2027",
    description: "Welk uurtarief en welke winst evenaren je huidige salaris?",
    url: "/loondienst-naar-zzp",
  },
};

const faq = [
  {
    vraag: "Wat moet ik als zzp'er verdienen om mijn salaris te evenaren?",
    antwoord:
      "Bij €50.000 bruto per jaar ramen we het nettoloon voor 2027 op €39.448. Met recht op zelfstandigenaftrek en zonder startersaftrek vraagt dat ongeveer €47.988 winst. Pensioen en andere voorzieningen komen daar nog bij.",
  },
  {
    vraag: "Hoe reken ik mijn salaris om naar een zzp-uurtarief?",
    antwoord:
      "Zoek de winst die je huidige nettoloon oplevert. Tel je zakelijke kosten erbij op en deel het resultaat door de uren die je per jaar kunt factureren. Doe dat ook eens met een maand minder werk.",
  },
  {
    vraag: "Waarom is mijn brutoloon geen goed omzetdoel?",
    antwoord:
      "Bij omzet moet je nog rekening houden met kosten. De heffing over je winst hangt onder meer af van je ondernemersaftrek en de mkb-winstvrijstelling. Ook betaal je zelf de bijdrage Zvw.",
  },
  {
    vraag: "Is een gelijk nettoloon genoeg om over te stappen?",
    antwoord:
      "Nee, en dat is de belangrijkste valkuil. Een werkgever betaalt dingen die je als zzp'er zelf moet regelen: pensioenopbouw, doorbetaling bij ziekte en vakantie, en werkgeverspremies. Match je alleen je nettoloon, dan ga je er in werkelijkheid op achteruit. Tel daarom een bedrag voor pensioen, een arbeidsongeschiktheidsverzekering en een buffer op bij het te evenaren inkomen. In de calculator zie je meteen hoeveel je uurtarief daardoor stijgt.",
  },
  {
    vraag: "Hoeveel declarabele uren moet ik per jaar rekenen?",
    antwoord:
      "Neem een representatieve maand. Tel alleen uren op die je echt kon factureren. Vermenigvuldig die uitkomst met je aantal werkmaanden en houd rekening met ziekte en rustige weken.",
  },
  {
    vraag: "Houdt deze berekening rekening met de Zvw-bijdrage?",
    antwoord:
      "Ja. Als ondernemer betaal je doorgaans via een aanslag. Bij loon gaat het model uit van een werkgeversheffing. De aparte premie voor je zorgverzekering zit aan beide kanten buiten de berekening.",
  },
  {
    vraag: "Klopt de berekening als ik parttime blijf werken naast mijn onderneming?",
    antwoord:
      "Dan is de uitkomst een startpunt, geen exact bedrag. De calculator gaat uit van je inkomen als enige bron. Blijf je daarnaast in loondienst, dan stapelen de inkomens en val je eerder in een hogere belastingschijf. Vraag in dat geval een voorlopige aanslag aan waarin je beide inkomens opgeeft.",
  },
];

export default function Page() {
  return (
    <CalculatorLayout
      slug="loondienst-naar-zzp"
      h1="Van loondienst naar zzp: wat moet je verdienen?"
      intro="Welk tarief heb je nodig om je nettoloon te evenaren? Vul je bruto jaarsalaris inclusief vakantiegeld in. Kijk daarna wat er verandert als je zelf geld apart zet voor pensioen en ziekte."
      tool={<LoondienstZzpCalculator />}
      uitleg={
        <div className="space-y-6 text-slate-600">
          <p>
            Wil je de uitkomst gebruiken voor je eerste prijsafspraak? Lees{" "}
            <Link href="/kennisbank/wat-is-een-goed-uurtarief-als-zzper" className="font-medium text-petrol-700 underline">
              hoe je een passend uurtarief als zzp’er bepaalt
            </Link>.
          </p>
          <section>
            <h2 className="text-xl font-bold text-ink">Wat wordt een salaris van €50.000 per jaar?</h2>
            <p className="mt-2">Bij €50.000 bruto inclusief vakantiegeld ramen we je nettoloon in 2027 op €39.448. We laten de werknemerspremie voor pensioen hier buiten beschouwing. Met recht op zelfstandigenaftrek en zonder startersaftrek heb je als zzp’er ongeveer €47.988 winst nodig om hetzelfde over te houden.</p>
            <p className="mt-2">Tel €3.000 zakelijke kosten bij die winst op. Deel €50.988 door 1.400 declarabele uren en je komt uit op €36,42 per uur exclusief btw.</p>
          </section>
          <JaarUitleg />
          <section>
            <h2 className="text-xl font-bold text-ink">De eerlijke vergelijking: wat een werkgever stil voor je betaalt</h2>
            <p className="mt-2">
              Hier zit de echte valkuil. Als je alleen je nettoloon evenaart, ga je er in
              werkelijkheid op achteruit, want een werkgever betaalt een hoop dingen die je als
              zzp'er zelf moet regelen:
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Pensioenopbouw, vaak deels door de werkgever betaald</li>
              <li>Doorbetaling bij ziekte, waarvoor jij een arbeidsongeschiktheidsverzekering nodig hebt</li>
              <li>Doorbetaalde vakantie en vakantiegeld</li>
              <li>Werkgeverspremies voor werknemersverzekeringen</li>
            </ul>
            <p className="mt-2">
              Wil je daarnaast €8.000 per jaar uit je netto inkomen reserveren? Dan stijgt het tarief bij dezelfde kosten en uren naar ongeveer €47,76 exclusief btw. De calculator verwerkt deze reservering als netto doel. Er is geen fiscale aftrek voor premies meegerekend.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink">Veelgemaakte fouten bij de overstap</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Het brutosalaris delen door 2.080 uur en dat je uurtarief noemen; je vergeet belasting, kosten en niet-declarabele tijd.</li>
              <li>Alleen het nettoloon evenaren en pensioen, AOV en vakantie vergeten.</li>
              <li>Rekenen met te veel declarabele uren, waardoor het tarief op papier laag genoeg lijkt.</li>
              <li>Bedragen uit verschillende belastingjaren door elkaar gebruiken.</li>
              <li>Geen buffer aanhouden voor magere maanden, terwijl je inkomen als zzp'er schommelt.</li>
            </ul>
          </section>

          <section>
            <p className="mt-2">
              Wil je vanuit een gewenst inkomen naar een tarief rekenen in plaats van vanuit je oude
              salaris? Gebruik dan de{" "}
              <Link href="/uurtarief-berekenen" className="font-medium text-petrol-700 underline">
                uurtarief calculator
              </Link>
              . Ben je de stap gemaakt en wil je weten wat een bepaalde omzet netto oplevert, kijk
              dan bij{" "}
              <Link href="/zzp-netto-inkomen-berekenen" className="font-medium text-petrol-700 underline">
                netto inkomen berekenen
              </Link>
              . En zodra je winst maakt, helpt{" "}
              <Link href="/belasting-reserveren-zzp" className="font-medium text-petrol-700 underline">
                belasting reserveren
              </Link>{" "}
              je bepalen hoeveel je maandelijks opzij zet voor de aanslag.
            </p>
          </section>
        </div>
      }
      faq={faq}
      disclaimerTekst="De berekening gebruikt de tarieven en heffingskortingen van het gekozen jaar en gaat uit van je inkomen als enige bron, zonder fiscale partner of aanvullende aftrekposten. Het loondienst-nettoloon is een vereenvoudigde indicatie (brutosalaris als belastbaar inkomen, zonder pensioenpremie of 30%-regeling). De uitkomst is een onderbouwde indicatie, geen financieel advies."
    />
  );
}
