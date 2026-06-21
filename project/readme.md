# USTOUR Design System

Brand + UI foundations for **USTOUR** — a Balkan-focused incoming travel agency (DMC). This system exists to build USTOUR's **internal App Hub**: a single, installable PWA launcher that gathers all of USTOUR's web apps in one place. Tap a tile, open the app.

**The app catalog (confirmed):**

| App | Status | What it does |
|---|---|---|
| Tour Builder | Live | Build day-by-day tour programs |
| Calculator | Live | Tour cost calculation |
| Tailor-made | Live | Custom tour kit editor |
| Proforma | Live | Proforma invoices |
| RLPI | Live | Rooming list + proforma invoice |
| Studio | Live | Instagram post creator |
| OzUSTOUR | Coming soon | Own-group operations tracking |
| NaviGuide | Coming soon | Hotel & restaurant navigation + comms for guides |

> This is **not** the public marketing site (that lives elsewhere). It is the home screen for the team's internal tools — a phone home-screen of app icons, polished and fast.

**Tagline:** _Welcome Home._

## Sources & provenance
- **Brand assets** (provided, now in `assets/`): `logo-ustour-color.png`, `logo-ustour-white.png`, the globe mark on orange (`icon-mark-orange.png`, was `icon-192.png`) and navy (`icon-mark-blue.png`, was `icon-192-white.png`).
- **`assets/kurtis-code-logo.png`** — *Kurtis Code* is the external developer/vendor ("Custom Solutions for Your Workflows") building these apps. Not a USTOUR brand asset; kept for attribution only — do **not** use in USTOUR UI.
- No codebase, Figma file, or slide deck was provided. Colors were sampled from the logos and confirmed by the brand owner: **orange `#FF6B1A`, navy `#004090`**. Brand typeface confirmed: **Montserrat** (all weights).

---

## Content fundamentals — how USTOUR writes

The hub is an internal tool, so copy is **warm but efficient** — never salesy, never corporate.

- **Voice:** friendly, hospitable, calm. The brand greets ("Welcome home, Mira"), it doesn't announce. Think a good concierge: brief, kind, competent.
- **Person:** address the user as **you**; the product is invisible (no "we"). Greetings use the person's first name.
- **Casing:** **Sentence case** everywhere — buttons, titles, menus ("New itinerary", not "New Itinerary"). UPPERCASE is reserved for tiny **eyebrow labels** only (e.g. `OPERATIONS`), tracked wide.
- **Length:** ruthless. App tiles get a 1–2 word label ("Proforma", "Cost Calc"); cards get one short descriptive line ("Build day-by-day Balkan tours"). No marketing sentences.
- **Tone of microcopy:** plain and reassuring — "All systems live", "Opened 2h ago", "No apps match that." Avoid jargon and exclamation marks.
- **Numbers & codes:** real and specific — `€ 1.480,00` (European format), `UST-2026-0417`, `SPU → DBV` (airport codes). Money and counts use **tabular mono** figures.
- **Emoji:** **none.** The brand expresses warmth through color, the globe mark, and the "Welcome Home" line — not emoji.
- **Place names:** lean into the region — Split, Dubrovnik, Kotor, Mostar, Plitvice, Sarajevo, Belgrade. It signals the DMC's expertise.

---

## Visual foundations

**Overall vibe:** premium, Linear-clean. Generous whitespace, clear hierarchy, soft depth, no clutter. The page's only job is to look polished and route fast.

