Wide app card with icon chip, title, description and a chevron — for featured apps or a list layout.

```jsx
<AppCard icon="map" title="Itinerary Builder" description="Build day-by-day Balkan tours" tone="orange" href="#" />
<AppCard icon="file-text" title="Proforma" description="Draft client cost proposals" tone="navy" badge={<Badge tone="amber">Beta</Badge>} />
```

Same tone palette as `AppTile`. Renders as `<a>` when `href` is set.
