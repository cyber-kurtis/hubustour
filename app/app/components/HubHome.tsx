'use client';

import { Icon } from './Icon';
import { AppTile } from './AppTile';
import { AppCard } from './AppCard';
import { SectionHeader } from './SectionHeader';
import { Badge } from './Badge';
import { TONES, type ToneName } from './tones';
import { HUB_APPS, HUB_RECENT, HUB_GROUPS, type HubApp } from '../data';

function RecentCard({ app, onOpen }: { app: HubApp & { ago: string }; onOpen: (a: HubApp) => void }) {
  return (
    <button onClick={() => onOpen(app)} style={{
      flex: 'none', width: 150, textAlign: 'left', cursor: 'pointer',
      border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)',
      background: 'var(--surface-card)', boxShadow: 'var(--shadow-sm)', padding: 14,
      display: 'flex', flexDirection: 'column', gap: 10, scrollSnapAlign: 'start',
    }}>
      <span style={{ width: 44, height: 44, borderRadius: 'var(--radius-md)', backgroundImage: TONES[app.tone as ToneName],
        display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
        boxShadow: 'var(--shadow-sm), inset 0 1px 0 rgba(255,255,255,.2)' }}>
        <Icon name={app.icon} size={22} />
      </span>
      <div>
        <div style={{ fontSize: 'var(--fs-sm)', fontWeight: 700, color: 'var(--text-strong)',
          letterSpacing: '-0.01em', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {app.name}
        </div>
        <div style={{ fontSize: 'var(--fs-micro)', color: 'var(--text-muted)', marginTop: 2 }}>
          Opened {app.ago}
        </div>
      </div>
    </button>
  );
}

interface HubHomeProps {
  query: string;
  onOpen: (app: HubApp) => void;
}

export function HubHome({ query, onOpen }: HubHomeProps) {
  const q = (query || '').trim().toLowerCase();

  if (q) {
    const results = HUB_APPS.filter(a =>
      a.name.toLowerCase().includes(q) || a.desc.toLowerCase().includes(q));
    return (
      <div style={{ padding: '22px 16px 8px' }}>
        <SectionHeader eyebrow={`${results.length} result${results.length === 1 ? '' : 's'}`} title={`"${query}"`} />
        {results.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--text-muted)' }}>
            <Icon name="search-x" size={30} color="var(--text-subtle)" style={{ margin: '0 auto 10px' }} />
            <div style={{ fontWeight: 600, color: 'var(--text-body)' }}>No apps match that.</div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {results.map(a => (
              <AppCard key={a.id} icon={a.icon} title={a.name} description={a.desc} tone={a.tone}
                onClick={() => onOpen(a)}
                badge={a.status === 'Soon' ? <Badge tone="amber">Soon</Badge> : undefined} />
            ))}
          </div>
        )}
      </div>
    );
  }

  const agos = ['2h ago', 'Yesterday', '3d ago', 'Today'];
  const recents = HUB_RECENT
    .map((id, i) => {
      const found = HUB_APPS.find(a => a.id === id);
      if (!found) return null;
      return { ...found, ago: agos[i] };
    })
    .filter((a): a is HubApp & { ago: string } => a !== null);

  return (
    <div style={{ paddingTop: 22, paddingBottom: 12 }}>
      <div style={{ padding: '0 16px' }}>
        <SectionHeader eyebrow="Pick up where you left off" title="Recent" action="Clear" />
      </div>
      <div style={{ display: 'flex', gap: 12, overflowX: 'auto', padding: '2px 16px 6px',
        scrollSnapType: 'x mandatory', WebkitOverflowScrolling: 'touch' }}>
        {recents.map(a => <RecentCard key={a.id} app={a} onOpen={onOpen} />)}
      </div>

      {HUB_GROUPS.map(group => {
        const groupApps = HUB_APPS.filter(a => a.group === group.id);
        return (
          <section key={group.id} style={{ padding: '18px 16px 0' }}>
            <SectionHeader eyebrow={group.eyebrow} title={group.title} />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '18px 4px' }}>
              {groupApps.map(a => (
                <AppTile key={a.id} icon={a.icon} label={a.short} tone={a.tone}
                  badge={a.badge}
                  sublabel={a.status === 'Soon' ? 'Coming soon' : null}
                  style={a.status === 'Soon' ? { opacity: 0.62 } : undefined}
                  onClick={() => onOpen(a)} />
              ))}
            </div>
          </section>
        );
      })}

      <div style={{ textAlign: 'center', padding: '26px 0 8px', color: 'var(--text-subtle)',
        fontSize: 'var(--fs-micro)', letterSpacing: '0.04em' }}>
        USTOUR · Welcome Home
      </div>
    </div>
  );
}
