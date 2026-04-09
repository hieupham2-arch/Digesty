import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Hexagon, ChevronRight, Share2, Maximize2, X, LayoutPanelLeft, AlertTriangle, Loader2 } from 'lucide-react';
import { appState, MiniApp } from '../data/mockData';

export default function AppEmbedded() {
  const { id } = useParams<{ id: string }>();
  const [app, setApp] = useState<MiniApp | undefined>(appState.apps.find(a => a.id === id));

  useEffect(() => {
    const unsubscribe = appState.subscribe(() => {
      setApp(appState.apps.find(a => a.id === id));
    });
    return unsubscribe;
  }, [id]);
  const [loadingState, setLoadingState] = useState<'loading' | 'success' | 'error'>('loading');
  const [showRightPanel, setShowRightPanel] = useState(false);

  useEffect(() => {
    // Check if the app is successfully found
    if (app) {
      // Simulate iframe loading process with a timeout, then load the iframe
      const timer1 = setTimeout(() => {
        setLoadingState('success');
      }, 1500);
      return () => clearTimeout(timer1);
    }
  }, [app]);

  if (!app) {
    return <div style={{ padding: '4rem', textAlign: 'center' }}>App not found.</div>;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', width: '100%', backgroundColor: 'var(--bg-color)' }}>
      {/* Embedded View Specific Header */}
      <header className="top-navbar" style={{ height: '56px', padding: '0 1rem', display: 'flex', justifyContent: 'space-between' }}>
        <div className="flex items-center gap-4">
          <Link to="/" className="brand-logo" style={{ marginRight: '1rem' }}>
            <Hexagon className="text-accent-red" size={20} fill="currentColor" />
            <span style={{ fontSize: '1.125rem' }}>Digesty</span>
          </Link>
          
          <div style={{ width: '1px', height: '24px', backgroundColor: 'var(--border-color)' }}></div>
          
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-1 text-sm text-muted">
            <Link to="/" className="hover:text-main">Mini Apps</Link>
            <ChevronRight size={14} />
            <Link to={`/apps/${app.id}`} className="hover:text-main">{app.category}</Link>
            <ChevronRight size={14} />
            <span style={{ fontWeight: 500, color: 'var(--text-main)' }}>{app.name}</span>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <span className="badge flex items-center gap-1" style={{ backgroundColor: '#fef2f2', color: 'var(--accent-red)' }}>
            <AlertTriangle size={12} />
            You are using this app inside Digesty
          </span>
          <button className="btn btn-secondary" style={{ padding: '0.375rem 0.5rem' }}>
            <Share2 size={16} />
          </button>
          <button className="btn btn-secondary" style={{ padding: '0.375rem 0.5rem' }}>
            <Maximize2 size={16} />
          </button>
          <button 
            className={`btn ${showRightPanel ? 'btn-primary' : 'btn-secondary'}`} 
            style={{ padding: '0.375rem 0.5rem' }}
            onClick={() => setShowRightPanel(!showRightPanel)}
          >
            <LayoutPanelLeft size={16} />
          </button>
          <Link to={`/apps/${app.id}`} className="btn btn-secondary" style={{ padding: '0.375rem 0.5rem', color: '#64748b' }}>
            <X size={18} />
          </Link>
        </div>
      </header>

      {/* Main Workspace Area */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        
        {/* The Iframe Container */}
        <div style={{ flex: 1, padding: '1rem', display: 'flex', flexDirection: 'column' }}>
          <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-md)' }}>
            
            {loadingState === 'loading' && (
              <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: 'white', zIndex: 10 }}>
                <Loader2 size={32} className="text-accent-red" style={{ animation: 'spin 1s linear infinite', marginBottom: '1rem' }} />
                <h3 style={{ fontSize: '1.125rem', fontWeight: 500, marginBottom: '0.5rem' }}>Loading {app.name}...</h3>
                <p className="text-sm text-muted">Authenticating with Digesty token</p>
                
                <style>{`
                  @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
                `}</style>
              </div>
            )}

            {loadingState === 'error' && (
              <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fef2f2', zIndex: 10 }}>
                <AlertTriangle size={48} className="text-accent-red" style={{ marginBottom: '1rem' }} />
                <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.5rem' }}>Connection Error</h3>
                <p className="text-sm text-muted" style={{ marginBottom: '1.5rem', textAlign: 'center', maxWidth: '300px' }}>
                  Could not establish a secure iframe connection to {app.name}. The app's server might be down or refusing connections.
                </p>
                <div className="flex gap-3">
                  <button className="btn btn-primary" onClick={() => setLoadingState('loading')}>Retry Connection</button>
                  <a href={app.launchUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">Open in New Tab</a>
                </div>
              </div>
            )}

            {loadingState === 'success' && (
              <div style={{ width: '100%', height: '100%', backgroundColor: '#f1f5f9', display: 'flex', flexDirection: 'column' }}>
                <iframe 
                  src={app.launchUrl} 
                  title={app.name}
                  style={{ width: '100%', height: '100%', border: 'none', backgroundColor: 'white' }}
                  allow="microphone; camera; display-capture; autoplay; encrypted-media; gyroscope;"
                  sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
                />
              </div>
            )}
            
          </div>
        </div>

        {/* Right Info Panel */}
        {showRightPanel && (
          <div style={{ width: '320px', borderLeft: '1px solid var(--border-color)', backgroundColor: 'white', display: 'flex', flexDirection: 'column' }}>
            <div className="flex items-center justify-between" style={{ padding: '1rem', borderBottom: '1px solid var(--border-color)' }}>
              <h3 style={{ fontWeight: 600 }}>App Details</h3>
              <button onClick={() => setShowRightPanel(false)} className="text-muted" style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={18} />
              </button>
            </div>
            
            <div style={{ padding: '1.5rem', flex: 1, overflowY: 'auto' }}>
              <div className="flex items-center gap-3" style={{ marginBottom: '1.5rem' }}>
                <img src={app.iconUrl} alt={app.name} style={{ width: '40px', height: '40px', borderRadius: '10px' }} />
                <div>
                  <h4 style={{ fontWeight: 600, fontSize: '1rem' }}>{app.name}</h4>
                  <span className="text-sm text-muted">{app.developer}</span>
                </div>
              </div>

              <div style={{ marginBottom: '2rem' }}>
                <h5 className="text-sm text-muted" style={{ marginBottom: '0.5rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Session Info</h5>
                <div style={{ padding: '0.75rem', backgroundColor: '#f8fafc', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                  <div className="flex justify-between items-center text-sm" style={{ marginBottom: '0.5rem' }}>
                    <span className="text-muted">Status</span>
                    <span style={{ color: loadingState === 'success' ? '#166534' : 'var(--text-main)', fontWeight: 500 }}>
                      {loadingState === 'success' ? 'Connected' : loadingState}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted">Domain</span>
                    <span>{new URL(app.launchUrl).hostname}</span>
                  </div>
                </div>
              </div>

              <div>
                <h5 className="text-sm text-muted" style={{ marginBottom: '0.5rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Actions</h5>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <button className="btn btn-secondary w-full" style={{ justifyContent: 'flex-start', width: '100%' }}>Reload Frame</button>
                  <button className="btn btn-secondary w-full" style={{ justifyContent: 'flex-start', width: '100%' }}>Report Issue</button>
                  <button className="btn btn-secondary w-full" style={{ justifyContent: 'flex-start', width: '100%', color: 'var(--accent-red)' }}>Revoke Access</button>
                </div>
              </div>
            </div>
          </div>
        )}
        
      </div>
    </div>
  );
}
