'use client';

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  action?: string;
  onAction?: () => void;
  className?: string;
}

export function SectionHeader({ eyebrow, title, action, onAction, className = '' }: SectionHeaderProps) {
  return (
    <div className={`ust-secthead ${className}`.trim()}>
      <div className="ust-secthead__main">
        {eyebrow && <span className="ust-secthead__eyebrow">{eyebrow}</span>}
        <div className="ust-secthead__title">{title}</div>
      </div>
      {action && (
        <button className="ust-secthead__action" onClick={onAction}>
          {action}
        </button>
      )}
    </div>
  );
}
