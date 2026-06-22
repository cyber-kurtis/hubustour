'use client';

import { icons, type LucideProps } from 'lucide-react';

type IconName = keyof typeof icons;

function toPascal(name: string): string {
  return name.replace(/(^|[-_\s])(\w)/g, (_, __, c) => c.toUpperCase());
}

interface IconProps extends Omit<LucideProps, 'ref'> {
  name: string;
}

export function Icon({ name, size = 22, strokeWidth = 2, color = 'currentColor', className = '', style = {}, ...rest }: IconProps) {
  const pascalName = toPascal(name) as IconName;
  const LucideIcon = icons[pascalName];

  if (!LucideIcon) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`ust-icon ${className}`.trim()}
        style={{ display: 'block', flex: 'none', ...style }}
        aria-hidden
      />
    );
  }

  return (
    <LucideIcon
      size={size}
      strokeWidth={strokeWidth}
      color={color}
      className={`ust-icon ${className}`.trim()}
      style={{ display: 'block', flex: 'none', ...style }}
      aria-hidden
      {...rest}
    />
  );
}
