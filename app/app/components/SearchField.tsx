'use client';

import { useState } from 'react';
import { Icon } from './Icon';

interface SearchFieldProps {
  value?: string;
  defaultValue?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onClear?: () => void;
  placeholder?: string;
  size?: 'sm' | 'md';
  className?: string;
}

export function SearchField({
  value,
  defaultValue,
  onChange,
  onClear,
  placeholder = 'Search apps…',
  size = 'md',
  className = '',
}: SearchFieldProps) {
  const [internal, setInternal] = useState(defaultValue || '');
  const isControlled = value !== undefined;
  const val = isControlled ? value : internal;
  const filled = !!(val && String(val).length);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isControlled) setInternal(e.target.value);
    onChange?.(e);
  };
  const handleClear = () => {
    if (!isControlled) setInternal('');
    onClear?.();
  };

  const cls = [
    'ust-search',
    size === 'sm' ? 'ust-search--sm' : '',
    filled ? 'ust-search--filled' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={cls}>
      <Icon name="search" size={20} className="ust-search__icon" />
      <input
        type="search"
        value={val}
        onChange={handleChange}
        placeholder={placeholder}
      />
      <button type="button" className="ust-search__clear" onClick={handleClear} aria-label="Clear">
        <Icon name="x" size={15} />
      </button>
    </div>
  );
}
