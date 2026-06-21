import React from 'react';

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

export function SectionHeader({ eyebrow, title, action, onAction, actionHref, className = '', ...rest }) {
  ensure();
  return React.createElement(
    'div',
    { className: ['ust-secthead', className].filter(Boolean).join(' '), ...rest },
    React.createElement(
      'div',
      { className: 'ust-secthead__main' },
      eyebrow ? React.createElement('span', { className: 'ust-secthead__eyebrow' }, eyebrow) : null,
      React.createElement('div', { className: 'ust-secthead__title' }, title),
    ),
    action
      ? React.createElement(
          actionHref ? 'a' : 'button',
          { className: 'ust-secthead__action', onClick: onAction, href: actionHref },
          action,
        )
      : null,
  );
}
