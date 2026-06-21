import React from 'react';

export interface SectionHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Small uppercase orange label above the title. */
  eyebrow?: string;
  /** Section title. */
  title: React.ReactNode;
  /** Optional trailing action label, e.g. "See all". */
  action?: React.ReactNode;
  onAction?: () => void;
  actionHref?: string;
}

/** Section heading with optional orange eyebrow and a trailing action link. */
export function SectionHeader(props: SectionHeaderProps): JSX.Element;
