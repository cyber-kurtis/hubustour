---
name: ustour-design
description: Use this skill to generate well-branded interfaces and assets for USTOUR (a Balkan incoming travel DMC) and its internal App Hub — production or throwaway prototypes/mocks. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the `readme.md` file within this skill, and explore the other available files (tokens, components, foundations, and the `ui_kits/app-hub` kit).

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out of `assets/` and create static HTML files for the user to view — link `styles.css`, load Lucide from CDN for icons, and load the React UMD + `_ds_bundle.js` to use the components (`window.USTOURDesignSystem_6a98ac`). If working on production code, copy the assets and read the rules here to become an expert in designing with this brand.

Brand in one line: navy `#004090` + orange `#FF6B1A`, Montserrat (all weights), rounded geometric, soft navy-tinted shadows, generous radii, Linear-clean. Tagline "Welcome Home". Sentence case, no emoji.

The App Hub apps: Tour Builder, Calculator, Tailor-made, Proforma, RLPI, Studio (live); OzUSTOUR, NaviGuide (coming soon).

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.
