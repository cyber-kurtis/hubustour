import React from 'react';

/**
 * Icon — renders a Lucide line icon by name.
 * USTOUR uses Lucide (https://lucide.dev) as its icon system: thin 2px
 * strokes, rounded joins — a visual match for the network-node globe mark.
 * Requires the Lucide UMD bundle on the page (window.lucide), loaded via CDN:
 *   <script src="https://unpkg.com/lucide@latest"></script>
 */

function toPascal(name) {
  return String(name)
    .replace(/(^|[-_\s])(\w)/g, (_, __, c) => c.toUpperCase());
}

export function Icon({
  name,
  size = 22,
  strokeWidth = 2,
  color = 'currentColor',
  className = '',
  style = {},
}) {
  const lucide = typeof window !== 'undefined' ? window.lucide : null;
  const key = toPascal(name);
  const node =
    (lucide && lucide.icons && (lucide.icons[key] || lucide.icons[name])) ||
    (lucide && lucide[key]) ||
    null;

  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: color,
    strokeWidth,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className: ['ust-icon', className].filter(Boolean).join(' '),
    style: { display: 'block', flex: 'none', ...style },
    'aria-hidden': true,
  };

  if (!node) {
    // Graceful fallback: empty square keeps layout stable if Lucide absent.
    return React.createElement('svg', common);
  }

  const children = node.map((child, i) => {
    const [tag, attrs] = child;
    return React.createElement(tag, { key: i, ...attrs });
  });

  return React.createElement('svg', common, children);
}
