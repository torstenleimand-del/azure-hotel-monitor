# Azure-hoteller · prisovervågning

En statisk GitHub Pages-side, som hver dag følger værelsespriserne på de hoteller, Azure har ejet, udviklet eller drevet (Property Week, 2015). Hvert hotel sammenlignes med de nærmeste hoteller af samme type.

| Oprindeligt navn | Hvad der følges i dag |
|---|---|
| Radisson Blu Hotel, Hamburg | Samme |
| Hotel Elb Residence, Hamburg | HI Hotel International Hamburg (samme adresse; der findes ingen OTA-priser lige nu) |
| Hyatt Regency Mainz | Samme |
| Hilton Mainz | Samme |
| Hotel Indigo Berlin – Alexanderplatz | Ingen aktuel prisside; kun markedet omkring vises |
| Holiday Inn Berlin Centre Alexanderplatz | Premier Inn Berlin Alexanderplatz (samme adresse) |
| ONE80° Hostels Berlin | Generator Berlin Alexanderplatz (samme adresse, Otto-Braun-Str. 65) |
| Mercure Hotel Krefeld | Mercure Tagungs- & Landhotel Krefeld |

## Hvad siden viser
- **Over/under marked**: hotellets laveste pris for 1 nat mod medianen for op til 8 nærliggende konkurrenter (±5 % = på niveau). Ankomst om 1, 7, 14, 30, 60 og 90 dage.
- **Trend**: dagens pris mod hotellets eget 30-dages snit for samme ankomstafstand.
- **Ledig kapacitet (tilnærmelse)**: hvor mange konkurrenter der stadig sælger værelser på datoen. Det er *ikke* en belægningsprocent.

## Opbygning
- `scripts/config.mjs` – hoteller, ankomstdage, størrelse og radius for konkurrentsættet
- `scripts/build-compset.mjs` – finder konkurrenter → `data/compset.json` (kører automatisk den 1. i hver måned)
- `scripts/fetch.mjs` – henter priser → `data/latest.json` og `data/history.json`
- `.github/workflows/update.yml` – kører dagligt og committer data
- Datakilde: [Xotelo](https://xotelo.com) (gratis, ingen API-nøgle; priser fra TripAdvisors bookingpartnere)

## Opsætning
1. Settings → Pages → *Deploy from a branch* → `main` / root.
2. Actions → *Opdater hotelpriser* → *Run workflow* for at køre den første gang.

Du kan tilføje et hotel ved at sætte TripAdvisor-nøglen (`g…-d…` fra hotellets TripAdvisor-URL) ind i `config.mjs` og derefter køre workflowet med *Genberegn konkurrentsæt*.
