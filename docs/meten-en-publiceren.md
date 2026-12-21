# Bezoek, gebruik en inkomsten

Stand 21 december 2026. Maak bij elke rapportage duidelijk om welke bron en welke datums het gaat.

## Hoe de cijfers tot stand komen

| Bron | Maatstaf | Beperking |
| --- | --- | --- |
| Search Console | Klikken en vertoningen per pagina uit Google Zoeken | Geen telling van alle bezoekers. Controleer de sitegrafiek, zoektype en periode. Tel de zichtbare zoekwoorden niet op als totaal. |
| Vercel Web Analytics | Bezoekers en paginaweergaven op het hoofddomein na activering | Eigen dashboard. Niet gelijk aan het aantal CDN-verzoeken. Blokkering en privacykeuzes kunnen de telling beperken. |
| Rekenteller | Een geladen onderdeel en de eerste geldige actie per keer dat het onderdeel wordt geladen | Geen unieke personen. Een onderdeel kan onder de vouw staan. Heropenen kan opnieuw tellen. |
| Mail | Alleen een gegenereerd concept of een klik naar het e-mailprogramma | Een klik bevestigt geen verzending of ontvangst. |
| Boekhouding of partnerrapport | Werkelijk goedgekeurde aanvragen en ontvangen betalingen | Een doorverwijzing is nog geen betaalde aanvraag. |

## Bezoekers controleren

In [het juiste project](https://vercel.com/danielblinkers-projects/zzp-calculator-hub/analytics) kan de eigenaar Web Analytics inschakelen. De Next.js-integratie zit in de bovenste layout. Alleen op www.berekenzzp.nl en buiten Do Not Track en Global Privacy Control wordt de component geladen. De filter laat alleen paginaweergaven op bekende publieke paden door en verwijdert query en fragment uit de bezochte URL. Na inschakeling is een productiepublicatie nodig. Controleer de eerste paginaweergave en het datumbereik in het dashboard. Zie de [installatie](https://vercel.com/docs/analytics/quickstart), [privacy-informatie](https://vercel.com/docs/analytics/privacy-policy) en [gebruikslimieten](https://vercel.com/docs/analytics/limits-and-pricing).

## Gebruiksstatistiek

De server accepteert alleen vaste acties en toolnamen vanaf de eigen site. Bij uitgeschakelde dagopslag verschijnen die codes in de tijdelijke hostinglogs. Er worden geen klantnamen, berekeningen of uitkomsten doorgestuurd. De server verwerkt wel de normale technische verzoekgegevens. Een geopend onderdeel en een eerste actie kunnen rond middernacht in verschillende dagen vallen. Controleer bij onverwachte pieken op bots, dubbele bezoeken en ontbrekende logs.

De optionele opslag staat uit. Kies vóór activering een geschikte Europese locatie, controleer kosten en afspraken met de verwerker en beperk misbruik op de host. Gebruik een aparte database. Alleen de server krijgt `UPSTASH_REDIS_REST_URL` en `UPSTASH_REDIS_REST_TOKEN`. Zet `BZZP_DAGTOTALEN=aan` uitsluitend in productie. In [één transactie](https://upstash.com/docs/redis/features/restapi) worden een dagteller verhoogd en de vervaltermijn bijgewerkt. Bij een fout geeft de server 503 en noteert de vaste code in het log. Er volgt geen automatische tweede poging. Controleer dekking vóór interpretatie. Bij een storing blijft rekenen mogelijk.

Houd de aparte alleen-lezen sleutel `UPSTASH_REDIS_REST_READ_ONLY_TOKEN` buiten de website. Draai lokaal met de URL en deze sleutel `node scripts/rapport.mjs 28`. Dit toont 28 volledige dagen in de tijdzone Europe/Amsterdam. Vergelijk per hulpmiddel de eerste actie met openingen in dezelfde periode. Ontbrekende dagen zijn onbekend. Tel logs en dagtotalen niet dubbel. Dashboardcijfers, Search Console en deze actietellingen kunnen niet tot een individueel bezoek worden gekoppeld.

## Advertenties blijven uit

1. Controleer eerst of de hosting commercieel gebruik toestaat. Sluit geen contract of betaald pakket af zonder Daniel.
2. Bij een eigen AdSense-account kan de uitgever na controle uitsluitend het eigen nummer in de vorm `pub-` met zestien cijfers als `BZZP_ADSENSE_PUBLISHER` instellen. Herbouw de site. Controleer de verificatiemeta en de exacte regel in /ads.txt tegen de tekst uit het account. Zonder nummer is de status 404 op die route bewust en ontbreekt de tag.
3. Vraag een beoordeling aan in het account van de eigenaar. De verificatiecode toont geen advertenties. Controleer het privacybeleid en de toestemming per regio. Voor gepersonaliseerde advertenties in de EER is een door Google gecertificeerd toestemmingsplatform nodig. Test ook weigeren en intrekken.
4. Houd advertenties weg van invoer, kopieer- en rekenknoppen. Hercontroleer mobiel op verspringen van de inhoud. Gebruik na goedkeuring eerst één positie onder een afgerond artikel en meet de werkelijke opbrengst en het gebruik.

[AdSense-verificatie](https://support.google.com/adsense/answer/7584263?hl=nl) · [ads.txt](https://support.google.com/adsense/answer/12171612?hl=nl) · [toestemming](https://support.google.com/adsense/answer/13554116?hl=nl) · [partnerplan](partners.md)
