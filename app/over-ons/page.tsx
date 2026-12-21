import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Over BerekenZZP en oprichter Daniel Blinker",
  description: "Van personal training in Rotterdam naar rekentools voor zelfstandigen. Lees hoe Daniel Blinker werkt, wat de cijfers betekenen en hoe je een fout meldt.",
  alternates: { canonical: "/over-ons" },
};
const persoon = {
  "@context": "https://schema.org", "@type": "Person", "@id": SITE.url + "/over-ons#daniel",
  name: "Daniel Blinker", url: SITE.url + "/over-ons",
  image: SITE.url + "/kennisbank/uurtarief-indexeren.jpg",
  description: "Ondernemer, personal trainer en oprichter van BerekenZZP.nl.",
  affiliation: { "@id": SITE.url + "/#organization" },
};
const stijl = "font-medium text-petrol-700 underline";

export default function Page() {
  return (
    <div className="container-page max-w-3xl py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(persoon) }} />
      <Breadcrumbs crumbs={[{ label: "Over ons", href: "/over-ons" }]} />
      <h1 id="daniel" className="mt-5 text-3xl font-extrabold sm:text-4xl">Ik ben Daniel Blinker, de ondernemer achter BerekenZZP</h1>
      <div className="mt-5 space-y-5 leading-relaxed text-slate-700">
        <div className="flex flex-col items-start gap-5 rounded-2xl bg-petrol-50 p-5 sm:flex-row sm:items-center">
          <div className="h-40 w-40 shrink-0 overflow-hidden rounded-full ring-4 ring-white sm:h-44 sm:w-44">
            <Image src="/kennisbank/uurtarief-indexeren.jpg" alt="Daniel Blinker in een oudroze overhemd" width={1536} height={864} sizes="480px" className="h-full w-full origin-top scale-[1.4] object-cover object-[98%_center]" />
          </div>
          <p>Als personal trainer en eigenaar van DB Sport in Rotterdam keek ik dagelijks naar de planning. Daar zag ik wie ik die dag zou trainen. Hoeveel ik die dag verdiende, was een andere vraag.</p>
        </div>
        <h2 className="pt-2 text-2xl font-bold text-ink">Wat kost dat halve uur tussen twee klanten?</h2>
        <p>Neem twee trainingen van een uur, voor €75 per training exclusief btw. De eerste begint om negen uur, de tweede om half elf. Om half twaalf heb je €150 omzet gedraaid in tweeënhalf uur. Dat is €60 per gewerkt uur als je die tussentijd ook voor de zaak gebruikt. De huur, je andere kosten en je belasting moeten daar nog vanaf.</p>
        <p>Mijn tip is simpel. Leg je agenda van vorige week naast je facturen. Tel ook de uren die je aan voorbereiding, reizen en administratie besteedde. Deel je omzet exclusief btw door al die uren. Zou je diezelfde opdracht voor dat bedrag opnieuw aannemen?</p>
        <p><Link className={stijl} href="/uurtarief-berekenen">Reken uit welk uurtarief bij jouw agenda past</Link></p>
        <h2 id="werkwijze" className="pt-2 text-2xl font-bold text-ink">Hoe we de cijfers controleren</h2>
        <p>Mijn ervaring ligt bij ondernemen en coachen. Voor belastingregels gebruiken we de openbare informatie van de <a href="https://www.belastingdienst.nl/" className={stijl}>Belastingdienst</a>. Op artikelen zie je wie de tekst verzorgt, de publicatiedatum en bij een wijziging de datum van de update. Bij de rekenhulpen staan de aannames.</p>
        <p>Voorbeelden rekenen we na met vaste testgevallen, ook rond schijfgrenzen. Een raming kan afwijken van je aanslag, bijvoorbeeld door ander inkomen of afronding. Bespreek persoonlijke keuzes met je boekhouder of belastingadviseur.</p>
        <h2 className="pt-2 text-2xl font-bold text-ink">Zie je een fout?</h2>
        <p><Link className={stijl} href="/contact">Stuur de link en een voorbeeld met verzonnen bedragen</Link>. Vermeld het belastingjaar en welke uitkomst je verwacht. Laat persoonsgegevens, klantnamen en aangiftes weg. Bij een correctie kijken we ook naar de uitleg en de voorbeelden die dezelfde berekening gebruiken.</p>
        <p>De tools zijn gratis. Een betaalde samenwerking hoort herkenbaar te zijn en geeft een partner geen invloed op de rekenregels. <Link className={stijl} href="/contact#samenwerken">Meer over samenwerken</Link>.</p>
      </div>
    </div>
  );
}
