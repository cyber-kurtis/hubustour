'use client';

import { useState } from 'react';
import { Icon } from './components/Icon';
import { StatusBar } from './components/StatusBar';
import { HubHeader } from './components/HubHeader';
import { HubHome } from './components/HubHome';
import { BottomNav } from './components/BottomNav';
import { AppFrame } from './components/AppFrame';
import type { HubApp } from './data';

function PlaceholderTab({ icon, title, note }: { icon: string; title: string; note: string }) {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', gap: 14, padding: 40, textAlign: 'center', color: 'var(--text-muted)' }}>
      <span style={{ width: 64, height: 64, borderRadius: 20, background: 'var(--tint-navy)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--brand-navy)' }}>
        <Icon name={icon} size={30} />
      </span>
      <div style={{ fontSize: 'var(--fs-h3)', fontWeight: 800, color: 'var(--text-strong)' }}>{title}</div>
      <div style={{ fontSize: 'var(--fs-sm)', maxWidth: 240 }}>{note}</div>
    </div>
  );
}

export default function AppHub() {
  const [view, setView] = useState<'home' | 'app'>('home');
  const [tab, setTab] = useState('home');
  const [app, setApp] = useState<HubApp | null>(null);
  const [query, setQuery] = useState('');

  const openApp = (a: HubApp) => { setApp(a); setView('app'); };
  const back = () => { setView('home'); };

  if (view === 'app' && app) {
    return (
      <div className="phone">
        <StatusBar dark={false} />
        <AppFrame app={app} onBack={back} />
      </div>
    );
  }

  return (
    <div className="phone">
      <StatusBar dark={true} />
      {tab === 'home' && (
        <>
          <HubHeader query={query} onSearch={setQuery} onProfile={() => setTab('profile')} />
          <div className="scroll"><HubHome query={query} onOpen={openApp} /></div>
        </>
      )}
      {tab === 'activity' && (
        <div className="scroll"><PlaceholderTab icon="activity" title="Activity"
          note="A live feed of bookings, arrivals and proforma approvals across every app would appear here." /></div>
      )}
      {tab === 'profile' && (
        <div className="scroll"><PlaceholderTab icon="user" title="Mira Petrović"
          note="Account, team, app permissions and PWA install settings live here." /></div>
      )}
      <BottomNav active={tab} onNav={setTab} />
    </div>
  );
}
