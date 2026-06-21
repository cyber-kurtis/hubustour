Home-screen style app tile — a gradient icon chip with a label beneath. The core building block of the USTOUR App Hub grid.

```jsx
<AppTile icon="map" label="Itinerary Builder" tone="orange" href="/apps/itinerary" />
<AppTile icon="calculator" label="Cost Calculator" tone="navy" badge={2} />
<AppTile icon="image" label="Content Studio" tone="violet" online />
```

Tones: `orange | navy | sky | teal | green | amber | violet | slate`. `badge` shows a count chip, `online` a green dot, `sublabel` adds a second line. Renders as `<a>` when `href` is set, else `<button>`.
