USTOUR logo — the full wordmark or the globe mark. Set `basePath` to point at the design system's `assets/` folder from your page (e.g. `"../../assets/"`).

```jsx
<Logo basePath="../../assets/" height={28} />
<Logo variant="wordmark" color="white" basePath="../../assets/" />  {/* on navy */}
<Logo variant="mark" color="orange" height={40} basePath="../../assets/" />
```

Use the `white` wordmark on dark navy surfaces, the `color` wordmark on light. The `mark` is the network-globe icon alone.
