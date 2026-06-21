// templates/app-hub/ds-base.js
// Loads the USTOUR design system (global styles + component bundle) for this template.
// Consuming projects: point `base` at the bound _ds/<folder> tree relative to this page.
(() => {
  const base = '../..';
  for (const p of ['styles.css']) {
    const l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = base + '/' + p;
    document.head.appendChild(l);
  }
  const s = document.createElement('script');
  s.src = base + '/_ds_bundle.js';
  s.onload = () => { window.__USTReady = true; document.dispatchEvent(new Event('ust-ds-ready')); };
  s.onerror = () => console.error('ds-base.js: failed to load ' + s.src +
    ' — point the base line at the bound _ds/<folder> tree relative to this page (e.g. _ds/<folder> at project root, ../_ds/<folder> one level down); in a fresh design system this just means the bundle is not compiled yet');
  document.head.appendChild(s);
})();
