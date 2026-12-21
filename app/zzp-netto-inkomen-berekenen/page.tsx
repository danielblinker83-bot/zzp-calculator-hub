import JaarUitleg from "@/components/JaarUitleg";
import type { Metadata } from "next";
import Link from "next/link";
import CalculatorLayout from "@/components/CalculatorLayout";
import NettoCalculator from "./NettoCalculator";

export const metadata: Metadata = {
  title: "Bruto netto zzp berekenen voor 2026 en 2027",
  description: "Van omzet naar netto inkomen als zzp’er. Reken met je eigen kosten, inkomstenbelasting, Zvw en buffer. Kies 2026 of 2027.",
  alternates: { canonical: "/zzp-netto-inkomen-berekenen" },
  openGraph: {
    title: "Bruto netto zzp berekenen voor 2026 en 2027",
    description: "Van omzet naar netto inkomen als zzp’er. Reken met je eigen kosten, inkomstenbelasting, Zvw en buffer. Kies 2026 of 2027.",
    url: "/zzp-netto-inkomen-berekenen",
  },
};

const faq = [
  {
    vraag: "Hoe bereken ik als zzp'er mijn netto inkomen uit mijn omzet?",
    antwoord:
      "Trek eerst je zakelijke kosten van je omzet af: dat is je winst. Over die winst betaal je inkomstenbelasting (na zelfstandigenaftrek, mkb-winstvrijstelling en heffingskortingen) en de bijdrage Zvw. Wat overblijft is je netto inkomen. Deze calculator doet die hele berekening met de tarieven van 2026.",
  },
  {
    vraag: "Wat is het verschil tussen bruto-netto in loondienst en als zzp'er?",
    antwoord:
      "In loondienst houdt je werkgever loonheffing in op een vast brutosalaris; wat op je rekening komt is netto. Als zzp'er bestaat een brutosalaris niet: je hebt omzet, daar gaan kosten vanaf, en over de winst betaal je zelf inkomstenbelasting en Zvw-bijdrage via de aangifte. Niemand houdt iets voor je in, dus je moet zelf reserveren.",
  },
  {
    vraag: "Hoeveel houd ik netto over van €5.000 omzet per maand?",
    antwoord:
      "Bij €500 zakelijke kosten houd je €4.500 winst per maand over. Met de aannames uit het voorbeeld voor 2027 resteert na inkomstenbelasting en Zvw ongeveer €3.540 per maand, vóór je eigen buffer en voorzieningen.",
  },
  {
    vraag: "Moet ik omzet inclusief of exclusief btw invullen?",
    antwoord:
      "Vul omzet exclusief btw in. Neem bij de zakelijke kosten de btw alleen mee voor zover je die niet kunt aftrekken en de uitgave zelf zakelijk aftrekbaar is.",
  },
  {
    vraag: "Waarom is de uitkomst een indicatie en geen exact bedrag?",
    antwoord:
      "Het model gaat uit van ondernemingswinst als enige inkomen. Denk bij afwijkingen aan loon naast je bedrijf, aftrek voor de eigen woning, verliesverrekening of andere heffingskortingen.",
  },
  {
    vraag: "Wat is de bijdrage Zvw en waarom betaal ik die als zzp'er zelf?",
    antwoord:
      "Als ondernemer betaal je doorgaans via een aanslag een inkomensafhankelijke bijdrage voor de Zorgverzekeringswet. Het percentage is 4,85% in 2026 en 5,02% in 2027 tot het maximum. Je premie bij je zorgverzekeraar betaal je daarnaast zelf.",
  },
  {
    vraag: "Wat valt er onder zakelijke kosten?",
    antwoord:
      "Gebruik de aftrekbare zakelijke kosten uit je administratie. Bij gemengde uitgaven neem je het zakelijke deel mee. Voor sommige kosten gelden beperkingen, en investeringen kunnen via afschrijving over meerdere jaren worden verdeeld.",
  },
  {
    vraag: "Hoeveel moet ik reserveren voor pensioen en arbeidsongeschiktheid?",
    antwoord:
      "Dat is persoonlijk en staat los van de belastingberekening. Veel zzp'ers zetten hiervoor een vast maandbedrag opzij, bijvoorbeeld via een lijfrente of arbeidsongeschiktheidsverzekering. Vul dat bedrag in bij het veld verzekering of pensioen, dan wordt het van je netto indicatie afgetrokken.",
  },
];

