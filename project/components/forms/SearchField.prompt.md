Rounded search input for filtering the app hub. Works controlled or uncontrolled; shows a clear button once filled.

```jsx
<SearchField placeholder="Search apps…" onChange={e => setQuery(e.target.value)} onClear={() => setQuery('')} />
```

Focus highlights the border and icon in brand orange. Sizes `sm | md`.
