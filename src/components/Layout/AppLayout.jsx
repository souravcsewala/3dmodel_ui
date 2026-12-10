import ThemeToggle from '../Controls/ThemeToggle.jsx';

export default function AppLayout({ toolbar, viewer, sidebar, status, theme, onThemeChange }) {
  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark" aria-hidden>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M12 3L3 8v8l9 5 9-5V8l-9-5z" stroke="currentColor" strokeWidth="1.5" />
              <path d="M3 8l9 5 9-5M12 13v8" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
            </svg>
          </div>
          <div>
            <h1>Product Studio</h1>
            <p className="tagline">3D catalog · live configurator · dynamic uploads</p>
          </div>
        </div>
        <div className="topbar-meta">
          <ThemeToggle theme={theme || 'light'} onChange={onThemeChange} />
          <span className="pill pill-live">Live preview</span>
        </div>
      </header>

      <section className="control-bar" aria-label="Viewer controls">
        <div className="control-bar-inner">{toolbar}</div>
      </section>

      <main className="app-main">
        <div className="workspace">
          {sidebar && <aside className="app-sidebar panel">{sidebar}</aside>}
          <div className="app-viewer panel panel-viewer">
            <div className="viewer-chrome">
              <span className="viewer-chrome-title">360° product view</span>
              <span className="viewer-chrome-hint">Drag · scroll · right-click pan</span>
            </div>
            {viewer}
          </div>
        </div>
      </main>

      <footer className="app-footer">
        <div className="footer-inner">
          {status}
          <p className="footer-credit">
            Built by{' '}
            <a
              href="https://github.com/souravcsewala"
              target="_blank"
              rel="noopener noreferrer"
            >
              @sourav sarkar
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}