import React from 'react';
import { Icon } from '../core/Icon.jsx';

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

export function SearchField({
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

  const handleChange = (e) => {
    if (!isControlled) setInternal(e.target.value);
    onChange && onChange(e);
  };
  const handleClear = () => {
    if (!isControlled) setInternal('');
    onClear && onClear();
  };

  const cls = [
    'ust-search',
    size === 'sm' ? 'ust-search--sm' : '',
    filled ? 'ust-search--filled' : '',
    className,
  ].filter(Boolean).join(' ');

  return React.createElement(
    'div',
    { className: cls },
    React.createElement(Icon, { name: 'search', size: 20, className: 'ust-search__icon' }),
    React.createElement('input', {
      type: 'search',
      value: val,
      onChange: handleChange,
      placeholder,
      ...rest,
    }),
    React.createElement(
      'button',
      { type: 'button', className: 'ust-search__clear', onClick: handleClear, 'aria-label': 'Clear' },
      React.createElement(Icon, { name: 'x', size: 15 }),
    ),
  );
}
