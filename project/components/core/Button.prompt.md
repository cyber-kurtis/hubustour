Pill-shaped action button — orange `primary` for the main action, navy `secondary` for the supporting one.

```jsx
<Button variant="primary" icon="plus">New itinerary</Button>
<Button variant="secondary">Open</Button>
<Button variant="tonal" size="sm">Filter</Button>
<Button variant="ghost" icon="settings" />
```

Variants: `primary` (orange, glow), `secondary` (navy), `tonal` (soft orange tint), `outline`, `ghost`. Sizes `sm | md | lg`. `block` stretches full-width; `icon` / `iconRight` take Lucide names; pass `as="a"` + `href` to render a link.
