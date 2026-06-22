'use client';

import { Icon } from './Icon';

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: string;
  label: string;
  variant?: 'ghost' | 'solid' | 'primary' | 'navy' | 'onNavy';
  size?: 'sm' | 'md' | 'lg';
}

export function IconButton({
  icon,
  label,
  variant = 'ghost',
  size = 'md',
  disabled = false,
  className = '',
  ...rest
}: IconButtonProps) {
  const cls = [
    'ust-iconbtn',
    `ust-iconbtn--${variant}`,
    size !== 'md' ? `ust-iconbtn--${size}` : '',
    className,
  ].filter(Boolean).join(' ');
  const iconSize = size === 'sm' ? 18 : size === 'lg' ? 24 : 22;
  return (
    <button className={cls} disabled={disabled} aria-label={label} title={label} {...rest}>
      <Icon name={icon} size={iconSize} />
    </button>
  );
}
