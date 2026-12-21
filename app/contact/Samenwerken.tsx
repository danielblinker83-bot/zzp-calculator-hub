"use client";

import { SITE } from "@/lib/site";
import { useRekenteller } from "@/components/useRekenteller";

export default function Samenwerken() {
  const tel = useRekenteller("partner", "mailklik");
  return <section id="samenwerken" className="mt-10 rounded-2xl bg-petrol-50 p-5">
    <h2 className="text-xl font-bold">Werk jij ook met zzp’ers?</h2>
    <p className="mt-3">Ben je boekhouder, maak je software of schrijf je voor ondernemers? Vertel welke vraag je steeds van zelfstandigen krijgt. We staan open voor een rekenvoorbeeld uit de praktijk, een inhoudelijke controle of een voorstel voor samenwerking.</p>
    <p className="mt-3">Stuur geen klantgegevens mee. Vermeld het als er een vergoeding tegenover staat. We maken betaalde bijdragen herkenbaar en bepalen zelf de inhoud en uitkomsten.</p>
    <a onClick={tel} href={"mailto:" + SITE.email + "?subject=" + encodeURIComponent("Idee voor samenwerking met BerekenZZP")} className="btn-primary mt-4">Mail je voorstel</a>
  </section>;
}
