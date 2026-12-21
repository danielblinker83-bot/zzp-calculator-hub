import type { Jaar } from "@/lib/calc/jaar";

export default function JaarKeuze({ jaar, kies, vermogen = false }: {
  jaar: Jaar;
  kies: (jaar: Jaar) => void;
  vermogen?: boolean;
}) {
  return (
    <fieldset className="mb-5">
      <legend className="mb-2 text-sm font-bold text-ink">{vermogen ? "Peildatum" : "Belastingjaar"}</legend>
      <div className="flex flex-wrap gap-2">
        {([2026, 2027] as const).map(j => (
          <button type="button" className={j === jaar ? "btn-primary" : "btn-secondary"}
            key={j} aria-pressed={jaar === j} onClick={() => kies(j)}>
            {vermogen ? "1 januari " : ""}{j}
          </button>
        ))}
      </div>
      {vermogen ? (
        <p className="mt-2 text-sm">Neem de stand op 1 januari {jaar}. De percentages voor banktegoeden en schulden zijn voorlopig.</p>
      ) : jaar === 2027 ? (
        <p className="mt-2 text-sm">Schatting voor 2027. De zelfstandigenaftrek bedraagt €900 en de gewone startersaftrek €10 als je aan de voorwaarden voldoet.</p>
      ) : (
        <p className="mt-2 text-sm">Schatting voor 2026. De zelfstandigenaftrek is €1.200 en de gewone startersaftrek €2.123 als je aan de voorwaarden voldoet.</p>
      )}
    </fieldset>
  );
}
