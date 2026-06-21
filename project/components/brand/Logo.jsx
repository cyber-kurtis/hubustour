import React from 'react';

/* Default asset filenames within the design system's assets/ folder. */
const FILES = {
  'wordmark-color': 'logo-ustour-color.png',
  'wordmark-white': 'logo-ustour-white.png',
  'mark-color': 'icon-mark-blue.png',   // blue globe on transparent
  'mark-orange': 'icon-mark-orange.png', // blue globe on orange square
};

export function Logo({
  variant = 'wordmark',   // 'wordmark' | 'mark'
  color = 'color',        // 'color' | 'white' | 'orange' (mark only)
  height = variant === 'mark' ? 36 : 28,
  src,
  basePath = 'assets/',
  alt = 'USTOUR',
  className = '',
  style = {},
  ...rest
}) {
  const key = `${variant}-${color}`;
  const file = FILES[key] || FILES[`${variant}-color`];
  const resolved = src || `${basePath}${file}`;
  return React.createElement('img', {
    src: resolved,
    alt,
    className: ['ust-logo', className].filter(Boolean).join(' '),
    style: { height, width: 'auto', display: 'block', ...style },
    ...rest,
  });
}
