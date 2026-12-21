const link = "font-medium text-petrol-700 underline";

export default function JaarUitleg() {
  return (
    <section>
      <h2 className="text-xl font-bold text-ink">Wat verandert er voor zzp’ers in 2027?</h2>
      <p className="mt-2">Wie in 2027 voor de gewone startersaftrek in aanmerking komt, heeft nog €10 extra aftrek. Dat verschil merk je in je belastbare winst. Hoeveel je uiteindelijk betaalt, hangt ook af van de schijven en je heffingskortingen.</p>
      <table className="mt-4 w-full text-left text-sm tabular-nums">
        <caption className="pb-2 text-left">Voor ondernemers die het hele jaar onder de AOW-leeftijd blijven</caption>
        <thead><tr><th scope="col" className="py-2">Onderdeel</th><th scope="col" className="text-right">2026</th><th scope="col" className="text-right">2027</th></tr></thead>
        <tbody>
          {[
            ["Zelfstandigenaftrek", "€1.200", "€900"],
            ["Gewone startersaftrek", "€2.123", "€10"],
            ["Mkb-winstvrijstelling", "12,7%", "12,7%"],
            ["Bijdrage Zvw", "4,85%", "5,02%"],
            ["Maximaal bijdrage-inkomen", "€79.409", "€82.543"],
          ].map(([label, vorig, nieuw]) => (
            <tr key={label} className="border-t border-slate-200">
              <th className="py-2 pr-1 font-medium" scope="row">{label}</th>
              <td className="pl-1 text-right">{vorig}</td><td className="pl-1 text-right">{nieuw}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3">In 2027 geldt in box 1 tot en met €39.337 een tarief van 35,84%. Over het volgende deel tot en met €80.819 betaal je 38,02%. Daarboven geldt 49,50%. De berekening voor 2027 houdt rekening met de beperking van het aftrekvoordeel in de hoogste schijf.</p>
      <p className="mt-3">Het model gaat uit van één inkomstenbron en rekent zonder partnerverdeling, andere aftrekposten, verliesverrekening of aanvullende heffingskortingen. Ga voor de ondernemersaftrek na of je aan alle voorwaarden voldoet. Bij winst uit onderneming is de basis voor de arbeidskorting de winst vóór ondernemersaftrek en mkb-winstvrijstelling.</p>
      <details className="mt-3 text-sm">
        <summary className="cursor-pointer font-semibold text-ink">Controleer de bronnen voor 2027 bij de Belastingdienst</summary>
        <ul className="mt-2 space-y-2">
          <li><a className={link} href="https://www.belastingdienst.nl/wps/wcm/connect/nl/voorlopige-aanslag/content/voorlopige-aanslag-tarieven-en-heffingskortingen">Schijven en heffingskortingen</a></li>
          <li><a className={link} href="https://www.belastingdienst.nl/wps/wcm/connect/fisin/fisin2027/ondernemersaftrek_en_investeringsaftrek">Ondernemersaftrek en mkb-winstvrijstelling</a></li>
          <li><a className={link} href="https://www.belastingdienst.nl/wps/wcm/connect/fisin/fisin2027/inkomensafhankelijke_bijdrage_zorgverzekeringswet">Inkomensafhankelijke bijdrage Zvw</a></li>
          <li><a className={link} href="https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/heffingskortingen/arbeidskorting/inkomen_uit_werk">Wat telt mee als arbeidsinkomen?</a></li>
        </ul>
      </details>
    </section>
  );
}
