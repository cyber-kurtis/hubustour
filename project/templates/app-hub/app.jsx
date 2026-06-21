/* USTOUR App Hub — main app shell (template copy). */
const { Icon } = window.USTOURDesignSystem_6a98ac;

function PlaceholderTab({ icon, title, note }) {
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

function App() {
  const [view, setView] = React.useState('home');
  const [tab, setTab] = React.useState('home');
  const [app, setApp] = React.useState(null);
  const [query, setQuery] = React.useState('');

  const openApp = (a) => { setApp(a); setView('app'); };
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
        <React.Fragment>
          <HubHeader query={query} onSearch={setQuery} onProfile={() => setTab('profile')} />
          <div className="scroll"><HubHome query={query} onOpen={openApp} /></div>
        </React.Fragment>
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

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
