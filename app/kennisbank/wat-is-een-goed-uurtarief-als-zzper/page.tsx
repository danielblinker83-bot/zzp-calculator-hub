import type { Metadata } from "next";
import Link from "next/link";
import ArtikelLayout, { TocItem } from "@/components/ArtikelLayout";
import { artikelBySlug, artikelMetadata } from "@/lib/kennisbank";

const artikel = artikelBySlug("wat-is-een-goed-uurtarief-als-zzper")!;

export const metadata: Metadata = artikelMetadata(artikel, {
  title: "Wat is een goed uurtarief als zzp'er? | Zo bereken je het",
});

const toc: TocItem[] = [
  { id: "geen-vast-tarief", label: "Er bestaat geen goed uurtarief, wel een berekening" },
  { id: "terugrekenen", label: "Reken terug vanuit je gewenste inkomen" },
  { id: "tabel", label: "Uurtarief bij €48.000 omzet" },
  { id: "declarabele-uren", label: "De valkuil van declarabele uren" },
  { id: "onzichtbare-kosten", label: "Vergeet je onzichtbare kosten niet" },
  { id: "markt", label: "De markt bepaalt de bovengrens" },
  { id: "fouten", label: "Veelgemaakte fouten" },
];

const faq = [
  {
    vraag: "Wat is een gemiddeld uurtarief voor een zzp'er?",
    antwoord:
      "Dat verschilt per vak en opdracht. Kijk bij een vergelijking ook naar voorbereiding, materiaalkosten en reistijd. Een tarief voor een losse afspraak kun je lastig vergelijken met een tarief voor een hele dag werk.",
  },
  {
    vraag: "Hoe bereken ik mijn minimale uurtarief?",
    antwoord:
      "Bepaal welke jaarwinst je nodig hebt voor je netto doel, tel je zakelijke kosten erbij op en deel door je declarabele uren. Bij €48.000 benodigde omzet en 1.200 declarabele uren is dat €40 per uur exclusief btw.",
  },
  {
    vraag: "Is €50 per uur genoeg als zzp'er?",
    antwoord:
      "Dat hangt af van je kosten, je uren en je inkomenswens. Bij €50 per uur en 1.200 declarabele uren haal je een omzet van €60.000. Daar gaan je kosten, je belasting en je reserveringen voor pensioen en arbeidsongeschiktheid nog vanaf. Voor de een is €50 ruim voldoende, voor de ander te weinig; reken het door in plaats van te gokken.",
  },
  {
    vraag: "Moet ik mijn uurtarief inclusief of exclusief btw noemen?",
    antwoord:
      "Bij zakelijke klanten is het gebruikelijk om een prijs exclusief btw te noemen. Geef duidelijk aan wat erbij komt. Laat consumenten vooraf de totale prijs zien, inclusief eventuele btw.",
  },
  {
    vraag: "Hoe vaak moet ik mijn uurtarief verhogen?",
    antwoord:
      "Controleer je tarief bij een nieuw contract, hogere kosten of minder beschikbare uren. Volg voor een aanpassing bij bestaande klanten de afspraken in je overeenkomst.",
  },
];

