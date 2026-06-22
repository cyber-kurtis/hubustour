'use client';

import { Icon } from './Icon';
import { IconButton } from './IconButton';
import { Avatar } from './Avatar';
import { SearchField } from './SearchField';
import { HUB_APPS } from '../data';

interface HubHeaderProps {
  query: string;
  onSearch: (q: string) => void;
  onProfile: () => void;
}

export function HubHeader({ query, onSearch, onProfile }: HubHeaderProps) {
  return (
    <header style={{ position: 'relative', flex: 'none' }}>
      <div style={{
        background: 'linear-gradient(165deg, #013a82 0%, #042a5e 60%, #07203f 100%)',
        borderBottomLeftRadius: 30, borderBottomRightRadius: 30,
        padding: '4px 22px 38px', color: '#fff',
        boxShadow: '0 18px 40px -22px rgba(7,32,63,0.6)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 22 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/logo-ustour-white.png" alt="USTOUR" style={{ height: 24, width: 'auto', display: 'block' }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ position: 'relative' }}>
              <IconButton icon="bell" label="Notifications" variant="onNavy" size="sm" />
              <span style={{ position: 'absolute', top: 4, right: 5, width: 9, height: 9, borderRadius: '50%',
                background: 'var(--brand-orange)', border: '2px solid #073a7a' }} />
            </div>
            <button onClick={onProfile} aria-label="Account"
              style={{ border: 0, background: 'none', padding: 0, cursor: 'pointer', borderRadius: 999 }}>
              <Avatar name="Mira Petrović" size="md" ring />
            </button>
          </div>
        </div>

        <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-on-navy-muted)', fontWeight: 600, letterSpacing: '0.01em' }}>
          Welcome home,
        </div>
        <div style={{ fontSize: 'var(--fs-display)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.05, marginTop: 2 }}>
          Mira
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 12 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6,
            background: 'rgba(255,255,255,0.10)', padding: '4px 11px', borderRadius: 999,
            fontSize: 'var(--fs-caption)', fontWeight: 600 }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--green-500)',
              boxShadow: '0 0 0 3px rgba(31,157,107,0.25)' }} />
            All systems live
          </span>
          <span style={{ fontSize: 'var(--fs-caption)', color: 'var(--text-on-navy-muted)' }}>
            {HUB_APPS.length} apps
          </span>
        </div>
      </div>

      <div style={{ position: 'relative', margin: '-24px 16px 0', zIndex: 2 }}>
        <div style={{ boxShadow: 'var(--shadow-lg)', borderRadius: 999 }}>
          <SearchField placeholder="Search apps & tools…" value={query}
            onChange={(e) => onSearch(e.target.value)} onClear={() => onSearch('')} />
        </div>
      </div>
    </header>
  );
}
