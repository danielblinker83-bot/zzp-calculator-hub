import JaarUitleg from "@/components/JaarUitleg";
import type { Metadata } from "next";
import Link from "next/link";
import CalculatorLayout from "@/components/CalculatorLayout";
import BelastingCalculator from "./BelastingCalculator";

export const metadata: Metadata = {
  title: "Belasting reserveren als zzp’er in 2026 en 2027",
  description: "Bereken hoeveel je als zzp’er per maand apart zet voor inkomstenbelasting en Zvw. Neem ook je veiligheidsmarge en btw-afdracht mee.",
  alternates: { canonical: "/belasting-reserveren-zzp" },
  openGraph: {
    title: "Belasting reserveren als zzp’er in 2026 en 2027",
    description: "Bereken hoeveel je als zzp’er per maand apart zet voor inkomstenbelasting en Zvw. Neem ook je veiligheidsmarge en btw-afdracht mee.",
    url: "/belasting-reserveren-zzp",
  },
};

const faq = [
  {
    vraag: "Hoeveel procent van mijn winst moet ik apart zetten als zzp'er?",
    antwoord:
      "Bereken je verwachte jaarwinst en deel de geschatte inkomstenbelasting en Zvw-bijdrage samen door je winst. Bij €60.000 winst in 2027 is dat in ons voorbeeld circa 24,2%. Je aftrek, andere inkomsten en het belastingjaar bepalen je eigen percentage.",
  },
  {
    vraag: "Telt btw ook mee als belastingreserve?",
    antwoord:
      "Houd btw apart van je inkomstenbelasting en Zvw. Bij de btw-aangifte verreken je doorgaans de btw die je in rekening bracht met de btw die je mag aftrekken. Vul bij de calculator het te betalen bedrag voor het kwartaal in.",
  },
  {
    vraag: "Wanneer betaal ik inkomstenbelasting als zzp'er?",
    antwoord:
      "De betaaldata staan op je aanslag. Heb je een voorlopige aanslag voor het lopende jaar, dan kun je onder voorwaarden in maandelijkse termijnen betalen. De Belastingdienst verrekent de voorlopige aanslag bij de definitieve aanslag.",
  },
  {
    vraag: "Wat is een voorlopige aanslag en is die verstandig?",
    antwoord:
      "Een voorlopige aanslag is gebaseerd op een schatting van onder meer je inkomen. Je kunt een voorlopige aanslag aanvragen via Mijn Belastingdienst. Controleer de gegevens als je winst verandert en pas de aanslag zo nodig aan.",
  },
  {
    vraag: "Waar zet ik mijn belastingreserve het beste neer?",
    antwoord:
      "Op een aparte spaar- of tweede zakelijke rekening die je niet voor uitgaven gebruikt. Maak er een gewoonte van om bij elke betaalde factuur direct het gereserveerde deel over te boeken. Wat je niet ziet staan, geef je ook niet uit.",
  },
  {
    vraag: "Moet ik ook reserveren als ik weinig winst maak?",
    antwoord:
      "Ook bij een lage winst kun je een bijdrage Zvw verschuldigd zijn. Controleer je voorlopige aanslag en werk je verwachting bij als opdrachten wegvallen of erbij komen.",
  },
  {
    vraag: "Wat gebeurt er als ik te weinig heb gereserveerd?",
    antwoord:
      "De betaalverplichting volgt uit je aanslag. Kun je die niet op tijd betalen, kijk dan bij de Belastingdienst welke mogelijkheden er zijn. Controleer je jaarwinst en reservering opnieuw als je winstverwachting verandert.",
  },
  {
    vraag: "Betaal ik als zzp'er loonbelasting?",
    antwoord:
      "Nee. Loonbelasting houdt een werkgever in op het salaris van werknemers. Als zzp'er heb je geen werkgever en dus geen loonbelasting; je betaalt inkomstenbelasting over je winst, plus de inkomensafhankelijke bijdrage Zvw. Die bereken en reserveer je zelf, want er wordt niets voor je ingehouden. Zoek je op 'loonbelasting zzp', dan is dit de berekening die je nodig hebt.",
  },
  {
    vraag: "Klopt deze berekening als ik naast mijn onderneming ook in loondienst werk?",
    antwoord:
      "De calculator gaat uit van winst als enige inkomen. Heb je ook loon, dan kunnen schijven, heffingskortingen en het maximum voor de bijdrage Zvw anders uitpakken. Neem beide inkomens op in je voorlopige aanslag.",
  },
];

