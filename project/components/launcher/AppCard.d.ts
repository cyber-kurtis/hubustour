import React from 'react';

export interface AppCardProps extends React.HTMLAttributes<HTMLElement> {
  /** Lucide icon name. */
  icon: string;
  /** App name. */
  title: string;
  /** One-line description. */
  description?: string;
  /** Icon-chip gradient. Default "navy". */
  tone?: 'orange' | 'navy' | 'sky' | 'teal' | 'green' | 'amber' | 'violet' | 'slate';
  /** Optional node beside the title, e.g. a <Badge/>. */
  badge?: React.ReactNode;
  href?: string;
  as?: any;
}

/** Wide horizontal app card with icon, title, description and chevron — list/featured layout. */
export function AppCard(props: AppCardProps): JSX.Element;
