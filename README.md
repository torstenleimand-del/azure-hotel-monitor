# Hotel-prisovervågning

En statisk GitHub Pages-side, som hver dag følger værelsespriserne på nedenstående hoteller. Hvert hotel sammenlignes med de nærmeste steder af samme type.

| Hotel | By | Bemærkning |
|---|---|---|
| Holiday Inn Manchester – City Centre | Manchester | Antaget, da der er flere Holiday Inn i Manchester |
| Radisson Blu Hotel, East Midlands Airport | Castle Donington | |
| Hyatt Regency Mainz | Mainz | |
| Brunfels Hotel (Hyatt Unbound Collection) | Mainz | |
| Radisson Blu Schwarzer Bock | Wiesbaden | |
| Swissôtel Amsterdam | Amsterdam | |
| Hotel International Hamburg | Hamburg | Ingen priser hos bookingsiderne lige nu, så kun markedet omkring vises |
| Liberty Wharf Apartments | St Helier, Jersey | Sammenlignes med lejligheder og hoteller i nærheden |

Alle priser er i EUR, så byerne kan sammenlignes direkte.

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
