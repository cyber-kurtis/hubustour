import React from 'react';

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Lucide icon name. */
  icon: string;
  /** Accessible label (also the tooltip). */
  label: string;
  /** Default "ghost". */
  variant?: 'ghost' | 'solid' | 'primary' | 'navy' | 'onNavy';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
}

/** Circular icon-only button. Use `onNavy` on dark navy bars. */
export function IconButton(props: IconButtonProps): JSX.Element;
