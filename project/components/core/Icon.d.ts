import React from 'react';

export interface IconProps {
  /** Lucide icon name, kebab or PascalCase (e.g. "map", "calculator", "FileText"). */
  name: string;
  /** Pixel size of the square icon. Default 22. */
  size?: number;
  /** Stroke weight. Default 2 (USTOUR thin-line style). */
  strokeWidth?: number;
  /** Stroke color. Default "currentColor" — inherits text color. */
  color?: string;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Lucide line icon. Requires window.lucide (CDN UMD) on the page.
 */
export function Icon(props: IconProps): JSX.Element;
