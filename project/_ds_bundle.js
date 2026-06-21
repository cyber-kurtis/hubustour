/* @ds-bundle: {"format":3,"namespace":"USTOURDesignSystem_6a98ac","components":[{"name":"Logo","sourcePath":"components/brand/Logo.jsx"},{"name":"Avatar","sourcePath":"components/core/Avatar.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"SearchField","sourcePath":"components/forms/SearchField.jsx"},{"name":"AppCard","sourcePath":"components/launcher/AppCard.jsx"},{"name":"AppTile","sourcePath":"components/launcher/AppTile.jsx"},{"name":"SectionHeader","sourcePath":"components/launcher/SectionHeader.jsx"}],"sourceHashes":{"components/brand/Logo.jsx":"506595ad83b5","components/core/Avatar.jsx":"74bbf8791a8f","components/core/Badge.jsx":"2e0610e3a0e7","components/core/Button.jsx":"77616815a26e","components/core/Icon.jsx":"871df7471846","components/core/IconButton.jsx":"32e30c4e8922","components/forms/SearchField.jsx":"d3feb945ccf9","components/launcher/AppCard.jsx":"d621cd17a28e","components/launcher/AppTile.jsx":"f2fb82cf7fe5","components/launcher/SectionHeader.jsx":"0a3edb79d9b2","ui_kits/app-hub/appframe.jsx":"407ef45f7f3b","ui_kits/app-hub/chrome.jsx":"971d0202b7f8","ui_kits/app-hub/data.js":"1529de7b2623","ui_kits/app-hub/home.jsx":"05eb50c02bcf"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.USTOURDesignSystem_6a98ac = window.USTOURDesignSystem_6a98ac || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/brand/Logo.jsx
try { (() => {
/* Default asset filenames within the design system's assets/ folder. */
const FILES = {
  'wordmark-color': 'logo-ustour-color.png',
  'wordmark-white': 'logo-ustour-white.png',
  'mark-color': 'icon-mark-blue.png',
  // blue globe on transparent
  'mark-orange': 'icon-mark-orange.png' // blue globe on orange square
};
function Logo({
  variant = 'wordmark',
  // 'wordmark' | 'mark'
  color = 'color',
  // 'color' | 'white' | 'orange' (mark only)
  height = variant === 'mark' ? 36 : 28,
  src,
  basePath = 'assets/',
  alt = 'USTOUR',
  className = '',
  style = {},
  ...rest
}) {
  const key = `${variant}-${color}`;
  const file = FILES[key] || FILES[`${variant}-color`];
  const resolved = src || `${basePath}${file}`;
  return React.createElement('img', {
    src: resolved,
    alt,
    className: ['ust-logo', className].filter(Boolean).join(' '),
    style: {
      height,
      width: 'auto',
      display: 'block',
      ...style
    },
    ...rest
  });
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Logo.jsx", error: String((e && e.message) || e) }); }

// components/core/Avatar.jsx
try { (() => {
const CSS = `
.ust-avatar{
  --_s: 40px;
  position:relative; display:inline-flex; align-items:center; justify-content:center;
  width:var(--_s); height:var(--_s); flex:none;
  border-radius:var(--radius-pill); overflow:hidden;
  font-family:var(--font-sans); font-weight:var(--fw-bold);
  font-size:calc(var(--_s) * 0.38); letter-spacing:-0.01em;
  color:#fff; background:var(--brand-navy); user-select:none;
}
.ust-avatar--sm{ --_s:32px; }
.ust-avatar--lg{ --_s:52px; }
.ust-avatar--xl{ --_s:72px; }
.ust-avatar img{ width:100%; height:100%; object-fit:cover; }
.ust-avatar__ring{ box-shadow: 0 0 0 2px var(--surface-card), 0 0 0 4px var(--brand-orange); }
.ust-avatar__status{
  position:absolute; right:-1px; bottom:-1px;
  width:30%; height:30%; min-width:9px; min-height:9px;
  border-radius:50%; border:2px solid var(--surface-card);
  background:var(--green-500);
}
`;
let injected = false;
function ensure() {
  if (injected || typeof document === 'undefined') return;
  injected = true;
  const s = document.createElement('style');
  s.setAttribute('data-ust', 'avatar');
  s.textContent = CSS;
  document.head.appendChild(s);
}
function initials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return '?';
  return (parts[0][0] + (parts[1] ? parts[1][0] : '')).toUpperCase();
}
const TINTS = ['var(--brand-navy)', 'var(--navy-500)', 'var(--orange-600)', 'var(--sky-500)', 'var(--green-500)'];
function tintFor(name = '') {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = h * 31 + name.charCodeAt(i) >>> 0;
  return TINTS[h % TINTS.length];
}
function Avatar({
  name = '',
  src,
  size = 'md',
  ring = false,
  status = false,
  className = '',
  style = {},
  ...rest
}) {
  ensure();
  const cls = ['ust-avatar', size !== 'md' ? `ust-avatar--${size}` : '', ring ? 'ust-avatar__ring' : '', className].filter(Boolean).join(' ');
  const bg = src ? undefined : tintFor(name);
  return React.createElement('span', {
    className: cls,
    style: {
      background: bg,
      ...style
    },
    title: name || undefined,
    ...rest
  }, src ? React.createElement('img', {
    src,
    alt: name
  }) : initials(name), status ? React.createElement('span', {
    className: 'ust-avatar__status'
  }) : null);
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
const CSS = `
.ust-badge{
  display:inline-flex; align-items:center; gap:5px;
  height:22px; padding:0 9px;
  font-family:var(--font-sans); font-size:var(--fs-micro); font-weight:var(--fw-bold);
  letter-spacing:var(--ls-wide); text-transform:uppercase;
  border-radius:var(--radius-pill); white-space:nowrap; line-height:1;
}
.ust-badge--solid{ background:var(--primary); color:#fff; }
.ust-badge--navy{ background:var(--secondary); color:#fff; }
.ust-badge--neutral{ background:var(--surface-sunken); color:var(--text-muted); }
.ust-badge--orange{ background:var(--tint-orange); color:var(--brand-orange-ink); }
.ust-badge--green{ background:var(--tint-green); color:var(--green-500); }
.ust-badge--amber{ background:var(--tint-amber); color:#9a6a04; }
.ust-badge--red{ background:var(--tint-red); color:var(--red-500); }
.ust-badge--sky{ background:var(--tint-sky); color:var(--sky-500); }
.ust-badge__dot{ width:6px; height:6px; border-radius:50%; background:currentColor; }
.ust-badge--count{
  text-transform:none; letter-spacing:0; min-width:20px; height:20px;
  padding:0 6px; justify-content:center; font-size:11px;
  background:var(--primary); color:#fff;
}
`;
let injected = false;
function ensure() {
  if (injected || typeof document === 'undefined') return;
  injected = true;
  const s = document.createElement('style');
  s.setAttribute('data-ust', 'badge');
  s.textContent = CSS;
  document.head.appendChild(s);
}
function Badge({
  children,
  tone = 'neutral',
  dot = false,
  count = false,
  className = '',
  ...rest
}) {
  ensure();
  const cls = ['ust-badge', count ? 'ust-badge--count' : `ust-badge--${tone}`, className].filter(Boolean).join(' ');
  return React.createElement('span', {
    className: cls,
    ...rest
  }, dot ? React.createElement('span', {
    className: 'ust-badge__dot'
  }) : null, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Icon.jsx
try { (() => {
/**
 * Icon — renders a Lucide line icon by name.
 * USTOUR uses Lucide (https://lucide.dev) as its icon system: thin 2px
 * strokes, rounded joins — a visual match for the network-node globe mark.
 * Requires the Lucide UMD bundle on the page (window.lucide), loaded via CDN:
 *   <script src="https://unpkg.com/lucide@latest"></script>
 */

function toPascal(name) {
  return String(name).replace(/(^|[-_\s])(\w)/g, (_, __, c) => c.toUpperCase());
}
function Icon({
  name,
  size = 22,
  strokeWidth = 2,
  color = 'currentColor',
  className = '',
  style = {}
}) {
  const lucide = typeof window !== 'undefined' ? window.lucide : null;
  const key = toPascal(name);
  const node = lucide && lucide.icons && (lucide.icons[key] || lucide.icons[name]) || lucide && lucide[key] || null;
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: color,
    strokeWidth,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className: ['ust-icon', className].filter(Boolean).join(' '),
    style: {
      display: 'block',
      flex: 'none',
      ...style
    },
    'aria-hidden': true
  };
  if (!node) {
    // Graceful fallback: empty square keeps layout stable if Lucide absent.
    return React.createElement('svg', common);
  }
  const children = node.map((child, i) => {
    const [tag, attrs] = child;
    return React.createElement(tag, {
      key: i,
      ...attrs
    });
  });
  return React.createElement('svg', common, children);
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
const CSS = `
.ust-btn{
  --_h: 44px; --_px: 18px; --_fs: var(--fs-sm);
  display:inline-flex; align-items:center; justify-content:center; gap:8px;
  height:var(--_h); padding:0 var(--_px); min-width:var(--_h);
  font-family:var(--font-sans); font-size:var(--_fs); font-weight:var(--fw-semibold);
  letter-spacing:var(--ls-tight); line-height:1; white-space:nowrap;
  border:1px solid transparent; border-radius:var(--radius-pill);
  cursor:pointer; user-select:none; text-decoration:none;
  transition: background var(--dur-fast) var(--ease-out),
              border-color var(--dur-fast) var(--ease-out),
              color var(--dur-fast) var(--ease-out),
              box-shadow var(--dur-base) var(--ease-out),
              transform var(--dur-fast) var(--ease-out);
}
.ust-btn:active{ transform: scale(0.97); }
.ust-btn:disabled,.ust-btn[aria-disabled="true"]{
  opacity:.45; cursor:not-allowed; transform:none; box-shadow:none;
}
.ust-btn--sm{ --_h:36px; --_px:14px; --_fs:var(--fs-caption); }
.ust-btn--lg{ --_h:52px; --_px:24px; --_fs:var(--fs-body); }
.ust-btn--block{ width:100%; }

/* primary — orange */
.ust-btn--primary{ background:var(--primary); color:var(--on-primary); box-shadow:var(--shadow-primary); }
.ust-btn--primary:hover{ background:var(--primary-hover); }
.ust-btn--primary:active{ background:var(--primary-press); }

/* secondary — navy */
.ust-btn--secondary{ background:var(--secondary); color:var(--on-secondary); box-shadow:var(--shadow-sm); }
.ust-btn--secondary:hover{ background:var(--secondary-hover); }
.ust-btn--secondary:active{ background:var(--secondary-press); }

/* tonal — soft orange tint */
.ust-btn--tonal{ background:var(--tint-orange); color:var(--brand-orange-ink); }
.ust-btn--tonal:hover{ background:var(--orange-100); }

/* outline */
.ust-btn--outline{ background:var(--surface-card); color:var(--text-strong); border-color:var(--border-default); box-shadow:var(--shadow-xs); }
.ust-btn--outline:hover{ background:var(--surface-page); border-color:var(--border-strong); }

/* ghost */
.ust-btn--ghost{ background:transparent; color:var(--text-body); }
.ust-btn--ghost:hover{ background:var(--surface-sunken); }
`;
let injected = false;
function ensure() {
  if (injected || typeof document === 'undefined') return;
  injected = true;
  const s = document.createElement('style');
  s.setAttribute('data-ust', 'button');
  s.textContent = CSS;
  document.head.appendChild(s);
}
function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconRight,
  block = false,
  disabled = false,
  as = 'button',
  className = '',
  ...rest
}) {
  ensure();
  const Tag = as;
  const cls = ['ust-btn', `ust-btn--${variant}`, size !== 'md' ? `ust-btn--${size}` : '', block ? 'ust-btn--block' : '', className].filter(Boolean).join(' ');
  const iconSize = size === 'sm' ? 16 : size === 'lg' ? 20 : 18;
  return React.createElement(Tag, {
    className: cls,
    disabled: Tag === 'button' ? disabled : undefined,
    'aria-disabled': disabled || undefined,
    ...rest
  }, icon ? React.createElement(__ds_scope.Icon, {
    name: icon,
    size: iconSize
  }) : null, children != null ? React.createElement('span', null, children) : null, iconRight ? React.createElement(__ds_scope.Icon, {
    name: iconRight,
    size: iconSize
  }) : null);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
const CSS = `
.ust-iconbtn{
  --_s: 44px;
  display:inline-flex; align-items:center; justify-content:center;
  width:var(--_s); height:var(--_s); padding:0;
  border:1px solid transparent; border-radius:var(--radius-pill);
  cursor:pointer; color:var(--text-body); background:transparent;
  transition: background var(--dur-fast) var(--ease-out),
              color var(--dur-fast) var(--ease-out),
              border-color var(--dur-fast) var(--ease-out),
              transform var(--dur-fast) var(--ease-out);
}
.ust-iconbtn:active{ transform: scale(0.92); }
.ust-iconbtn:disabled{ opacity:.4; cursor:not-allowed; transform:none; }
.ust-iconbtn--sm{ --_s:36px; }
.ust-iconbtn--lg{ --_s:52px; }

.ust-iconbtn--ghost:hover{ background:var(--surface-sunken); color:var(--text-strong); }
.ust-iconbtn--solid{ background:var(--surface-card); border-color:var(--border-default); box-shadow:var(--shadow-xs); color:var(--text-strong); }
.ust-iconbtn--solid:hover{ background:var(--surface-page); border-color:var(--border-strong); }
.ust-iconbtn--primary{ background:var(--primary); color:var(--on-primary); box-shadow:var(--shadow-primary); }
.ust-iconbtn--primary:hover{ background:var(--primary-hover); }
.ust-iconbtn--navy{ background:var(--secondary); color:var(--on-secondary); }
.ust-iconbtn--navy:hover{ background:var(--secondary-hover); }
.ust-iconbtn--onNavy{ background:rgba(255,255,255,0.08); color:#fff; }
.ust-iconbtn--onNavy:hover{ background:rgba(255,255,255,0.16); }
`;
let injected = false;
function ensure() {
  if (injected || typeof document === 'undefined') return;
  injected = true;
  const s = document.createElement('style');
  s.setAttribute('data-ust', 'iconbtn');
  s.textContent = CSS;
  document.head.appendChild(s);
}
function IconButton({
  icon,
  label,
  variant = 'ghost',
  size = 'md',
  disabled = false,
  className = '',
  ...rest
}) {
  ensure();
  const cls = ['ust-iconbtn', `ust-iconbtn--${variant}`, size !== 'md' ? `ust-iconbtn--${size}` : '', className].filter(Boolean).join(' ');
  const iconSize = size === 'sm' ? 18 : size === 'lg' ? 24 : 22;
  return React.createElement('button', {
    className: cls,
    disabled,
    'aria-label': label,
    title: label,
    ...rest
  }, React.createElement(__ds_scope.Icon, {
    name: icon,
    size: iconSize
  }));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/forms/SearchField.jsx
try { (() => {
const CSS = `
.ust-search{
  display:flex; align-items:center; gap:10px; width:100%;
  height:48px; padding:0 14px;
  background:var(--surface-card); border:1px solid var(--border-default);
  border-radius:var(--radius-pill); box-shadow:var(--shadow-xs);
  transition: border-color var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out);
}
.ust-search:focus-within{
  border-color:var(--brand-orange);
  box-shadow: 0 0 0 4px var(--focus-ring);
}
.ust-search__icon{ color:var(--text-subtle); flex:none; }
.ust-search:focus-within .ust-search__icon{ color:var(--brand-orange); }
.ust-search input{
  flex:1; min-width:0; border:0; outline:0; background:none;
  font-family:var(--font-sans); font-size:var(--fs-body); color:var(--text-strong);
}
.ust-search input::placeholder{ color:var(--text-subtle); }
.ust-search__clear{
  flex:none; display:none; align-items:center; justify-content:center;
  width:24px; height:24px; border:0; border-radius:50%; cursor:pointer;
  background:var(--surface-sunken); color:var(--text-muted);
}
.ust-search--filled .ust-search__clear{ display:flex; }
.ust-search__clear:hover{ background:var(--border-default); color:var(--text-strong); }
.ust-search--sm{ height:40px; }
`;
let injected = false;
function ensure() {
  if (injected || typeof document === 'undefined') return;
  injected = true;
  const s = document.createElement('style');
  s.setAttribute('data-ust', 'search');
  s.textContent = CSS;
  document.head.appendChild(s);
}
function SearchField({
  value,
  defaultValue,
  onChange,
  onClear,
  placeholder = 'Search apps…',
  size = 'md',
  className = '',
  ...rest
}) {
  ensure();
  const [internal, setInternal] = React.useState(defaultValue || '');
  const isControlled = value !== undefined;
  const val = isControlled ? value : internal;
  const filled = !!(val && String(val).length);
  const handleChange = e => {
    if (!isControlled) setInternal(e.target.value);
    onChange && onChange(e);
  };
  const handleClear = () => {
    if (!isControlled) setInternal('');
    onClear && onClear();
  };
  const cls = ['ust-search', size === 'sm' ? 'ust-search--sm' : '', filled ? 'ust-search--filled' : '', className].filter(Boolean).join(' ');
  return React.createElement('div', {
    className: cls
  }, React.createElement(__ds_scope.Icon, {
    name: 'search',
    size: 20,
    className: 'ust-search__icon'
  }), React.createElement('input', {
    type: 'search',
    value: val,
    onChange: handleChange,
    placeholder,
    ...rest
  }), React.createElement('button', {
    type: 'button',
    className: 'ust-search__clear',
    onClick: handleClear,
    'aria-label': 'Clear'
  }, React.createElement(__ds_scope.Icon, {
    name: 'x',
    size: 15
  })));
}
Object.assign(__ds_scope, { SearchField });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/SearchField.jsx", error: String((e && e.message) || e) }); }

// components/launcher/AppCard.jsx
try { (() => {
const TONES = {
  orange: 'linear-gradient(160deg, #ff8a4c, #ed5400)',
  navy: 'linear-gradient(160deg, #1a52ab, #00337a)',
  sky: 'linear-gradient(160deg, #45a8e0, #2176b8)',
  teal: 'linear-gradient(160deg, #2bb6a8, #0e8378)',
  green: 'linear-gradient(160deg, #36b87e, #1f8a5b)',
  amber: 'linear-gradient(160deg, #f4b942, #d98708)',
  violet: 'linear-gradient(160deg, #8a73e6, #5b43c4)',
  slate: 'linear-gradient(160deg, #6c768c, #3a4256)'
};
const CSS = `
.ust-appcard{
  display:flex; align-items:center; gap:14px; width:100%;
  padding:14px; border:1px solid var(--border-subtle); border-radius:var(--radius-lg);
  background:var(--surface-card); box-shadow:var(--shadow-sm);
  text-align:left; text-decoration:none; cursor:pointer;
  transition: transform var(--dur-fast) var(--ease-out), box-shadow var(--dur-base) var(--ease-out), border-color var(--dur-base) var(--ease-out);
}
.ust-appcard:hover{ box-shadow:var(--shadow-md); border-color:var(--border-default); transform:translateY(-2px); }
.ust-appcard:active{ transform:scale(0.99); }
.ust-appcard__chip{
  flex:none; display:flex; align-items:center; justify-content:center;
  width:48px; height:48px; border-radius:var(--radius-md); color:#fff;
  box-shadow: var(--shadow-sm), inset 0 1px 0 rgba(255,255,255,0.2);
}
.ust-appcard__body{ flex:1; min-width:0; }
.ust-appcard__row{ display:flex; align-items:center; gap:8px; }
.ust-appcard__title{
  font-size:var(--fs-title); font-weight:var(--fw-bold); color:var(--text-strong);
  letter-spacing:var(--ls-tight); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;
}
.ust-appcard__desc{
  margin-top:2px; font-size:var(--fs-caption); color:var(--text-muted);
  line-height:1.35; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;
}
.ust-appcard__chev{ flex:none; color:var(--text-subtle); }
.ust-appcard:hover .ust-appcard__chev{ color:var(--brand-orange); }
`;
let injected = false;
function ensure() {
  if (injected || typeof document === 'undefined') return;
  injected = true;
  const s = document.createElement('style');
  s.setAttribute('data-ust', 'appcard');
  s.textContent = CSS;
  document.head.appendChild(s);
}
function AppCard({
  icon,
  title,
  description,
  tone = 'navy',
  badge,
  href,
  as,
  className = '',
  ...rest
}) {
  ensure();
  const Tag = as || (href ? 'a' : 'button');
  return React.createElement(Tag, {
    className: ['ust-appcard', className].filter(Boolean).join(' '),
    href,
    ...rest
  }, React.createElement('span', {
    className: 'ust-appcard__chip',
    style: {
      backgroundImage: TONES[tone] || TONES.navy
    }
  }, React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 24
  })), React.createElement('span', {
    className: 'ust-appcard__body'
  }, React.createElement('span', {
    className: 'ust-appcard__row'
  }, React.createElement('span', {
    className: 'ust-appcard__title'
  }, title), badge != null ? badge : null), description ? React.createElement('span', {
    className: 'ust-appcard__desc'
  }, description) : null), React.createElement(__ds_scope.Icon, {
    name: 'chevron-right',
    size: 20,
    className: 'ust-appcard__chev'
  }));
}
Object.assign(__ds_scope, { AppCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/launcher/AppCard.jsx", error: String((e && e.message) || e) }); }

// components/launcher/AppTile.jsx
try { (() => {
/* Curated app-icon tones — gradients derived from the brand palette. */
const TONES = {
  orange: 'linear-gradient(160deg, #ff8a4c, #ed5400)',
  navy: 'linear-gradient(160deg, #1a52ab, #00337a)',
  sky: 'linear-gradient(160deg, #45a8e0, #2176b8)',
  teal: 'linear-gradient(160deg, #2bb6a8, #0e8378)',
  green: 'linear-gradient(160deg, #36b87e, #1f8a5b)',
  amber: 'linear-gradient(160deg, #f4b942, #d98708)',
  violet: 'linear-gradient(160deg, #8a73e6, #5b43c4)',
  slate: 'linear-gradient(160deg, #6c768c, #3a4256)'
};
const CSS = `
.ust-tile{
  display:flex; flex-direction:column; align-items:center; gap:10px;
  width:100%; padding:6px 2px 10px; border:0; background:none;
  text-align:center; cursor:pointer; text-decoration:none;
  -webkit-tap-highlight-color:transparent;
}
.ust-tile__chip{
  position:relative; display:flex; align-items:center; justify-content:center;
  width:64px; height:64px; border-radius:var(--radius-lg); color:#fff;
  box-shadow: var(--shadow-md), inset 0 1px 0 rgba(255,255,255,0.22);
  transition: transform var(--dur-base) var(--ease-spring), box-shadow var(--dur-base) var(--ease-out);
}
.ust-tile__chip::after{
  content:""; position:absolute; inset:0; border-radius:inherit;
  box-shadow: inset 0 0 0 1px rgba(255,255,255,0.10);
}
.ust-tile:hover .ust-tile__chip{ transform: translateY(-3px); box-shadow: var(--shadow-lg), inset 0 1px 0 rgba(255,255,255,0.22); }
.ust-tile:active .ust-tile__chip{ transform: scale(0.94); }
.ust-tile__badge{
  position:absolute; top:-6px; right:-6px;
  min-width:20px; height:20px; padding:0 6px; border-radius:var(--radius-pill);
  background:var(--primary); color:#fff; border:2px solid var(--surface-page);
  font-size:11px; font-weight:var(--fw-bold); display:flex; align-items:center; justify-content:center;
}
.ust-tile__dot{
  position:absolute; top:-3px; right:-3px; width:13px; height:13px; border-radius:50%;
  background:var(--green-500); border:2.5px solid var(--surface-page);
}
.ust-tile__label{
  font-size:var(--fs-caption); font-weight:var(--fw-semibold);
  color:var(--text-strong); line-height:1.25; letter-spacing:var(--ls-tight);
  max-width:84px; text-wrap:balance;
}
.ust-tile__sub{ font-size:var(--fs-micro); color:var(--text-muted); font-weight:var(--fw-medium); margin-top:-4px; }
.ust-tile--lg .ust-tile__chip{ width:72px; height:72px; border-radius:var(--radius-xl); }
`;
let injected = false;
function ensure() {
  if (injected || typeof document === 'undefined') return;
  injected = true;
  const s = document.createElement('style');
  s.setAttribute('data-ust', 'apptile');
  s.textContent = CSS;
  document.head.appendChild(s);
}
function AppTile({
  icon,
  label,
  sublabel,
  tone = 'navy',
  badge,
  online = false,
  size = 'md',
  href,
  as,
  className = '',
  style = {},
  ...rest
}) {
  ensure();
  const Tag = as || (href ? 'a' : 'button');
  const cls = ['ust-tile', size === 'lg' ? 'ust-tile--lg' : '', className].filter(Boolean).join(' ');
  const iconSize = size === 'lg' ? 32 : 28;
  return React.createElement(Tag, {
    className: cls,
    href,
    style,
    ...rest
  }, React.createElement('span', {
    className: 'ust-tile__chip',
    style: {
      backgroundImage: TONES[tone] || TONES.navy
    }
  }, React.createElement(__ds_scope.Icon, {
    name: icon,
    size: iconSize,
    strokeWidth: 2
  }), badge != null ? React.createElement('span', {
    className: 'ust-tile__badge'
  }, badge) : null, online ? React.createElement('span', {
    className: 'ust-tile__dot'
  }) : null), React.createElement('span', null, React.createElement('span', {
    className: 'ust-tile__label',
    style: {
      display: 'block'
    }
  }, label), sublabel ? React.createElement('span', {
    className: 'ust-tile__sub',
    style: {
      display: 'block'
    }
  }, sublabel) : null));
}
Object.assign(__ds_scope, { AppTile });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/launcher/AppTile.jsx", error: String((e && e.message) || e) }); }

// components/launcher/SectionHeader.jsx
try { (() => {
const CSS = `
.ust-secthead{ display:flex; align-items:baseline; justify-content:space-between; gap:12px; margin:0 0 12px; }
.ust-secthead__main{ min-width:0; }
.ust-secthead__eyebrow{
  display:block; font-size:var(--fs-micro); font-weight:var(--fw-bold);
  letter-spacing:var(--ls-eyebrow); text-transform:uppercase; color:var(--brand-orange); margin-bottom:3px;
}
.ust-secthead__title{
  font-size:var(--fs-h3); font-weight:var(--fw-bold); color:var(--text-strong);
  letter-spacing:var(--ls-tight); line-height:1.2;
}
.ust-secthead__action{
  flex:none; font-size:var(--fs-caption); font-weight:var(--fw-semibold);
  color:var(--text-link); cursor:pointer; text-decoration:none; background:none; border:0; padding:4px 2px;
}
.ust-secthead__action:hover{ color:var(--brand-orange); }
`;
let injected = false;
function ensure() {
  if (injected || typeof document === 'undefined') return;
  injected = true;
  const s = document.createElement('style');
  s.setAttribute('data-ust', 'secthead');
  s.textContent = CSS;
  document.head.appendChild(s);
}
function SectionHeader({
  eyebrow,
  title,
  action,
  onAction,
  actionHref,
  className = '',
  ...rest
}) {
  ensure();
  return React.createElement('div', {
    className: ['ust-secthead', className].filter(Boolean).join(' '),
    ...rest
  }, React.createElement('div', {
    className: 'ust-secthead__main'
  }, eyebrow ? React.createElement('span', {
    className: 'ust-secthead__eyebrow'
  }, eyebrow) : null, React.createElement('div', {
    className: 'ust-secthead__title'
  }, title)), action ? React.createElement(actionHref ? 'a' : 'button', {
    className: 'ust-secthead__action',
    onClick: onAction,
    href: actionHref
  }, action) : null);
}
Object.assign(__ds_scope, { SectionHeader });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/launcher/SectionHeader.jsx", error: String((e && e.message) || e) }); }

// ui_kits/app-hub/appframe.jsx
try { (() => {
/* USTOUR App Hub — opened-app view: launch splash → lightweight app shell. */
const {
  IconButton,
  Button,
  Badge,
  Icon,
  SearchField
} = window.USTOURDesignSystem_6a98ac;
const APP_TONES = {
  orange: 'linear-gradient(160deg,#ff8a4c,#ed5400)',
  navy: 'linear-gradient(160deg,#1a52ab,#00337a)',
  sky: 'linear-gradient(160deg,#45a8e0,#2176b8)',
  teal: 'linear-gradient(160deg,#2bb6a8,#0e8378)',
  green: 'linear-gradient(160deg,#36b87e,#1f8a5b)',
  amber: 'linear-gradient(160deg,#f4b942,#d98708)',
  violet: 'linear-gradient(160deg,#8a73e6,#5b43c4)',
  slate: 'linear-gradient(160deg,#6c768c,#3a4256)'
};

/* A small, plausible set of rows per app so the shell feels real. */
const APP_ROWS = {
  tourbuilder: [['Adriatic Highlights · 8 days', 'Split → Dubrovnik · 14 pax'], ['Montenegro Coast · 5 days', 'Kotor · 9 pax · draft'], ['Balkan Capitals · 11 days', 'Belgrade → Sarajevo · 22 pax']],
  calculator: [['Adriatic Highlights — costing', '€ 1.480,00 pp · margin 18%'], ['Tailor-made Kotor', '€ 2.260,00 · draft'], ['FOC check — 22 pax', '1 FOC · updated today']],
  tailormade: [['Kit — Honeymoon Montenegro', '6 modules · shared'], ['Kit — Foodie Sarajevo', '4 modules · draft'], ['Kit — Adriatic family', '8 modules']],
  proforma: [['UST-2026-0417', '€ 1.480,00 · Awaiting client'], ['UST-2026-0411', '€ 3.920,00 · Approved'], ['UST-2026-0406', '€ 760,00 · Draft']],
  rlpi: [['Hotel Lapad — rooming list', '9 rooms · 18 pax · final'], ['Proforma UST-2026-0417', 'Linked · sent yesterday'], ['Hotel Kompas — rooming list', '12 rooms · draft']],
  studio: [['Plitvice reel cover', '1080×1350 · exported'], ['Mostar Old Bridge post', 'Carousel · 4 slides'], ['Kotor Bay story set', '3 stories · draft']]
};
const DEFAULT_ROWS = [['Recent item', 'Updated today'], ['Shared with you', 'Team · 3 members'], ['Draft', 'Saved automatically']];
function AppFrame({
  app,
  onBack
}) {
  const [loading, setLoading] = React.useState(true);
  React.useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 820);
    return () => clearTimeout(t);
  }, [app.id]);
  if (app.status === 'Soon') {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--surface-page)',
        minHeight: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 'none',
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '6px 12px 10px',
        background: 'var(--surface-card)',
        borderBottom: '1px solid var(--border-subtle)'
      }
    }, /*#__PURE__*/React.createElement(IconButton, {
      icon: "chevron-left",
      label: "Back to hub",
      variant: "ghost",
      onClick: onBack
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0,
        textAlign: 'center'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 'var(--fs-sm)',
        fontWeight: 700,
        color: 'var(--text-strong)',
        letterSpacing: '-0.01em'
      }
    }, app.name)), /*#__PURE__*/React.createElement("span", {
      style: {
        width: 44
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 16,
        padding: 40,
        textAlign: 'center'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 84,
        height: 84,
        borderRadius: 24,
        backgroundImage: APP_TONES[app.tone],
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#fff',
        boxShadow: 'var(--shadow-lg), inset 0 1px 0 rgba(255,255,255,.25)',
        opacity: 0.92,
        animation: 'ust-pop .42s var(--ease-spring)'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: app.icon,
      size: 38
    })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        justifyContent: 'center'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 'var(--fs-h3)',
        fontWeight: 800,
        color: 'var(--text-strong)',
        letterSpacing: '-0.02em'
      }
    }, app.name), /*#__PURE__*/React.createElement(Badge, {
      tone: "amber",
      dot: true
    }, "Coming soon")), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 'var(--fs-sm)',
        color: 'var(--text-muted)',
        marginTop: 6,
        maxWidth: 250
      }
    }, app.desc, ". We\u2019ll let you know the moment it goes live.")), /*#__PURE__*/React.createElement(Button, {
      variant: "tonal",
      size: "sm",
      icon: "bell"
    }, "Notify me")));
  }
  if (loading) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 22,
        background: '#07203f',
        color: '#fff'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 88,
        height: 88,
        borderRadius: 24,
        backgroundImage: APP_TONES[app.tone],
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 20px 50px -16px rgba(0,0,0,.5), inset 0 1px 0 rgba(255,255,255,.25)',
        animation: 'ust-pop .42s var(--ease-spring)'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: app.icon,
      size: 40
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: 'center'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 'var(--fs-h3)',
        fontWeight: 800,
        letterSpacing: '-0.02em'
      }
    }, app.name), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 'var(--fs-caption)',
        color: 'rgba(255,255,255,.6)',
        marginTop: 4,
        display: 'flex',
        alignItems: 'center',
        gap: 7,
        justifyContent: 'center'
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "ust-spin",
      style: {
        width: 13,
        height: 13,
        borderRadius: '50%',
        border: '2px solid rgba(255,255,255,.25)',
        borderTopColor: 'var(--brand-orange)'
      }
    }), "Launching\u2026")));
  }
  const rows = APP_ROWS[app.id] || DEFAULT_ROWS;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--surface-page)',
      minHeight: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 'none',
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '6px 12px 10px',
      background: 'var(--surface-card)',
      borderBottom: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement(IconButton, {
    icon: "chevron-left",
    label: "Back to hub",
    variant: "ghost",
    onClick: onBack
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0,
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--fs-sm)',
      fontWeight: 700,
      color: 'var(--text-strong)',
      letterSpacing: '-0.01em'
    }
  }, app.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      color: 'var(--text-subtle)'
    }
  }, "apps.ustour.com/", app.id)), /*#__PURE__*/React.createElement(IconButton, {
    icon: "external-link",
    label: "Open in new tab",
    variant: "ghost"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflowY: 'auto',
      padding: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 40,
      height: 40,
      borderRadius: 'var(--radius-md)',
      backgroundImage: APP_TONES[app.tone],
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#fff',
      boxShadow: 'var(--shadow-sm)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: app.icon,
    size: 20
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 7
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--fs-h3)',
      fontWeight: 800,
      color: 'var(--text-strong)',
      letterSpacing: '-0.02em'
    }
  }, app.short), /*#__PURE__*/React.createElement(Badge, {
    tone: app.status === 'Soon' ? 'amber' : 'green',
    dot: true
  }, app.status === 'Soon' ? 'Coming soon' : app.status)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--fs-caption)',
      color: 'var(--text-muted)'
    }
  }, app.desc))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    icon: "plus",
    size: "sm"
  }, "New"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement(SearchField, {
    size: "sm",
    placeholder: `Search ${app.short.toLowerCase()}…`
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, rows.map(([title, meta], i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: 14,
      background: 'var(--surface-card)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--shadow-xs)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 34,
      height: 34,
      borderRadius: 'var(--radius-sm)',
      background: 'var(--tint-navy)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--brand-navy)',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: app.icon,
    size: 17
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--fs-sm)',
      fontWeight: 700,
      color: 'var(--text-strong)',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--fs-caption)',
      color: 'var(--text-muted)'
    }
  }, meta)), /*#__PURE__*/React.createElement(Icon, {
    name: "chevron-right",
    size: 18,
    color: "var(--text-subtle)"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginTop: 18
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    size: "sm",
    iconRight: "arrow-up-right"
  }, "Open full app"))));
}
Object.assign(window, {
  AppFrame
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app-hub/appframe.jsx", error: String((e && e.message) || e) }); }

// ui_kits/app-hub/chrome.jsx
try { (() => {
/* USTOUR App Hub — chrome: status bar, navy hero header, bottom nav. */
const {
  Logo,
  SearchField,
  IconButton,
  Avatar,
  Icon,
  Badge
} = window.USTOURDesignSystem_6a98ac;
function StatusBar({
  dark
}) {
  const color = dark ? 'rgba(255,255,255,0.95)' : 'var(--text-strong)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 22px',
      height: 44,
      flex: 'none',
      color
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700,
      fontSize: 15,
      letterSpacing: '-0.01em'
    }
  }, "9:41"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "signal",
    size: 16,
    color: color
  }), /*#__PURE__*/React.createElement(Icon, {
    name: "wifi",
    size: 16,
    color: color
  }), /*#__PURE__*/React.createElement(Icon, {
    name: "battery-full",
    size: 20,
    color: color
  })));
}
function HubHeader({
  onSearch,
  query,
  onProfile
}) {
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'relative',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'linear-gradient(165deg, #013a82 0%, #042a5e 60%, #07203f 100%)',
      borderBottomLeftRadius: 30,
      borderBottomRightRadius: 30,
      padding: '4px 22px 38px',
      color: '#fff',
      boxShadow: '0 18px 40px -22px rgba(7,32,63,0.6)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 22
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    color: "white",
    basePath: "../../assets/",
    height: 24
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement(IconButton, {
    icon: "bell",
    label: "Notifications",
    variant: "onNavy",
    size: "sm"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 4,
      right: 5,
      width: 9,
      height: 9,
      borderRadius: '50%',
      background: 'var(--brand-orange)',
      border: '2px solid #073a7a'
    }
  })), /*#__PURE__*/React.createElement("button", {
    onClick: onProfile,
    "aria-label": "Account",
    style: {
      border: 0,
      background: 'none',
      padding: 0,
      cursor: 'pointer',
      borderRadius: 999
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: "Mira Petrovi\u0107",
    size: "md",
    ring: true
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--fs-sm)',
      color: 'var(--text-on-navy-muted)',
      fontWeight: 600,
      letterSpacing: '0.01em'
    }
  }, "Welcome home,"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--fs-display)',
      fontWeight: 800,
      letterSpacing: '-0.03em',
      lineHeight: 1.05,
      marginTop: 2
    }
  }, "Mira"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      background: 'rgba(255,255,255,0.10)',
      padding: '4px 11px',
      borderRadius: 999,
      fontSize: 'var(--fs-caption)',
      fontWeight: 600
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 7,
      height: 7,
      borderRadius: '50%',
      background: 'var(--green-500)',
      boxShadow: '0 0 0 3px rgba(31,157,107,0.25)'
    }
  }), "All systems live"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--fs-caption)',
      color: 'var(--text-on-navy-muted)'
    }
  }, window.HUB_APPS.length, " apps"))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      margin: '-24px 16px 0',
      zIndex: 2
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      boxShadow: 'var(--shadow-lg)',
      borderRadius: 999
    }
  }, /*#__PURE__*/React.createElement(SearchField, {
    placeholder: "Search apps & tools\u2026",
    value: query,
    onChange: e => onSearch(e.target.value),
    onClear: () => onSearch('')
  }))));
}
function BottomNav({
  active = 'home',
  onNav
}) {
  const items = [{
    id: 'home',
    icon: 'layout-grid',
    label: 'Hub'
  }, {
    id: 'activity',
    icon: 'activity',
    label: 'Activity'
  }, {
    id: 'profile',
    icon: 'user',
    label: 'You'
  }];
  return /*#__PURE__*/React.createElement("nav", {
    style: {
      flex: 'none',
      display: 'flex',
      justifyContent: 'space-around',
      alignItems: 'center',
      padding: '8px 18px 22px',
      background: 'var(--surface-card)',
      borderTop: '1px solid var(--border-subtle)'
    }
  }, items.map(it => {
    const on = it.id === active;
    return /*#__PURE__*/React.createElement("button", {
      key: it.id,
      onClick: () => onNav && onNav(it.id),
      style: {
        border: 0,
        background: 'none',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 4,
        padding: '4px 16px',
        color: on ? 'var(--brand-orange)' : 'var(--text-subtle)'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: it.icon,
      size: 23,
      strokeWidth: on ? 2.4 : 2
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        fontWeight: on ? 700 : 600
      }
    }, it.label));
  }));
}
Object.assign(window, {
  StatusBar,
  HubHeader,
  BottomNav
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app-hub/chrome.jsx", error: String((e && e.message) || e) }); }

// ui_kits/app-hub/data.js
try { (() => {
/* USTOUR App Hub — catalog of internal apps. */
window.HUB_APPS = [{
  id: 'tourbuilder',
  name: 'Tour Builder',
  short: 'Tour Builder',
  icon: 'map',
  tone: 'orange',
  desc: 'Build day-by-day tour programs',
  group: 'ops',
  status: 'Live'
}, {
  id: 'calculator',
  name: 'Calculator',
  short: 'Calculator',
  icon: 'calculator',
  tone: 'navy',
  desc: 'Tour cost calculation',
  group: 'ops',
  status: 'Live'
}, {
  id: 'tailormade',
  name: 'Tailor-made',
  short: 'Tailor-made',
  icon: 'sliders-horizontal',
  tone: 'teal',
  desc: 'Custom tour kit editor',
  group: 'ops',
  status: 'Live'
}, {
  id: 'proforma',
  name: 'Proforma',
  short: 'Proforma',
  icon: 'file-text',
  tone: 'sky',
  desc: 'Proforma invoices',
  group: 'ops',
  badge: 3,
  status: 'Live'
}, {
  id: 'rlpi',
  name: 'RLPI',
  short: 'RLPI',
  icon: 'list-checks',
  tone: 'green',
  desc: 'Rooming list + proforma invoice',
  group: 'ops',
  status: 'Live'
}, {
  id: 'studio',
  name: 'Studio',
  short: 'Studio',
  icon: 'aperture',
  tone: 'violet',
  desc: 'Instagram post creator',
  group: 'media',
  status: 'Live'
}, {
  id: 'ozustour',
  name: 'OzUSTOUR',
  short: 'OzUSTOUR',
  icon: 'radar',
  tone: 'slate',
  desc: 'Own-group operations tracking',
  group: 'soon',
  status: 'Soon'
}, {
  id: 'naviguide',
  name: 'NaviGuide',
  short: 'NaviGuide',
  icon: 'navigation',
  tone: 'amber',
  desc: 'Hotel & restaurant navigation for guides',
  group: 'soon',
  status: 'Soon'
}];
window.HUB_RECENT = ['tourbuilder', 'proforma', 'studio', 'rlpi'];
window.HUB_GROUPS = [{
  id: 'ops',
  eyebrow: 'Operations',
  title: 'Plan & operate'
}, {
  id: 'media',
  eyebrow: 'Content & media',
  title: 'Create & share'
}, {
  id: 'soon',
  eyebrow: 'On the horizon',
  title: 'Coming soon'
}];
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app-hub/data.js", error: String((e && e.message) || e) }); }

// ui_kits/app-hub/home.jsx
try { (() => {
/* USTOUR App Hub — home screen body: recents + grouped app grids. */
const {
  AppTile,
  AppCard,
  SectionHeader,
  Badge,
  Icon
} = window.USTOURDesignSystem_6a98ac;
function RecentCard({
  app,
  onOpen
}) {
  const tones = {
    orange: 'linear-gradient(160deg,#ff8a4c,#ed5400)',
    navy: 'linear-gradient(160deg,#1a52ab,#00337a)',
    sky: 'linear-gradient(160deg,#45a8e0,#2176b8)',
    teal: 'linear-gradient(160deg,#2bb6a8,#0e8378)',
    green: 'linear-gradient(160deg,#36b87e,#1f8a5b)',
    amber: 'linear-gradient(160deg,#f4b942,#d98708)',
    violet: 'linear-gradient(160deg,#8a73e6,#5b43c4)',
    slate: 'linear-gradient(160deg,#6c768c,#3a4256)'
  };
  return /*#__PURE__*/React.createElement("button", {
    onClick: () => onOpen(app),
    style: {
      flex: 'none',
      width: 150,
      textAlign: 'left',
      cursor: 'pointer',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-lg)',
      background: 'var(--surface-card)',
      boxShadow: 'var(--shadow-sm)',
      padding: 14,
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      scrollSnapAlign: 'start'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 44,
      height: 44,
      borderRadius: 'var(--radius-md)',
      backgroundImage: tones[app.tone],
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#fff',
      boxShadow: 'var(--shadow-sm), inset 0 1px 0 rgba(255,255,255,.2)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: app.icon,
    size: 22
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--fs-sm)',
      fontWeight: 700,
      color: 'var(--text-strong)',
      letterSpacing: '-0.01em',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, app.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--fs-micro)',
      color: 'var(--text-muted)',
      marginTop: 2
    }
  }, "Opened ", app.ago)));
}
function HubHome({
  query,
  onOpen
}) {
  const apps = window.HUB_APPS;
  const q = (query || '').trim().toLowerCase();
  if (q) {
    const results = apps.filter(a => a.name.toLowerCase().includes(q) || a.desc.toLowerCase().includes(q));
    return /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '22px 16px 8px'
      }
    }, /*#__PURE__*/React.createElement(SectionHeader, {
      eyebrow: `${results.length} result${results.length === 1 ? '' : 's'}`,
      title: `“${query}”`
    }), results.length === 0 ? /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: 'center',
        padding: '40px 20px',
        color: 'var(--text-muted)'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "search-x",
      size: 30,
      color: "var(--text-subtle)",
      style: {
        margin: '0 auto 10px'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        fontWeight: 600,
        color: 'var(--text-body)'
      }
    }, "No apps match that.")) : /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 10
      }
    }, results.map(a => /*#__PURE__*/React.createElement(AppCard, {
      key: a.id,
      icon: a.icon,
      title: a.name,
      description: a.desc,
      tone: a.tone,
      onClick: () => onOpen(a),
      badge: a.status === 'Soon' ? /*#__PURE__*/React.createElement(Badge, {
        tone: "amber"
      }, "Soon") : null
    }))));
  }
  const recents = window.HUB_RECENT.map((id, i) => ({
    ...apps.find(a => a.id === id),
    ago: ['2h ago', 'Yesterday', '3d ago', 'Today'][i]
  })).filter(Boolean);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      paddingTop: 22,
      paddingBottom: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 16px'
    }
  }, /*#__PURE__*/React.createElement(SectionHeader, {
    eyebrow: "Pick up where you left off",
    title: "Recent",
    action: "Clear"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      overflowX: 'auto',
      padding: '2px 16px 6px',
      scrollSnapType: 'x mandatory',
      WebkitOverflowScrolling: 'touch'
    }
  }, recents.map(a => /*#__PURE__*/React.createElement(RecentCard, {
    key: a.id,
    app: a,
    onOpen: onOpen
  }))), window.HUB_GROUPS.map(group => {
    const groupApps = apps.filter(a => a.group === group.id);
    return /*#__PURE__*/React.createElement("section", {
      key: group.id,
      style: {
        padding: '18px 16px 0'
      }
    }, /*#__PURE__*/React.createElement(SectionHeader, {
      eyebrow: group.eyebrow,
      title: group.title
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '18px 4px'
      }
    }, groupApps.map(a => /*#__PURE__*/React.createElement(AppTile, {
      key: a.id,
      icon: a.icon,
      label: a.short,
      tone: a.tone,
      badge: a.badge,
      online: a.online,
      sublabel: a.status === 'Soon' ? 'Coming soon' : null,
      style: a.status === 'Soon' ? {
        opacity: 0.62
      } : undefined,
      onClick: () => onOpen(a)
    }))));
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      padding: '26px 0 8px',
      color: 'var(--text-subtle)',
      fontSize: 'var(--fs-micro)',
      letterSpacing: '0.04em'
    }
  }, "USTOUR \xB7 Welcome Home"));
}
Object.assign(window, {
  HubHome
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app-hub/home.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.SearchField = __ds_scope.SearchField;

__ds_ns.AppCard = __ds_scope.AppCard;

__ds_ns.AppTile = __ds_scope.AppTile;

__ds_ns.SectionHeader = __ds_scope.SectionHeader;

})();
