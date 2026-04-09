import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { appState, MiniApp } from '../data/mockData';
import { Play, ExternalLink, Share2, Info, CheckCircle, ShieldAlert } from 'lucide-react';

export default function AppDetail() {
  const { id } = useParams<{ id: string }>();
  const [app, setApp] = useState<MiniApp | undefined>(appState.apps.find(a => a.id === id));

  useEffect(() => {
    const unsubscribe = appState.subscribe(() => {
      setApp(appState.apps.find(a => a.id === id));
    });
    return unsubscribe;
  }, [id]);

  if (!app) {
    return <div style={{ padding: '4rem', textAlign: 'center' }}>App not found.</div>;
  }

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', paddingBottom: '4rem' }}>
      {/* Header section */}
      <div className="flex items-start gap-6" style={{ marginBottom: '2rem' }}>
        <img 
          src={app.iconUrl} 
          alt={app.name} 
          style={{ width: '100px', height: '100px', borderRadius: '24px', flexShrink: 0, border: '1px solid var(--border-color)' }} 
        />
        <div style={{ flex: 1 }}>
          <div className="flex items-center gap-2" style={{ marginBottom: '0.5rem' }}>
            <span className="badge" style={{ backgroundColor: '#f1f5f9', color: 'var(--text-main)', fontWeight: 600 }}>{app.category}</span>
            <span className={`badge ${app.status === 'Active' ? 'badge-active' : 'badge-pending'}`}>
              {app.status}
            </span>
          </div>
          <h1 style={{ fontSize: '2.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>{app.name}</h1>
          <p className="text-muted" style={{ fontSize: '1.125rem' }}>by <span style={{ fontWeight: 500, color: 'var(--text-main)' }}>{app.developer}</span></p>
          
          <div className="flex gap-3" style={{ marginTop: '1.5rem' }}>
            <Link to={`/apps/${app.id}/play`} className="btn btn-primary" style={{ padding: '0.75rem 1.5rem', fontSize: '1rem' }}>
              <Play size={18} fill="currentColor" /> Open inside Digesty
            </Link>
            
            {app.supportsStandalone && (
              <a href={app.launchUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                <ExternalLink size={18} /> Open Standalone
              </a>
            )}
            
            <button className="btn btn-secondary">
              <Share2 size={18} /> Share
            </button>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)', gap: '2rem' }}>
        {/* Main Info */}
        <div>
          <section style={{ marginBottom: '2.5rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}>About this app</h2>
            <p style={{ lineHeight: 1.6, color: 'var(--text-main)', fontSize: '1rem' }}>
              {app.fullDescription}
            </p>
          </section>

          <section style={{ marginBottom: '2.5rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}>Screenshots</h2>
            <div className="flex gap-4" style={{ overflowX: 'auto', paddingBottom: '1rem' }}>
              {app.screenshots.map((url, i) => (
                <img 
                  key={i} 
                  src={url} 
                  alt={`Screenshot ${i+1}`} 
                  style={{ height: '300px', borderRadius: '12px', border: '1px solid var(--border-color)', objectFit: 'cover' }} 
                />
              ))}
            </div>
          </section>

          {/* Integration Note */}
          <section className="card" style={{ padding: '1.5rem', backgroundColor: '#f8fafc', borderLeft: '4px solid var(--accent-red)' }}>
            <div className="flex items-center gap-2" style={{ marginBottom: '0.75rem' }}>
              <Info size={20} className="text-accent-red" />
              <h3 style={{ fontSize: '1.125rem', fontWeight: 600 }}>Integration Architecture</h3>
            </div>
            <p className="text-sm" style={{ marginBottom: '1rem', lineHeight: 1.5 }}>
              This app is securely embedded using phase 1 <strong>iframe embedding</strong>. Your Digesty workspace generates a short-lived token when you launch the app.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
              <div style={{ padding: '0.5rem', border: '1px solid var(--border-color)', borderRadius: '8px', background: 'white' }}>Digesty</div>
              <span>→</span>
              <div style={{ padding: '0.5rem', border: '1px solid var(--border-color)', borderRadius: '8px', background: 'white' }}>Token Gen</div>
              <span>→</span>
              <div style={{ padding: '0.5rem', border: '1px solid var(--border-color)', borderRadius: '8px', background: 'white', borderColor: 'var(--accent-red)' }}>{app.name}</div>
            </div>
          </section>
        </div>

        {/* Sidebar Metadata */}
        <div>
          <div className="card" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '1.5rem' }}>App Information</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <span className="text-sm text-muted" style={{ display: 'block', marginBottom: '0.25rem' }}>Version</span>
                <span style={{ fontWeight: 500 }}>{app.version}</span>
              </div>
              
              <div>
                <span className="text-sm text-muted" style={{ display: 'block', marginBottom: '0.25rem' }}>Updated</span>
                <span style={{ fontWeight: 500 }}>{new Date(app.updatedAt).toLocaleDateString()}</span>
              </div>
              
              <div>
                <span className="text-sm text-muted" style={{ display: 'block', marginBottom: '0.25rem' }}>Digesty Authentication</span>
                <div className="flex items-center gap-2" style={{ fontWeight: 500, color: app.requiresDigestyLogin ? '#047857' : 'var(--text-main)' }}>
                  {app.requiresDigestyLogin ? <CheckCircle size={16} /> : <ShieldAlert size={16} color="var(--text-muted)" />}
                  {app.requiresDigestyLogin ? 'Required' : 'Optional / Handled by App'}
                </div>
              </div>

              <div>
                <span className="text-sm text-muted" style={{ display: 'block', marginBottom: '0.25rem' }}>Standalone Access</span>
                <div style={{ fontWeight: 500 }}>
                  {app.supportsStandalone ? 'Supported' : 'Digesty Embedded Only'}
                </div>
              </div>

              <div>
                <span className="text-sm text-muted" style={{ display: 'block', marginBottom: '0.5rem' }}>Tags</span>
                <div className="flex gap-2" style={{ flexWrap: 'wrap' }}>
                  {app.tags.map(tag => (
                    <span key={tag} className="badge">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
