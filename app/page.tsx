import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { TOOLS, SITE } from "@/lib/site";
import { recenteArtikelen } from "@/lib/kennisbank";
import ToolCard from "@/components/ToolCard";
import FAQ from "@/components/FAQ";
import AdPlaceholderTop from "@/components/AdPlaceholderTop";
import DisclaimerBox from "@/components/DisclaimerBox";

export const metadata: Metadata = {
  title: "Gratis zzp calculators voor btw, uurtarief en netto inkomen",
  description:
    "Bereken gratis je uurtarief, netto inkomen, btw en belastingreserve als zzp’er. Reken met je eigen uren en kosten voor 2026 of 2027. Zonder account.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Gratis zzp calculators | BerekenZZP.nl",
    description: SITE.description,
    url: "/",
  },
};

const faq = [
  { vraag: "Kan ik zonder account rekenen?", antwoord: "Ja, alle tools zijn gratis. Je rekent in je browser. Je bedragen, klantnamen en teksten gaan niet naar onze server." },
  { vraag: "Welk belastingjaar moet ik kiezen?", antwoord: "Doe je in 2027 aangifte over 2026? Kies dan 2026. Maak je een begroting voor komend jaar, kies dan 2027. Voor box 3 gebruik je de stand op 1 januari van het gekozen jaar." },
  { vraag: "Wat kan ik met de uitkomst?", antwoord: "Gebruik de uitkomst om je offerte, tarief of reserve te toetsen. Onze belastingramingen gaan uit van één inkomstenbron en een ondernemer onder de AOW-leeftijd. Bij bijvoorbeeld een baan naast je bedrijf kan je aanslag anders uitvallen." },
];

const vragen = [
  ["Wat blijft er netto over?", "Trek je kosten, belasting en buffer af van je omzet.", "/zzp-netto-inkomen-berekenen"],
  ["Kan mijn tarief omhoog?", "Bereken je indexatie en vergelijk je maandomzet.", "/kennisbank/uurtarief-indexeren#calculator"],
  ["Wat zet ik op de factuur?", "Reken je kilometers om naar een factuurregel met btw.", "/kennisbank/kilometervergoeding-doorberekenen-klant#ritprijs"],
];

