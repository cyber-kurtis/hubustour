import React from 'react';

/**
 * Home-screen style app tile: gradient icon chip + label. The core App Hub unit.
 * @startingPoint section="Launcher" subtitle="App-icon tile for the hub grid" viewport="320x140"
 */
export interface AppTileProps extends React.HTMLAttributes<HTMLElement> {
  /** Lucide icon name shown in the app-icon chip. */
  icon: string;
  /** App name shown under the icon. */
  label: string;
  /** Optional second line (e.g. "Live", a category). */
  sublabel?: string;
  /** Icon-chip gradient. Default "navy". */
  tone?: 'orange' | 'navy' | 'sky' | 'teal' | 'green' | 'amber' | 'violet' | 'slate';
  /** Count/notification shown top-right of the chip. */
  badge?: React.ReactNode;
  /** Green online dot top-right of the chip. */
  online?: boolean;
  size?: 'md' | 'lg';
  /** Renders as <a> when provided. */
  href?: string;
  as?: any;
}

/** Home-screen style app tile: gradient icon chip + label. The core App Hub unit. */
export function AppTile(props: AppTileProps): JSX.Element;
