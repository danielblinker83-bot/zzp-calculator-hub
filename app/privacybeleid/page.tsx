import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacybeleid",
  description: "Lees hoe BerekenZZP.nl omgaat met privacy. Geen account, geen opslag van invoer. Mogelijk gebruik van cookies bij toekomstige analytics of advertenties.",
  alternates: { canonical: "/privacybeleid" },
};

export default function Page() {
  return (
    <div className="container-page max-w-2xl py-8">
      <Breadcrumbs crumbs={[{ label: "Privacybeleid", href: "/privacybeleid" }]} />
      <h1 className="mt-4 text-3xl font-extrabold">Privacybeleid</h1>
      <div className="mt-6 space-y-5 text-slate-700">
        <p>Bijgewerkt op 21 december 2026</p>

        <section>
          <h2 className="text-xl font-bold text-ink">Kort samengevat</h2>
          <p className="mt-2">BerekenZZP.nl is een website met gratis rekentools. Je hebt geen account nodig en we vragen niet om persoonsgegevens om de tools te gebruiken.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-ink">Welke gegevens verwerken wij?</h2>
          <p className="mt-2">De cijfers en teksten die je invult in de calculators en generators worden alleen in je eigen browser verwerkt. Ze worden niet naar onze servers gestuurd en niet opgeslagen. Na het sluiten van de pagina is je invoer weg.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-ink">Bezoek aan de website</h2>
          <p className="mt-2">Voor inzicht in bezoekersaantallen en paginaweergaven gebruiken we bij activering <a className="underline" href="https://vercel.com/docs/analytics/privacy-policy">Vercel Web Analytics</a>. Vercel gebruikt hiervoor een tijdelijke hash op basis van technische verzoekgegevens, zonder advertentiecookies. De pagina-URL in de meting bevat alleen het vaste pad van een bekende pagina. We verwijderen zoekparameters en fragmenten. De meting blijft uit bij Do Not Track of Global Privacy Control.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-ink">Hoe vaak worden de calculators gebruikt?</h2>
          <p className="mt-2">We tellen hoe vaak een rekenhulp, tekstgenerator of contactoptie op de pagina wordt geladen. Per keer tellen we maximaal één eerste geldige berekening, gegenereerde tekst of klik om te mailen. Een klik vertelt ons niet of je de mail hebt verzonden. Opnieuw openen kan opnieuw meetellen.</p>
          <p className="mt-2">Je browser stuurt alleen een vaste naam en actie naar onze eigen site. We gebruiken hiervoor tijdelijke technische logs bij de hostingprovider. Bij ingeschakelde dagopslag bewaren we per dag alleen totalen per functie en actie, maximaal 90 dagen. De telling bevat geen invoer, uitkomsten, cookies of bezoekersnummer. De telling staat uit bij Do Not Track of Global Privacy Control.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-ink">Cookies</h2>
          <p className="mt-2">Op dit moment plaatsen wij zelf geen tracking- of advertentiecookies. In de toekomst kunnen wij uitgebreidere statistieken of advertenties toevoegen. Daarbij kunnen cookies of vergelijkbare technieken worden gebruikt. Als dat gebeurt, informeren wij je daarover op deze pagina en vragen wij waar nodig om toestemming.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-ink">Hosting</h2>
          <p className="mt-2">Onze hostingprovider kan technische gegevens verwerken die nodig zijn om de website te tonen, zoals IP-adressen in serverlogs. Deze gegevens gebruiken wij niet om je te identificeren.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-ink">Contact</h2>
          <p className="mt-2">Vragen over privacy? Mail naar {SITE.email}.</p>
        </section>
      </div>
    </div>
  );
}