export default function HomePage() {
  return (
    <>
      <section className="border-b border-petrol-100 bg-gradient-to-br from-petrol-50 via-white to-amber-50">
        <div className="container-page grid items-center gap-8 py-9 md:grid-cols-[1.2fr_1fr] md:gap-12 md:py-14">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.15em] text-petrol-700">Gratis zzp calculators · Zonder account</p>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.06] sm:text-5xl">Wat houd je écht over van die klus?</h1>
            <p className="mt-4 text-lg leading-relaxed text-slate-700">Je klant betaalt voor een uur. Jij bent ook tijd kwijt aan voorbereiding, reizen en administratie. Reken uit wat je moet vragen voordat je een prijs afspreekt.</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link href="/uurtarief-berekenen" className="btn-primary">Bereken mijn uurtarief</Link>
              <Link href="/btw-berekenen" className="btn-secondary">Btw berekenen</Link>
            </div>
            <p className="mt-4 text-sm"><Link href="#tools" className="font-semibold text-petrol-700 underline">Alle tools bekijken ↓</Link></p>
          </div>
          <aside className="rounded-3xl bg-petrol-800 p-6 text-white shadow-card sm:p-8">
            <h2 className="text-lg font-bold text-white">Eén training van een uur</h2>
            <p className="mt-1 text-sm text-petrol-100">Een voorbeeld uit de praktijk van een trainer</p>
            <dl className="mt-5 space-y-3 text-sm tabular-nums">
              <div className="flex justify-between gap-2"><dt>Factuur exclusief btw</dt><dd>€75,00</dd></div>
              <div className="flex justify-between gap-2"><dt>Training geven</dt><dd>60 min</dd></div>
              <div className="flex justify-between gap-2"><dt>Voorbereiden en afronden</dt><dd>30 min</dd></div>
              <div className="border-t border-white/30 pt-4"><dt>Omzet per gewerkt uur</dt><dd className="mt-1 text-4xl font-bold text-amber-400">€50,00</dd></div>
            </dl>
            <p className="mt-2 text-sm text-petrol-100">Daar gaan je kosten en belasting nog vanaf.</p>
          </aside>
        </div>
      </section>
      <nav className="container-page grid gap-4 pt-7 sm:grid-cols-3" aria-label="Veelgestelde rekenvragen">
        {vragen.map(([vraag, info, href]) => <Link key={href} href={href} className="group rounded-2xl border border-slate-200 p-5 hover:border-petrol-600 hover:bg-petrol-50">
          <span className="font-bold text-petrol-700 group-hover:underline">{vraag} →</span>
          <span className="mt-2 block text-sm text-slate-600">{info}</span>
        </Link>)}
      </nav>
      <AdPlaceholderTop />

      {/* Tools */}
      <section id="tools" className="container-page py-12" aria-labelledby="tools-titel">
        <h2 id="tools-titel" className="text-2xl font-bold">Alle rekentools en voorbeeldteksten</h2>
        <p className="mt-1 text-slate-600">Kies een calculator of generator en zie direct je resultaat.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TOOLS.map((t) => (
            <ToolCard key={t.slug} tool={t} />
          ))}
        </div>
      </section>

      <section className="bg-mist">
        <div className="container-page grid items-center gap-6 py-9 sm:grid-cols-[180px_1fr]">
          <div className="h-40 w-40 shrink-0 overflow-hidden rounded-full ring-4 ring-white sm:h-44 sm:w-44">
            <Image src="/kennisbank/uurtarief-indexeren.jpg" alt="Daniel Blinker in een oudroze overhemd" width={1536} height={864} sizes="480px" className="h-full w-full origin-top scale-[1.4] object-cover object-[98%_center]" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">Waarom ik BerekenZZP ben begonnen</h2>
            <p className="my-3 leading-relaxed text-slate-700">Ik ben Daniel Blinker. Bij DB Sport in Rotterdam kon ik precies zien hoeveel trainingen er in mijn agenda stonden. Wat je daar niet aan ziet? Hoeveel tijd er tussen twee afspraken zit en wat je aan het einde van de maand overhoudt. Daarom begin ik hier bij je eigen cijfers.</p>
            <Link href="/over-ons" className="font-semibold text-petrol-700 underline">Meer over mij en de berekeningen →</Link>
          </div>
        </div>
      </section>
      <section className="container-page border-b border-slate-200 py-8" aria-labelledby="blogs-titel">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="blogs-titel" className="text-2xl font-bold">Nieuwste blogs voor zzp’ers</h2>
          <Link href="/kennisbank" className="inline-flex min-h-11 items-center text-sm font-semibold text-petrol-700 underline">Alle blogs bekijken →</Link>
        </div>
        <p className="mt-1 text-slate-600">Praktische uitleg, rekenvoorbeelden en tips bij de calculators.</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {recenteArtikelen(undefined, 2).map((artikel) => (
            <Link key={artikel.slug} href={`/kennisbank/${artikel.slug}`}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:border-petrol-300 hover:shadow-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-petrol-700">
              {artikel.afbeelding && (
                <Image src={artikel.afbeelding} alt={artikel.afbeeldingAlt ?? artikel.title}
                  width={artikel.afbeeldingBreedte ?? 1672} height={artikel.afbeeldingHoogte ?? 941}
                  sizes="(max-width: 640px) calc(100vw - 32px), 480px"
                  className="h-auto w-full" />
              )}
              <div className="p-5">
              <p className="text-xs text-slate-500"><time dateTime={artikel.datum}>{new Date(artikel.datum).toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" })}</time> · {artikel.leestijd} min lezen</p>
              <h3 className="mt-2 text-lg font-bold text-ink">{artikel.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{artikel.description}</p>
              <span className="mt-3 inline-block text-sm font-semibold text-petrol-700">Lees artikel →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="container-page py-12">
        <div className="max-w-2xl"><FAQ items={faq} /></div>
        <div className="mt-8 max-w-2xl">
          <DisclaimerBox>
            De tools op deze site geven een algemene indicatie en zijn geen financieel, juridisch of fiscaal advies. Controleer altijd je eigen situatie. Voor persoonlijk belastingadvies kun je contact opnemen met een boekhouder of belastingadviseur.
          </DisclaimerBox>
        </div>
      </section>
    </>
  );
}
