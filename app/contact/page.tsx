import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import Samenwerken from "./Samenwerken";
import ContactForm from "./ContactForm";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Vragen, feedback of een idee voor een nieuwe calculator? Neem contact op met BerekenZZP.nl.",
  alternates: { canonical: "/contact" },
};

export default function Page() {
  return (
    <div className="container-page max-w-2xl py-8">
      <Breadcrumbs crumbs={[{ label: "Contact", href: "/contact" }]} />
      <h1 className="mt-4 text-3xl font-extrabold">Contact</h1>
      <p className="mt-3 text-slate-600">
        Heb je een vraag, feedback of een idee voor een nieuwe calculator? Het formulier opent een concept in je eigen mailprogramma. Je kunt ook rechtstreeks mailen naar <a href={"mailto:" + SITE.email} className="underline">{SITE.email}</a>. Deel geen belastingaangifte of persoonsgegevens van klanten.
      </p>
      <div className="mt-6"><ContactForm /></div>
      <Samenwerken />
    </div>
  );
}
