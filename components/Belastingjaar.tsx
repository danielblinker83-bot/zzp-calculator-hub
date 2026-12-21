import Link from "next/link";

const stijl = "font-medium text-petrol-700 underline";
const box3 = "https://www.belastingdienst.nl/wps/wcm/connect/nl/box-3/content/berekening-box-3-inkomen-2027";

export default function Belastingjaar({ slug }: { slug: string }) {
  const inkomen = ["belasting-reserveren-zzp", "loondienst-naar-zzp", "uurtarief-berekenen", "zzp-netto-inkomen-berekenen"].includes(slug);
  if (!inkomen && slug !== "box-3-berekenen-zzp" && slug !== "kilometervergoeding-berekenen") return null;
  return (
    <p className="mt-3 max-w-2xl rounded-xl bg-mist px-4 py-3 text-sm text-slate-700">
      {inkomen ? <>
        <strong>Je rekent met 2026.</strong> Maak je een begroting voor 2027? De zelfstandigenaftrek en belastingschijven veranderen. Bekijk <Link className={stijl} href="/belasting-reserveren-zzp#begroting-2027">wat je voor 2027 moet aanpassen</Link>.
      </> : slug === "box-3-berekenen-zzp" ? <>
        <strong>Deze tool rekent met 1 januari 2026.</strong> Voor de peildatum 1 januari 2027 gebruik je de <a className={stijl} href={box3}>box 3-berekening voor de voorlopige aanslag 2027</a>.
      </> : <>
        <strong>Het standaardbedrag geldt voor de fiscale aftrek in 2026.</strong> Factureer je een rit in 2027? Vul het tarief uit je offerte in en controleer <Link className={stijl} href="/kennisbank/kilometervergoeding-doorberekenen-klant#btw">of de btw erbij komt</Link>.
      </>}
    </p>
  );
}
