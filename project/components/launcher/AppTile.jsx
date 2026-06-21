import React from 'react';
import { Icon } from '../core/Icon.jsx';

/* Curated app-icon tones — gradients derived from the brand palette. */
const TONES = {
  orange: 'linear-gradient(160deg, #ff8a4c, #ed5400)',
  navy:   'linear-gradient(160deg, #1a52ab, #00337a)',
  sky:    'linear-gradient(160deg, #45a8e0, #2176b8)',
  teal:   'linear-gradient(160deg, #2bb6a8, #0e8378)',
  green:  'linear-gradient(160deg, #36b87e, #1f8a5b)',
  amber:  'linear-gradient(160deg, #f4b942, #d98708)',
  violet: 'linear-gradient(160deg, #8a73e6, #5b43c4)',
  slate:  'linear-gradient(160deg, #6c768c, #3a4256)',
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

export function AppTile({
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
  return React.createElement(
    Tag,
    { className: cls, href, style, ...rest },
    React.createElement(
      'span',
      { className: 'ust-tile__chip', style: { backgroundImage: TONES[tone] || TONES.navy } },
      React.createElement(Icon, { name: icon, size: iconSize, strokeWidth: 2 }),
      badge != null ? React.createElement('span', { className: 'ust-tile__badge' }, badge) : null,
      online ? React.createElement('span', { className: 'ust-tile__dot' }) : null,
    ),
    React.createElement(
      'span',
      null,
      React.createElement('span', { className: 'ust-tile__label', style: { display: 'block' } }, label),
      sublabel ? React.createElement('span', { className: 'ust-tile__sub', style: { display: 'block' } }, sublabel) : null,
    ),
  );
}
