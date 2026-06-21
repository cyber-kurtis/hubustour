import React from 'react';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Color tone. Default "neutral". Ignored when `count` is set. */
  tone?: 'solid' | 'navy' | 'neutral' | 'orange' | 'green' | 'amber' | 'red' | 'sky';
  /** Show a leading status dot. */
  dot?: boolean;
  /** Render as a compact numeric count chip (orange). */
  count?: boolean;
  children?: React.ReactNode;
}

/** Small uppercase status pill, or a numeric count badge. */
export function Badge(props: BadgeProps): JSX.Element;
