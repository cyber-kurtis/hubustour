import React from 'react';

/**
 * USTOUR pill button. Orange = primary action, navy = secondary.
 * @startingPoint section="Core" subtitle="Primary / secondary / tonal pill buttons" viewport="700x220"
 */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style. Default "primary" (orange). */
  variant?: 'primary' | 'secondary' | 'tonal' | 'outline' | 'ghost';
  /** Size. Default "md" (44px). */
  size?: 'sm' | 'md' | 'lg';
  /** Lucide icon name shown before the label. */
  icon?: string;
  /** Lucide icon name shown after the label. */
  iconRight?: string;
  /** Stretch to full container width. */
  block?: boolean;
  disabled?: boolean;
  /** Render as another element/tag, e.g. "a". Default "button". */
  as?: any;
  children?: React.ReactNode;
}

/**
 * USTOUR pill button. Orange = primary action, navy = secondary.
 */
export function Button(props: ButtonProps): JSX.Element;