export default function Page() {
  return (
    <CalculatorLayout
      slug="zzp-netto-inkomen-berekenen"
      h1="Bruto netto berekenen als zzp'er"
      intro="Je factuur is betaald. Wat kun je nu naar privé overmaken? Vul je omzet exclusief btw en je kosten in. De calculator schat je inkomstenbelasting en bijdrage Zvw en laat zien wat je per maand overhoudt na je eigen buffer en voorzieningen."
      tool={<NettoCalculator />}
      uitleg={
        <div className="space-y-6 text-slate-600">
          <p>
            Wil je de uitkomst stap voor stap begrijpen? Lees de{" "}
            <Link href="/kennisbank/hoeveel-belasting-betaal-je-als-zzper-2026" className="font-medium text-petrol-700 underline">
              uitleg over belasting voor zzp’ers in 2026
            </Link>.
          </p>
          <p>
            Twijfel je welke bedragen je moet invullen? Lees hoe je{" "}
            <Link href="/kennisbank/omzet-winst-banksaldo" className="font-medium text-petrol-700 underline">
              omzet, winst en banksaldo uit elkaar houdt
            </Link>.
          </p>
          <section>
            <h2 className="text-xl font-bold text-ink">Wat houd je over van €5.000 omzet per maand?</h2>
            <p className="mt-2">Je factureert €5.000 exclusief btw en hebt €500 aan kosten. Je maandwinst is €4.500. Op jaarbasis wordt dat €54.000. In 2027 komt de raming voor inkomstenbelasting en Zvw samen uit op €11.523 per jaar als je recht hebt op zelfstandigenaftrek en geen startersaftrek toepast.</p>
            <p className="mt-2">Je houdt dan ongeveer €3.540 per maand over. Zet je maandelijks €250 opzij voor pensioen en €200 voor mindere maanden, dan heb je ongeveer €3.090 beschikbaar. Je persoonlijke zorgpremie en privélasten gaan daar nog vanaf.</p>
          </section>
          <JaarUitleg />

          <section>
            <h2 className="text-xl font-bold text-ink">Veelgemaakte fouten bij bruto-netto rekenen als zzp'er</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>De omzet inclusief btw als inkomen zien. De btw is van de Belastingdienst en gaat er bij de kwartaalaangifte weer af.</li>
              <li>Vergeten dat je zelf moet reserveren. De aanslag komt pas na de aangifte, soms anderhalf jaar na het verdiende geld.</li>
              <li>Het netto bedrag van een loondienstbaan een op een vergelijken met winst. Als zzp'er betaal je zelf verzekeringen en pensioen die een werkgever normaal (deels) draagt.</li>
              <li>Het hoogste schijftarief over de hele winst rekenen. Elk tarief geldt alleen voor het deel in die schijf.</li>
              <li>De zelfstandigenaftrek meerekenen zonder aan het urencriterium van 1.225 uur te voldoen.</li>
            </ul>
          </section>

          <section>
            <p className="mt-2">
              Wil je andersom rekenen, dus vanuit een gewenst netto inkomen naar het tarief dat je
              daarvoor moet vragen? Gebruik dan de{" "}
              <Link href="/uurtarief-berekenen" className="font-medium text-petrol-700 underline">
                uurtarief calculator
              </Link>
              . Weet je je winst en wil je vooral weten hoeveel je maandelijks opzij moet zetten
              voor de aanslag, dan is{" "}
              <Link href="/belasting-reserveren-zzp" className="font-medium text-petrol-700 underline">
                belasting reserveren
              </Link>{" "}
              de handigste tool. En check met de{" "}
              <Link href="/btw-berekenen" className="font-medium text-petrol-700 underline">
                btw calculator
              </Link>{" "}
              welk deel van je facturen btw is die je moet afdragen.
            </p>
          </section>
        </div>
      }
      faq={faq}
      disclaimerTekst="Indicatie voor het gekozen belastingjaar. Controleer je situatie bij de Belastingdienst of een adviseur, vooral als je meerdere inkomstenbronnen hebt of de AOW-leeftijd bereikt."
    />
  );
}
