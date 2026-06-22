'use client';

import { Icon } from './Icon';
import { TONES, type ToneName } from './tones';

interface AppCardProps {
  icon: string;
  title: string;
  description?: string;
  tone?: ToneName;
  badge?: React.ReactNode;
  onClick?: () => void;
}

export function AppCard({ icon, title, description, tone = 'navy', badge, onClick }: AppCardProps) {
  return (
    <button className="ust-appcard" onClick={onClick}>
      <span className="ust-appcard__chip" style={{ backgroundImage: TONES[tone] || TONES.navy }}>
        <Icon name={icon} size={24} />
      </span>
      <span className="ust-appcard__body">
        <span className="ust-appcard__row">
          <span className="ust-appcard__title">{title}</span>
          {badge}
        </span>
        {description && <span className="ust-appcard__desc">{description}</span>}
      </span>
      <Icon name="chevron-right" size={20} className="ust-appcard__chev" />
    </button>
  );
}
