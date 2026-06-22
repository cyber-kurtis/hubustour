'use client';

import { Icon } from './Icon';

interface BottomNavProps {
  active?: string;
  onNav?: (id: string) => void;
}

const items = [
  { id: 'home', icon: 'layout-grid', label: 'Hub' },
  { id: 'activity', icon: 'activity', label: 'Activity' },
  { id: 'profile', icon: 'user', label: 'You' },
];

export function BottomNav({ active = 'home', onNav }: BottomNavProps) {
  return (
    <nav style={{
      flex: 'none', display: 'flex', justifyContent: 'space-around', alignItems: 'center',
      padding: '8px 18px 22px', background: 'var(--surface-card)',
      borderTop: '1px solid var(--border-subtle)',
    }}>
      {items.map((it) => {
        const on = it.id === active;
        return (
          <button key={it.id} onClick={() => onNav?.(it.id)}
            style={{ border: 0, background: 'none', cursor: 'pointer', display: 'flex',
              flexDirection: 'column', alignItems: 'center', gap: 4, padding: '4px 16px',
              color: on ? 'var(--brand-orange)' : 'var(--text-subtle)' }}>
            <Icon name={it.icon} size={23} strokeWidth={on ? 2.4 : 2} />
            <span style={{ fontSize: 11, fontWeight: on ? 700 : 600 }}>{it.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
