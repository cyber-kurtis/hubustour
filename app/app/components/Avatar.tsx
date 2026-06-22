'use client';

const TINTS = ['var(--brand-navy)', 'var(--navy-500)', 'var(--orange-600)', 'var(--sky-500)', 'var(--green-500)'];

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return '?';
  return (parts[0][0] + (parts[1] ? parts[1][0] : '')).toUpperCase();
}

function tintFor(name: string): string {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return TINTS[h % TINTS.length];
}

interface AvatarProps {
  name?: string;
  src?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  ring?: boolean;
  status?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export function Avatar({ name = '', src, size = 'md', ring = false, status = false, className = '', style = {} }: AvatarProps) {
  const cls = [
    'ust-avatar',
    size !== 'md' ? `ust-avatar--${size}` : '',
    ring ? 'ust-avatar__ring' : '',
    className,
  ].filter(Boolean).join(' ');
  const bg = src ? undefined : tintFor(name);
  return (
    <span className={cls} style={{ background: bg, ...style }} title={name || undefined}>
      {src ? <img src={src} alt={name} /> : initials(name)}
      {status && <span className="ust-avatar__status" />}
    </span>
  );
}
