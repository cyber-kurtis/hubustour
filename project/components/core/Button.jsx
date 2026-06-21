import React from 'react';
import { Icon } from './Icon.jsx';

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

export function Button({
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
  const cls = [
    'ust-btn',
    `ust-btn--${variant}`,
    size !== 'md' ? `ust-btn--${size}` : '',
    block ? 'ust-btn--block' : '',
    className,
  ].filter(Boolean).join(' ');

  const iconSize = size === 'sm' ? 16 : size === 'lg' ? 20 : 18;

  return React.createElement(
    Tag,
    {
      className: cls,
      disabled: Tag === 'button' ? disabled : undefined,
      'aria-disabled': disabled || undefined,
      ...rest,
    },
    icon ? React.createElement(Icon, { name: icon, size: iconSize }) : null,
    children != null ? React.createElement('span', null, children) : null,
    iconRight ? React.createElement(Icon, { name: iconRight, size: iconSize }) : null,
  );
}
