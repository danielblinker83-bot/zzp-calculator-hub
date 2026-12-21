import Link from "next/link";

const stijl = "font-medium text-petrol-700 underline";

export default function Belastingjaar({ slug }: { slug: string }) {
  if (slug !== "kilometervergoeding-berekenen") return null;
  return (
    <p className="mt-3 max-w-2xl rounded-xl bg-mist px-4 py-3 text-sm text-slate-700">
      Voor zakelijke ritten met privévervoer mag je in 2026 en 2027 €0,25 per kilometer van je winst aftrekken.
      Gebruik voor je klant het afgesproken factuurtarief. <Link className={stijl} href="/kennisbank/kilometervergoeding-doorberekenen-klant#ritprijs">Bereken je factuurregel met btw</Link>.
    </p>
  );
}
