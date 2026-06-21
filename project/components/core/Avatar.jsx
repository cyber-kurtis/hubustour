import React from 'react';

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
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return TINTS[h % TINTS.length];
}

export function Avatar({ name = '', src, size = 'md', ring = false, status = false, className = '', style = {}, ...rest }) {
  ensure();
  const cls = [
    'ust-avatar',
    size !== 'md' ? `ust-avatar--${size}` : '',
    ring ? 'ust-avatar__ring' : '',
    className,
  ].filter(Boolean).join(' ');
  const bg = src ? undefined : tintFor(name);
  return React.createElement(
    'span',
    { className: cls, style: { background: bg, ...style }, title: name || undefined, ...rest },
    src
      ? React.createElement('img', { src, alt: name })
      : initials(name),
    status ? React.createElement('span', { className: 'ust-avatar__status' }) : null,
  );
}
