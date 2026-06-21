/* USTOUR App Hub — chrome: status bar, navy hero header, bottom nav. */
const { Logo, SearchField, IconButton, Avatar, Icon, Badge } = window.USTOURDesignSystem_6a98ac;

function StatusBar({ dark }) {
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

function HubHeader({ onSearch, query, onProfile }) {
  return (
    <header style={{ position: 'relative', flex: 'none' }}>
      <div style={{
        background: 'linear-gradient(165deg, #013a82 0%, #042a5e 60%, #07203f 100%)',
        borderBottomLeftRadius: 30, borderBottomRightRadius: 30,
        padding: '4px 22px 38px', color: '#fff',
        boxShadow: '0 18px 40px -22px rgba(7,32,63,0.6)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 22 }}>
          <Logo color="white" basePath="../../assets/" height={24} />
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
            {window.HUB_APPS.length} apps
          </span>
        </div>
      </div>

      {/* Search overlapping the hero curve */}
      <div style={{ position: 'relative', margin: '-24px 16px 0', zIndex: 2 }}>
        <div style={{ boxShadow: 'var(--shadow-lg)', borderRadius: 999 }}>
          <SearchField placeholder="Search apps & tools…" value={query}
            onChange={(e) => onSearch(e.target.value)} onClear={() => onSearch('')} />
        </div>
      </div>
    </header>
  );
}

function BottomNav({ active = 'home', onNav }) {
  const items = [
    { id: 'home', icon: 'layout-grid', label: 'Hub' },
    { id: 'activity', icon: 'activity', label: 'Activity' },
    { id: 'profile', icon: 'user', label: 'You' },
  ];
  return (
    <nav style={{
      flex: 'none', display: 'flex', justifyContent: 'space-around', alignItems: 'center',
      padding: '8px 18px 22px', background: 'var(--surface-card)',
      borderTop: '1px solid var(--border-subtle)',
    }}>
      {items.map((it) => {
        const on = it.id === active;
        return (
          <button key={it.id} onClick={() => onNav && onNav(it.id)}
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

Object.assign(window, { StatusBar, HubHeader, BottomNav });
