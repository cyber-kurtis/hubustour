import React from 'react';
import { Icon } from './Icon.jsx';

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

export function IconButton({
  icon,
  label,
  variant = 'ghost',
  size = 'md',
  disabled = false,
  className = '',
  ...rest
}) {
  ensure();
  const cls = [
    'ust-iconbtn',
    `ust-iconbtn--${variant}`,
    size !== 'md' ? `ust-iconbtn--${size}` : '',
    className,
  ].filter(Boolean).join(' ');
  const iconSize = size === 'sm' ? 18 : size === 'lg' ? 24 : 22;
  return React.createElement(
    'button',
    { className: cls, disabled, 'aria-label': label, title: label, ...rest },
    React.createElement(Icon, { name: icon, size: iconSize }),
  );
}