- **Color:** two anchors — **navy `#004090`** (structure, trust, dark hero surfaces) and **orange `#FF6B1A`** (the single action/accent color). Neutrals are a **cool slate** ramp that leans subtly navy. App-icon chips use a curated 8-tone gradient set (orange, navy, sky, teal, green, amber, violet, slate) so a dense grid stays legible and lively without going rainbow. Backgrounds are flat/near-flat; the only gradients are (a) the navy hero and (b) the small app-icon chips.
- **Typography:** **Montserrat** — the confirmed brand typeface, used at all weights: 800 for display/greeting, 700 headings, 600 titles/labels, 400 body. **JetBrains Mono** for money, codes and tabular figures. Display is tightly tracked (`-0.03em`); eyebrows are uppercase and widely tracked (`0.12em`).
- **Backgrounds:** no photography or illustration in the chrome. App background is `--surface-page` (near-white slate). The hero is a deep navy gradient with a 30px rounded bottom. No textures, no patterns, no noise.
- **Cards:** white surface, **1px hairline border** (`--border-subtle`) + a **soft, navy-tinted shadow** (`--shadow-sm/md`). Radius is generous — `--radius-lg` (20px) for tiles/cards, `--radius-xl` (26px) for sheets, `pill` for buttons, search and badges. Corners are friendly, never sharp.
- **Elevation:** shadows are soft and cool (navy-tinted, never neutral black). Primary/orange actions add a subtle **orange glow** (`--shadow-primary`). Inputs use a faint inset.
- **Animation:** quick and physical, never showy. `--ease-out` (default), `--ease-spring` for app tiles/icon pops, `--dur-fast 120ms` to `--dur-slow 320ms`. App tiles **lift** on hover and **scale down to ~0.94** on press. Launch uses a spring pop + a small spinner. Respect `prefers-reduced-motion`.
- **Hover states:** buttons darken one step (orange→`--orange-600`); ghost/icon buttons fill with `--surface-sunken`; tiles lift `-3px` and deepen their shadow; links shift to orange.
- **Press states:** `transform: scale()` down (buttons 0.97, icon buttons 0.92, tiles 0.94) + the darkest color step.
- **Borders & hairlines:** 1px, `--border-subtle` (lightest) for cards, `--border-default` for inputs, `--border-strong` on hover. On navy, borders are `rgba(255,255,255,0.12)`.
- **Transparency & blur:** used sparingly — translucent white chips on the navy hero (`rgba(255,255,255,0.10)`), the notification dot ring. No glassmorphism/heavy blur.
- **Focus:** 3px orange focus ring at low opacity (`--focus-ring`), 2px offset — visible but on-brand.
- **Imagery color vibe (when used):** warm, sunlit Adriatic — but imagery is **not** part of the hub chrome; it belongs inside individual apps (Content Studio).
- **Layout rules:** mobile-first, single column, capped at `--app-max-w` (480px) and centered on larger screens with a navy backdrop. Page gutter `--app-pad-x` (20px). Min hit target 44px. Hero + search are fixed-feeling at top; content scrolls beneath; bottom nav is pinned.

---

## Iconography

- **System:** **[Lucide](https://lucide.dev)** — thin **2px** strokes, rounded line joins. Chosen as the closest match to the network-node globe mark (a line/mesh aesthetic). *Substitution flag: USTOUR ships no proprietary icon set, so Lucide is the standard; swap later if a bespoke set arrives.*
- **Delivery:** loaded from CDN (`<script src="https://unpkg.com/lucide@latest"></script>`). The `Icon` component renders any Lucide glyph by name (`<Icon name="map" />`) by reading `window.lucide`. No icons are bundled into the system.
- **In app tiles:** a single white Lucide glyph centered on a gradient chip. The canonical mapping: `map` (Tour Builder), `calculator` (Calculator), `sliders-horizontal` (Tailor-made), `file-text` (Proforma), `list-checks` (RLPI), `aperture` (Studio — Lucide removed brand icons, so no `instagram` glyph exists), `radar` (OzUSTOUR), `navigation` (NaviGuide).
- **Emoji:** never used as iconography.
- **Unicode:** the arrow `→` is allowed inline in copy (routes, "SPU → DBV"); otherwise use Lucide.
- **Brand marks:** the globe **mark** (`assets/icon-mark-*`) is the app icon / favicon / PWA tile — it is artwork, not an icon-system glyph; never recolor its mesh. Full **wordmark** (`assets/logo-ustour-*`) for headers: color on light, white on navy.

---

## Index / manifest

**Root**
- `styles.css` — global entry (import this one file). `@import`s everything below.
- `tokens/` — `fonts.css`, `colors.css`, `typography.css`, `spacing.css` (spacing/radius/shadow/motion/layout), `base.css` (reset + element defaults).
- `assets/` — logos, globe marks, Kurtis Code attribution logo.
- `foundations/` — 18 specimen cards (Colors, Type, Spacing, Brand) shown in the Design System tab.
- `SKILL.md` — Agent-Skill wrapper for use in Claude Code.

**Components** — `window.USTOURDesignSystem_6a98ac` *(run `check_design_system` to confirm the namespace)*
- `components/core/` — `Button`, `IconButton`, `Badge`, `Avatar`, `Icon`
- `components/forms/` — `SearchField`
- `components/launcher/` — `AppTile`, `AppCard`, `SectionHeader`
- `components/brand/` — `Logo`
- Each has `.jsx` + `.d.ts` + `.prompt.md`; each directory has a `*.card.html` demo.

**UI kits**
- `ui_kits/app-hub/` — the App Hub launcher (interactive `index.html`). See its README.

**Starting points:** `Button`, `AppTile`, and the App Hub `index.html`.

### Caveats
- **Fonts** (Montserrat, JetBrains Mono) are served from Google Fonts — the compiler therefore reports 0 local `@font-face` fonts; the webfonts still load at runtime. Provide .woff2 binaries to vendor them for offline use.
- **Lucide** icons are CDN-linked, not vendored.
