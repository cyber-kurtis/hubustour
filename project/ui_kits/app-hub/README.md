# USTOUR App Hub — UI kit

The internal **App Hub**: a mobile-first, installable PWA that gathers every USTOUR web app on one launcher screen. Tapping a tile opens that app in an in-frame view.

## Files
- `index.html` — interactive prototype. Mounts the whole flow.
- `data.js` — the app catalog (`window.HUB_APPS`): Tour Builder, Calculator, Tailor-made, Proforma, RLPI, Studio, plus OzUSTOUR and NaviGuide (coming soon).
- `chrome.jsx` — `StatusBar`, `HubHeader` (navy hero + search), `BottomNav`.
- `home.jsx` — `HubHome`: recents scroller + grouped app grids + search results.
- `appframe.jsx` — `AppFrame`: launch splash → lightweight in-app shell.

## Flow demonstrated
1. **Launcher** — navy hero with greeting, live-status pill, search; recents scroller; apps grouped into Operations / Content & media / Coming soon.
2. **Search** — filters the catalog into a result list (`AppCard`s).
3. **Open app** — tile → branded launch splash → a simple, plausible app shell with a back button to the hub. Coming-soon apps open a teaser screen instead.
4. **Bottom nav** — Hub / Activity / You.

## Built from
DS components via `window.USTOURDesignSystem_6a98ac`: `AppTile`, `AppCard`, `SectionHeader`, `Button`, `IconButton`, `SearchField`, `Avatar`, `Badge`, `Icon`, `Logo`. Icons require the Lucide UMD (loaded from CDN in `index.html`).

This is a recreation/spec of the hub, not production code — the in-app shells are representative placeholders.
