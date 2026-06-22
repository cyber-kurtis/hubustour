'use client';

interface BadgeProps {
  children?: React.ReactNode;
  tone?: 'solid' | 'navy' | 'neutral' | 'orange' | 'green' | 'amber' | 'red' | 'sky';
  dot?: boolean;
  count?: boolean;
  className?: string;
}

export function Badge({ children, tone = 'neutral', dot = false, count = false, className = '' }: BadgeProps) {
  const cls = [
    'ust-badge',
    count ? 'ust-badge--count' : `ust-badge--${tone}`,
    className,
  ].filter(Boolean).join(' ');
  return (
    <span className={cls}>
      {dot && <span className="ust-badge__dot" />}
      {children}
    </span>
  );
}
