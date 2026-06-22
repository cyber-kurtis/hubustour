'use client';

import { Icon } from './Icon';
import { TONES, type ToneName } from './tones';

interface AppTileProps {
  icon: string;
  label: string;
  sublabel?: string | null;
  tone?: ToneName;
  badge?: number | null;
  online?: boolean;
  size?: 'md' | 'lg';
  onClick?: () => void;
  style?: React.CSSProperties;
}

export function AppTile({
  icon,
  label,
  sublabel,
  tone = 'navy',
  badge,
  online = false,
  size = 'md',
  onClick,
  style = {},
}: AppTileProps) {
  const cls = ['ust-tile', size === 'lg' ? 'ust-tile--lg' : ''].filter(Boolean).join(' ');
  const iconSize = size === 'lg' ? 32 : 28;
  return (
    <button className={cls} onClick={onClick} style={style}>
      <span className="ust-tile__chip" style={{ backgroundImage: TONES[tone] || TONES.navy }}>
        <Icon name={icon} size={iconSize} strokeWidth={2} />
        {badge != null && <span className="ust-tile__badge">{badge}</span>}
        {online && <span className="ust-tile__dot" />}
      </span>
      <span>
        <span className="ust-tile__label" style={{ display: 'block' }}>{label}</span>
        {sublabel && <span className="ust-tile__sub" style={{ display: 'block' }}>{sublabel}</span>}
      </span>
    </button>
  );
}
