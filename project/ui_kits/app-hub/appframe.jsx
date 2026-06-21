/* USTOUR App Hub — opened-app view: launch splash → lightweight app shell. */
const { IconButton, Button, Badge, Icon, SearchField } = window.USTOURDesignSystem_6a98ac;

const APP_TONES = {
  orange: 'linear-gradient(160deg,#ff8a4c,#ed5400)', navy: 'linear-gradient(160deg,#1a52ab,#00337a)',
  sky: 'linear-gradient(160deg,#45a8e0,#2176b8)', teal: 'linear-gradient(160deg,#2bb6a8,#0e8378)',
  green: 'linear-gradient(160deg,#36b87e,#1f8a5b)', amber: 'linear-gradient(160deg,#f4b942,#d98708)',
  violet: 'linear-gradient(160deg,#8a73e6,#5b43c4)', slate: 'linear-gradient(160deg,#6c768c,#3a4256)',
};

/* A small, plausible set of rows per app so the shell feels real. */
const APP_ROWS = {
  tourbuilder: [['Adriatic Highlights · 8 days', 'Split → Dubrovnik · 14 pax'], ['Montenegro Coast · 5 days', 'Kotor · 9 pax · draft'], ['Balkan Capitals · 11 days', 'Belgrade → Sarajevo · 22 pax']],
  calculator: [['Adriatic Highlights — costing', '€ 1.480,00 pp · margin 18%'], ['Tailor-made Kotor', '€ 2.260,00 · draft'], ['FOC check — 22 pax', '1 FOC · updated today']],
  tailormade: [['Kit — Honeymoon Montenegro', '6 modules · shared'], ['Kit — Foodie Sarajevo', '4 modules · draft'], ['Kit — Adriatic family', '8 modules']],
  proforma: [['UST-2026-0417', '€ 1.480,00 · Awaiting client'], ['UST-2026-0411', '€ 3.920,00 · Approved'], ['UST-2026-0406', '€ 760,00 · Draft']],
  rlpi: [['Hotel Lapad — rooming list', '9 rooms · 18 pax · final'], ['Proforma UST-2026-0417', 'Linked · sent yesterday'], ['Hotel Kompas — rooming list', '12 rooms · draft']],
  studio: [['Plitvice reel cover', '1080×1350 · exported'], ['Mostar Old Bridge post', 'Carousel · 4 slides'], ['Kotor Bay story set', '3 stories · draft']],
};
const DEFAULT_ROWS = [['Recent item', 'Updated today'], ['Shared with you', 'Team · 3 members'], ['Draft', 'Saved automatically']];

function AppFrame({ app, onBack }) {
  const [loading, setLoading] = React.useState(true);
  React.useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 820);
    return () => clearTimeout(t);
  }, [app.id]);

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
          <span style={{ width: 84, height: 84, borderRadius: 24, backgroundImage: APP_TONES[app.tone],
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
            boxShadow: 'var(--shadow-lg), inset 0 1px 0 rgba(255,255,255,.25)', opacity: 0.92,
            animation: 'ust-pop .42s var(--ease-spring)' }}>
            <Icon name={app.icon} size={38} />
          </span>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center' }}>
              <span style={{ fontSize: 'var(--fs-h3)', fontWeight: 800, color: 'var(--text-strong)',
                letterSpacing: '-0.02em' }}>{app.name}</span>
              <Badge tone="amber" dot>Coming soon</Badge>
            </div>
            <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-muted)', marginTop: 6, maxWidth: 250 }}>
              {app.desc}. We’ll let you know the moment it goes live.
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
        <div style={{ width: 88, height: 88, borderRadius: 24, backgroundImage: APP_TONES[app.tone],
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 20px 50px -16px rgba(0,0,0,.5), inset 0 1px 0 rgba(255,255,255,.25)',
          animation: 'ust-pop .42s var(--ease-spring)' }}>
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
      {/* App webview toolbar */}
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

      {/* App content */}
      <div style={{ flex: 1, overflowY: 'auto', padding: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
          <span style={{ width: 40, height: 40, borderRadius: 'var(--radius-md)', backgroundImage: APP_TONES[app.tone],
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
            boxShadow: 'var(--shadow-sm)' }}>
            <Icon name={app.icon} size={20} />
          </span>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <span style={{ fontSize: 'var(--fs-h3)', fontWeight: 800, color: 'var(--text-strong)',
                letterSpacing: '-0.02em' }}>{app.short}</span>
              <Badge tone={app.status === 'Soon' ? 'amber' : 'green'} dot>{app.status === 'Soon' ? 'Coming soon' : app.status}</Badge>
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

Object.assign(window, { AppFrame });
