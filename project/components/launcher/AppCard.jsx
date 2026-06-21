import React from 'react';
import { Icon } from '../core/Icon.jsx';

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

export function AppCard({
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
  return React.createElement(
    Tag,
    { className: ['ust-appcard', className].filter(Boolean).join(' '), href, ...rest },
    React.createElement(
      'span',
      { className: 'ust-appcard__chip', style: { backgroundImage: TONES[tone] || TONES.navy } },
      React.createElement(Icon, { name: icon, size: 24 }),
    ),
    React.createElement(
      'span',
      { className: 'ust-appcard__body' },
      React.createElement(
        'span',
        { className: 'ust-appcard__row' },
        React.createElement('span', { className: 'ust-appcard__title' }, title),
        badge != null ? badge : null,
      ),
      description ? React.createElement('span', { className: 'ust-appcard__desc' }, description) : null,
    ),
    React.createElement(Icon, { name: 'chevron-right', size: 20, className: 'ust-appcard__chev' }),
  );
}