export default function Page() {
  return (
    <CalculatorLayout
      slug="belasting-reserveren-zzp"
      h1="Hoeveel belasting apart zetten als zzp'er?"
      intro="Je hebt een goede maand gedraaid. Hoeveel kun je opnemen en hoeveel moet er op je belastingrekening blijven staan? Vul je gemiddelde maandwinst in en kies het belastingjaar. Je ziet een raming per maand, kwartaal en jaar, met de btw apart."
      tool={<BelastingCalculator />}
      uitleg={
        <div className="space-y-6 text-slate-600">
          <p>
            Vraag je je af hoe geld dat je apart zet meetelt voor box 3? Lees het artikel over <Link href="/kennisbank/box-3-zzp-belastingreserve" className="font-medium text-petrol-700 underline">box 3 en je belastingreserve</Link>.
          </p>
          <p>
            Betaal je al een voorlopige aanslag? Lees hoe je{" "}
            <Link href="/kennisbank/voorlopige-aanslag-belastingreserve" className="font-medium text-petrol-700 underline">
              je extra belastingreserve naast de termijnen berekent
            </Link>.
          </p>
          <section id="begroting-2027" className="scroll-mt-20 rounded-2xl border border-petrol-100 p-5">
            <h2 className="text-xl font-bold text-ink">Hoeveel zet je in 2027 apart voor belasting?</h2>
            <p className="mt-2">Ging je voor 2026 uit van €1.200 zelfstandigenaftrek? Voor 2027 is dat €900 als je aan de voorwaarden voldoet en op 1 januari nog geen AOW-leeftijd hebt bereikt. Die €300 verschil is een lagere aftrek. Je belastingrekening stijgt daardoor niet automatisch met €300.</p>
            <ol className="mt-3 list-decimal space-y-2 pl-5">
              <li>Maak een nieuwe schatting van je jaarwinst. Neem je nieuwe tarieven, verwachte uren en zakelijke kosten mee.</li>
              <li>Controleer het urencriterium en de <a className="font-medium text-petrol-700 underline" href="https://www.belastingdienst.nl/wps/wcm/connect/fisin/fisin2027/ondernemersaftrek_en_investeringsaftrek">voorwaarden voor de zelfstandigenaftrek in 2027</a>.</li>
              <li>Vergelijk je schatting met je voorlopige aanslag. De <a className="font-medium text-petrol-700 underline" href="https://www.belastingdienst.nl/wps/wcm/connect/nl/voorlopige-aanslag/content/voorlopige-aanslag-tarieven-en-heffingskortingen">tarieven en heffingskortingen voor 2027</a> verschillen ook. Werk je voorlopige aanslag bij als je verwachte inkomen wijzigt.</li>
            </ol>
            <p className="mt-3">Betaal je al via een voorlopige aanslag? Trek voor je spaarplan de bedragen die je al betaalt af van je geschatte jaarlast. Controleer ook de bijdrage Zvw. Zo voorkom je dat je hetzelfde bedrag twee keer apart zet.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink">Hoeveel reserveer je bij €5.000 winst per maand?</h2>
            <p className="mt-2">Bij €60.000 jaarwinst in 2027 komt de raming uit op €11.910 inkomstenbelasting en €2.590 bijdrage Zvw. Samen ongeveer €14.500 per jaar, of €1.208 per maand. We gaan uit van recht op zelfstandigenaftrek, zonder startersaftrek of andere inkomsten.</p>
            <p className="mt-2">Betaal je elke maand al €800 via voorlopige aanslagen voor beide bedragen samen? Dan resteert ongeveer €408 per maand. De calculator laat de volledige reserve zien. Verwerk wat je al hebt betaald dus één keer in je eigen planning.</p>
          </section>
          <JaarUitleg />

          <section>
            <h2 className="text-xl font-bold text-ink">Veelgemaakte fouten bij belasting reserveren</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>De btw-ontvangsten als omzet behandelen en uitgeven. Het bedrag voor je aangifte hangt ook af van je aftrekbare voorbelasting.</li>
              <li>Een vast percentage blijven hanteren zonder je reservering opnieuw te berekenen als je winstverwachting verandert.</li>
              <li>Reserveren over je omzet in plaats van over je winst, waardoor je onnodig veel vastzet.</li>
              <li>Geen rekening houden met de voorlopige aanslag: wie die maandelijks betaalt, hoeft daarnaast niet ook nog het volle bedrag te reserveren.</li>
              <li>Het gereserveerde geld op de lopende rekening laten staan, waar het ongemerkt opgaat aan uitgaven.</li>
            </ul>
          </section>

          <section>
            <p className="mt-2">
              Wil je niet alleen weten wat je opzij zet, maar ook wat je daarna echt overhoudt?
              De{" "}
              <Link href="/zzp-netto-inkomen-berekenen" className="font-medium text-petrol-700 underline">
                netto inkomen calculator
              </Link>{" "}
              laat de volledige route van omzet naar netto zien. Twijfel je of je tarief hoog
              genoeg is om je doelinkomen én je belasting te dekken, reken het na met de{" "}
              <Link href="/uurtarief-berekenen" className="font-medium text-petrol-700 underline">
                uurtarief calculator
              </Link>
              . En de btw die je dit kwartaal moet afdragen bereken je snel met de{" "}
              <Link href="/btw-berekenen" className="font-medium text-petrol-700 underline">
                btw calculator
              </Link>
              .
            </p>
            <p className="mt-2">
              Wil je weten hoe de belasting over je winst is opgebouwd? Lees{" "}
              <Link href="/kennisbank/hoeveel-belasting-betaal-je-als-zzper-2026" className="font-medium text-petrol-700 underline">
                hoeveel belasting je als zzp’er in 2026 betaalt
              </Link>.
            </p>
          </section>
        </div>
      }
      faq={faq}
      disclaimerTekst="Indicatie voor het gekozen belastingjaar. Controleer je situatie bij de Belastingdienst of een adviseur, vooral als je meerdere inkomstenbronnen hebt of de AOW-leeftijd bereikt."
    />
  );
}
