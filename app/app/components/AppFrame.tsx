'use client';

import { useState, useEffect } from 'react';
import { Icon } from './Icon';
import { IconButton } from './IconButton';
import { Button } from './Button';
import { Badge } from './Badge';
import { SearchField } from './SearchField';
import { TONES, type ToneName } from './tones';
import { APP_ROWS, DEFAULT_ROWS, type HubApp } from '../data';

interface AppFrameProps {
  app: HubApp;
  onBack: () => void;
}

export function AppFrame({ app, onBack }: AppFrameProps) {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 820);
    return () => clearTimeout(t);
  }, [app.id]);

  const toneGradient = TONES[app.tone as ToneName] || TONES.navy;

  if (app.status === 'Soon') {
    return (
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: 'var(--surface-page)', minHeight: 0 }}>
        <div style={{ flex: 'none', display: 'flex', alignItems: 'center', gap: 10, padding: '6px 12px 10px',
          background: 'var(--surface-card)', borderBottom: '1px solid var(--border-subtle)' }}>
          <IconButton icon="chevron-left" label="Back to hub" variant="ghost" onClick={onBack} />
          <div style={{ flex: 1, minWidth: 0, textAlign: 'center' }}>
            <div style={{ fontSize: 'var(--fs-sm)', fontWeight: 700, color: 'var(--text-strong)',
              letterSpacing: '-0.01em' }}>{app.name}</div>
          </div>
          <span style={{ width: 44 }} />
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center',
          justifyContent: 'center', gap: 16, padding: 40, textAlign: 'center' }}>
          <span className="ust-pop" style={{ width: 84, height: 84, borderRadius: 24, backgroundImage: toneGradient,
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
            boxShadow: 'var(--shadow-lg), inset 0 1px 0 rgba(255,255,255,.25)', opacity: 0.92 }}>
            <Icon name={app.icon} size={38} />
          </span>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center' }}>
              <span style={{ fontSize: 'var(--fs-h3)', fontWeight: 800, color: 'var(--text-strong)',
                letterSpacing: '-0.02em' }}>{app.name}</span>
              <Badge tone="amber" dot>Coming soon</Badge>
            </div>
            <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-muted)', marginTop: 6, maxWidth: 250 }}>
              {app.desc}. We&apos;ll let you know the moment it goes live.
            </div>
          </div>
          <Button variant="tonal" size="sm" icon="bell">Notify me</Button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center',
        justifyContent: 'center', gap: 22, background: '#07203f', color: '#fff' }}>
        <div className="ust-pop" style={{ width: 88, height: 88, borderRadius: 24, backgroundImage: toneGradient,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 20px 50px -16px rgba(0,0,0,.5), inset 0 1px 0 rgba(255,255,255,.25)' }}>
          <Icon name={app.icon} size={40} />
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 'var(--fs-h3)', fontWeight: 800, letterSpacing: '-0.02em' }}>{app.name}</div>
          <div style={{ fontSize: 'var(--fs-caption)', color: 'rgba(255,255,255,.6)', marginTop: 4,
            display: 'flex', alignItems: 'center', gap: 7, justifyContent: 'center' }}>
            <span className="ust-spin" style={{ width: 13, height: 13, borderRadius: '50%',
              border: '2px solid rgba(255,255,255,.25)', borderTopColor: 'var(--brand-orange)' }} />
            Launching…
          </div>
        </div>
      </div>
    );
  }

  const rows = APP_ROWS[app.id] || DEFAULT_ROWS;
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: 'var(--surface-page)', minHeight: 0 }}>
      <div style={{ flex: 'none', display: 'flex', alignItems: 'center', gap: 10, padding: '6px 12px 10px',
        background: 'var(--surface-card)', borderBottom: '1px solid var(--border-subtle)' }}>
        <IconButton icon="chevron-left" label="Back to hub" variant="ghost" onClick={onBack} />
        <div style={{ flex: 1, minWidth: 0, textAlign: 'center' }}>
          <div style={{ fontSize: 'var(--fs-sm)', fontWeight: 700, color: 'var(--text-strong)',
            letterSpacing: '-0.01em' }}>{app.name}</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-subtle)' }}>
            apps.ustour.com/{app.id}
          </div>
        </div>
        <IconButton icon="external-link" label="Open in new tab" variant="ghost" />
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
          <span style={{ width: 40, height: 40, borderRadius: 'var(--radius-md)', backgroundImage: toneGradient,
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
            boxShadow: 'var(--shadow-sm)' }}>
            <Icon name={app.icon} size={20} />
          </span>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <span style={{ fontSize: 'var(--fs-h3)', fontWeight: 800, color: 'var(--text-strong)',
                letterSpacing: '-0.02em' }}>{app.short}</span>
              <Badge tone="green" dot>Live</Badge>
            </div>
            <div style={{ fontSize: 'var(--fs-caption)', color: 'var(--text-muted)' }}>{app.desc}</div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
          <Button variant="primary" icon="plus" size="sm">New</Button>
          <div style={{ flex: 1 }}><SearchField size="sm" placeholder={`Search ${app.short.toLowerCase()}…`} /></div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {rows.map(([title, meta], i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 14,
              background: 'var(--surface-card)', border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-xs)' }}>
              <span style={{ width: 34, height: 34, borderRadius: 'var(--radius-sm)', background: 'var(--tint-navy)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--brand-navy)', flex: 'none' }}>
                <Icon name={app.icon} size={17} />
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 'var(--fs-sm)', fontWeight: 700, color: 'var(--text-strong)',
                  whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{title}</div>
                <div style={{ fontSize: 'var(--fs-caption)', color: 'var(--text-muted)' }}>{meta}</div>
              </div>
              <Icon name="chevron-right" size={18} color="var(--text-subtle)" />
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: 18 }}>
          <Button variant="ghost" size="sm" iconRight="arrow-up-right">Open full app</Button>
        </div>
      </div>
    </div>
  );
}
