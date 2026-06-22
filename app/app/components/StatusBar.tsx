'use client';

import { Icon } from './Icon';

export function StatusBar({ dark }: { dark: boolean }) {
  const color = dark ? 'rgba(255,255,255,0.95)' : 'var(--text-strong)';
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 22px', height: 44, flex: 'none', color,
    }}>
      <span style={{ fontWeight: 700, fontSize: 15, letterSpacing: '-0.01em' }}>9:41</span>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <Icon name="signal" size={16} color={color} />
        <Icon name="wifi" size={16} color={color} />
        <Icon name="battery-full" size={20} color={color} />
      </div>
    </div>
  );
}
