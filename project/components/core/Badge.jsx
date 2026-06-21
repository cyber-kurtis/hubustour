import React from 'react';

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

export function Badge({ children, tone = 'neutral', dot = false, count = false, className = '', ...rest }) {
  ensure();
  const cls = [
    'ust-badge',
    count ? 'ust-badge--count' : `ust-badge--${tone}`,
    className,
  ].filter(Boolean).join(' ');
  return React.createElement(
    'span',
    { className: cls, ...rest },
    dot ? React.createElement('span', { className: 'ust-badge__dot' }) : null,
    children,
  );
}