export default function Page() {
  return (
    <ArtikelLayout
      artikel={artikel}
      intro="Bijna elke beginnende zzp'er stelt deze vraag, en het eerlijke antwoord is: er bestaat geen vast goed tarief. Wel een goede manier om het te berekenen. Zo bepaal je een uurtarief dat je kosten, je belasting en je gewenste inkomen dekt, met een voorbeeld bij €48.000 omzet."
      inhoudsopgave={toc}
      faq={faq}
      disclaimerTekst="De voorbeelden gaan over omzet exclusief btw. Kosten, belasting en eigen reserveringen bepalen je netto inkomen."
    >
      <section id="geen-vast-tarief" className="scroll-mt-20">
        <h2 className="text-xl font-bold text-ink">Er bestaat geen goed uurtarief, wel een goede berekening</h2>
        <p className="mt-2">
          Een tarief dat voor de ene zzp'er ruim is, is voor de ander te laag. Dat komt doordat een
          uurtarief geen kwaliteitsstempel is, maar de uitkomst van een rekensom: hoeveel wil je
          netto overhouden, hoeveel kost je onderneming, hoeveel belasting betaal je, en hoeveel uur
          kun je daadwerkelijk factureren. Wie zijn tarief kopieert van een ander, kopieert diens
          kosten en inkomenswens, niet die van zichzelf. Begin daarom niet bij "wat is normaal", maar
          bij "wat heb ik nodig".
        </p>
      </section>

      <section id="terugrekenen" className="scroll-mt-20">
        <h2 className="text-xl font-bold text-ink">Reken terug vanuit je gewenste inkomen</h2>
        <p className="mt-2">
          Stel dat je per jaar €48.000 omzet nodig hebt om je kosten, belasting en eigen inkomen te dekken. Bij 1.200 declarabele uren is dat €40 per uur exclusief btw. Kun je er maar 960 factureren, dan is €50 nodig voor dezelfde omzet. Met de <Link className="text-petrol-700 underline" href="/uurtarief-berekenen">uurtariefcalculator</Link> bepaal je welk omzetdoel bij jouw netto inkomen past.
        </p>
      </section>

      <section id="tabel" className="scroll-mt-20">
        <h2 className="text-xl font-bold text-ink">Hoeveel moet je per uur vragen voor €48.000 omzet?</h2>
        <table className="mt-3 w-full text-left text-sm">
          <thead><tr><th scope="col">Uren per jaar</th><th scope="col">Gemiddeld per maand</th><th scope="col">Excl. btw</th></tr></thead>
          <tbody>{[800, 960, 1200, 1500].map(uren => <tr key={uren} className="border-t border-slate-200">
            <th className="py-2 text-left font-medium" scope="row">{uren.toLocaleString("nl-NL")}</th>
            <td>{(uren/12).toLocaleString("nl-NL", { maximumFractionDigits: 1 })}</td><td>€{48000/uren}</td>
          </tr>)}</tbody>
        </table>
      </section>

      <section id="declarabele-uren" className="scroll-mt-20">
        <h2 className="text-xl font-bold text-ink">De grootste valkuil: te veel declarabele uren</h2>
        <p className="mt-2">
          Leg vier weken lang je agenda naast je facturen. Heb je 40 uur gewerkt en 26 uur kunnen factureren? Dan is 65% van je tijd declarabel. Reken met die verhouding en houd apart rekening met vrije weken. Kijk ook naar drukke én rustige maanden.
        </p>
      </section>

      <section id="onzichtbare-kosten" className="scroll-mt-20">
        <h2 className="text-xl font-bold text-ink">Vergeet je onzichtbare kosten niet</h2>
        <p className="mt-2">
          Een werknemer krijgt pensioen, doorbetaalde vakantie en doorbetaling bij ziekte van de
          werkgever. Als zzp'er betaal je dat zelf. Een arbeidsongeschiktheidsverzekering of broodfonds
          kost al snel €100 tot €400 per maand, en voor een fatsoenlijk pensioen leg je maandelijks
          een bedrag opzij. Tel die posten mee als kosten, anders lijkt je tarief toereikend terwijl je
          in werkelijkheid je eigen vangnet niet betaalt.
        </p>
      </section>

      <section id="markt" className="scroll-mt-20">
        <h2 className="text-xl font-bold text-ink">De markt bepaalt de bovengrens</h2>
        <p className="mt-2">
          Je berekende tarief is je ondergrens: eronder ga je erop achteruit. Hoeveel je daarboven kunt
          vragen, bepaalt je markt. Vergelijk met wat collega's in jouw vakgebied en regio rekenen, en
          weeg je ervaring en specialisatie mee. Een schaars specialisme rechtvaardigt een hoger tarief
          dan werk dat veel mensen kunnen. Begin dus bij de berekening, en gebruik de markt om te bepalen
          hoeveel ruimte je naar boven hebt.
        </p>
      </section>

      <section id="fouten" className="scroll-mt-20">
        <h2 className="text-xl font-bold text-ink">Veelgemaakte fouten</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Je oude brutosalaris delen door 160 uur en dat je tarief noemen.</li>
          <li>Rekenen met te veel declarabele uren, waardoor je jaardoel onhaalbaar wordt.</li>
          <li>Pensioen, arbeidsongeschiktheid en vakantie vergeten mee te rekenen.</li>
          <li>Het tarief jaren niet aanpassen terwijl kosten en belastingdruk oplopen.</li>
          <li>Klakkeloos het tarief van een ander overnemen zonder je eigen cijfers.</li>
        </ul>
      </section>

      <section>
        <p className="mt-2">
          Reken je eigen ondergrens uit met de{" "}
          <Link href="/uurtarief-berekenen" className="font-medium text-petrol-700 underline">
            uurtarief calculator
          </Link>
          . Kom je uit loondienst en wil je weten welk tarief je oude salaris evenaart, gebruik dan de{" "}
          <Link href="/loondienst-naar-zzp" className="font-medium text-petrol-700 underline">
            van loondienst naar zzp
          </Link>{" "}
          tool. En wil je zien wat een bepaald tarief netto oplevert, kijk dan bij{" "}
          <Link href="/zzp-netto-inkomen-berekenen" className="font-medium text-petrol-700 underline">
            netto inkomen berekenen
          </Link>
          .
        </p>
      </section>
    </ArtikelLayout>
  );
}
