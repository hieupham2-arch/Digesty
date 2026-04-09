import React, { useState } from 'react';
import { appState, MiniApp } from '../data/mockData';
import { Search, Filter, ShieldCheck, XCircle, Eye, Info, CheckCircle, ShieldAlert } from 'lucide-react';

export default function AdminPanel() {
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedApp, setSelectedApp] = useState<MiniApp | null>(null);
  const [apps, setApps] = useState(appState.apps);

  React.useEffect(() => {
    const unsubscribe = appState.subscribe(() => {
      setApps([...appState.apps]);
      // Update selected app if it was modified
      if (selectedApp) {
        setSelectedApp(appState.apps.find(a => a.id === selectedApp.id) || null);
      }
    });
    return unsubscribe;
  }, [selectedApp]);

  const filteredApps = apps.filter(app => {
    const matchesSearch = app.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          app.developer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === 'All' || app.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="flex gap-6" style={{ height: 'calc(100vh - 8rem)' }}>
      {/* Main Table Area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <h1 style={{ fontSize: '1.875rem', fontWeight: 700, marginBottom: '1.5rem' }}>Mini Apps Administration</h1>
        
        {/* Architecture Reminder Card */}
        <section className="card" style={{ padding: '1.5rem', marginBottom: '2rem', backgroundColor: '#f8fafc', border: '1px solid #cbd5e1' }}>
          <div className="flex items-center gap-2" style={{ marginBottom: '1rem' }}>
            <Info size={20} className="text-accent-red" />
            <h2 style={{ fontSize: '1.125rem', fontWeight: 600 }}>System Architecture: Phase 1 (Iframe Embeds)</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', alignItems: 'center', textAlign: 'center' }}>
            <div style={{ padding: '1rem', backgroundColor: 'white', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
              <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>1. Platform</div>
              <div className="text-sm text-muted">User clicks app in Digesty</div>
            </div>
            <div style={{ alignSelf: 'center', fontWeight: 700, color: 'var(--text-muted)' }}>→</div>
            <div style={{ padding: '1rem', backgroundColor: 'white', borderRadius: '8px', border: '1px solid var(--border-color)', borderColor: 'var(--accent-red)' }}>
              <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>2. Auth</div>
              <div className="text-sm text-muted">Digesty generates short-lived token</div>
            </div>
            <div style={{ alignSelf: 'center', fontWeight: 700, color: 'var(--text-muted)' }}>→</div>
            <div style={{ padding: '1rem', backgroundColor: 'white', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
              <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>3. Embedded App</div>
              <div className="text-sm text-muted">App verifies token & loads content via iframe via whitelist</div>
            </div>
          </div>
        </section>

        {/* Toolbar */}
        <div className="flex justify-between items-center" style={{ marginBottom: '1rem' }}>
          <div className="search-bar-container" style={{ width: '300px' }}>
            <Search size={18} className="text-muted" />
            <input 
              type="text" 
              placeholder="Search by app or developer..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="flex items-center gap-2">
            <Filter size={18} className="text-muted" />
            <select 
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="input-field"
              style={{ width: 'auto', padding: '0.375rem 2rem 0.375rem 0.75rem' }}
            >
              <option value="All">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Pending">Pending Review</option>
              <option value="Disabled">Disabled</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="card" style={{ flex: 1, overflow: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead style={{ backgroundColor: '#f8fafc', position: 'sticky', top: 0, zIndex: 10 }}>
              <tr>
                <th style={{ padding: '1rem', borderBottom: '1px solid var(--border-color)', fontWeight: 600, color: 'var(--text-muted)', fontSize: '0.875rem' }}>App Name</th>
                <th style={{ padding: '1rem', borderBottom: '1px solid var(--border-color)', fontWeight: 600, color: 'var(--text-muted)', fontSize: '0.875rem' }}>Developer</th>
                <th style={{ padding: '1rem', borderBottom: '1px solid var(--border-color)', fontWeight: 600, color: 'var(--text-muted)', fontSize: '0.875rem' }}>Category</th>
                <th style={{ padding: '1rem', borderBottom: '1px solid var(--border-color)', fontWeight: 600, color: 'var(--text-muted)', fontSize: '0.875rem' }}>Auth Req.</th>
                <th style={{ padding: '1rem', borderBottom: '1px solid var(--border-color)', fontWeight: 600, color: 'var(--text-muted)', fontSize: '0.875rem' }}>Status</th>
                <th style={{ padding: '1rem', borderBottom: '1px solid var(--border-color)', fontWeight: 600, color: 'var(--text-muted)', fontSize: '0.875rem' }}>Updated</th>
                <th style={{ padding: '1rem', borderBottom: '1px solid var(--border-color)', fontWeight: 600, color: 'var(--text-muted)', fontSize: '0.875rem', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredApps.map(app => (
                <tr key={app.id} style={{ borderBottom: '1px solid var(--border-color)', cursor: 'pointer', backgroundColor: selectedApp?.id === app.id ? '#f1f5f9' : 'white' }} onClick={() => setSelectedApp(app)} className="hover:bg-slate-50">
                  <td style={{ padding: '1rem' }}>
                    <div className="flex items-center gap-3">
                      <img src={app.iconUrl} alt="" style={{ width: '32px', height: '32px', borderRadius: '8px' }} />
                      <span style={{ fontWeight: 500 }}>{app.name}</span>
                    </div>
                  </td>
                  <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>{app.developer}</td>
                  <td style={{ padding: '1rem' }}>
                    <span className="badge">{app.category}</span>
                  </td>
                  <td style={{ padding: '1rem' }}>
                    {app.requiresDigestyLogin ? <CheckCircle size={16} color="#047857" /> : <ShieldAlert size={16} color="var(--text-muted)" />}
                  </td>
                  <td style={{ padding: '1rem' }}>
                    <span className={`badge ${app.status === 'Active' ? 'badge-active' : app.status === 'Pending' ? 'badge-pending' : 'badge-disabled'}`}>
                      {app.status}
                    </span>
                  </td>
                  <td style={{ padding: '1rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                    {app.updatedAt}
                  </td>
                  <td style={{ padding: '1rem', textAlign: 'right' }}>
                    <button className="btn btn-secondary" style={{ padding: '0.375rem 0.5rem' }}>
                      <Eye size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredApps.length === 0 && (
            <div style={{ padding: '4rem', textAlign: 'center', color: 'var(--text-muted)' }}>No apps match the filters.</div>
          )}
        </div>
      </div>

      {/* Side Panel for Details */}
      {selectedApp && (
        <div className="card" style={{ width: '350px', display: 'flex', flexDirection: 'column', height: '100%' }}>
          <div className="flex items-center justify-between" style={{ padding: '1.25rem', borderBottom: '1px solid var(--border-color)', backgroundColor: '#f8fafc' }}>
            <h3 style={{ fontWeight: 600 }}>Review Application</h3>
            <button onClick={() => setSelectedApp(null)} className="text-muted" style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
              <XCircle size={20} />
            </button>
          </div>
          
          <div style={{ padding: '1.5rem', flex: 1, overflowY: 'auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
              <img src={selectedApp.iconUrl} alt="" style={{ width: '80px', height: '80px', borderRadius: '20px', margin: '0 auto 1rem auto' }} />
              <h4 style={{ fontSize: '1.25rem', fontWeight: 600 }}>{selectedApp.name}</h4>
              <p className="text-muted text-sm" style={{ marginTop: '0.25rem' }}>{selectedApp.developer}</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
              <div>
                <div className="text-sm text-muted" style={{ marginBottom: '0.25rem' }}>Launch URL</div>
                <div style={{ fontSize: '0.875rem', padding: '0.5rem', backgroundColor: '#f1f5f9', borderRadius: '6px', fontFamily: 'monospace', wordBreak: 'break-all' }}>
                  {selectedApp.launchUrl}
                </div>
              </div>

              <div>
                <div className="text-sm text-muted" style={{ marginBottom: '0.25rem' }}>Description</div>
                <div style={{ fontSize: '0.875rem', lineHeight: 1.5 }}>{selectedApp.shortDescription}</div>
              </div>

              <div>
                <div className="text-sm text-muted" style={{ marginBottom: '0.25rem' }}>Status</div>
                <span className={`badge ${selectedApp.status === 'Active' ? 'badge-active' : selectedApp.status === 'Pending' ? 'badge-pending' : 'badge-disabled'}`}>
                  {selectedApp.status}
                </span>
              </div>
            </div>

            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <h5 style={{ fontWeight: 600, fontSize: '0.875rem', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Actions</h5>
              
              {selectedApp.status === 'Pending' && (
                <>
                  <button onClick={() => appState.updateAppStatus(selectedApp.id, 'Active')} className="btn prbtn" style={{ backgroundColor: '#16a34a', color: 'white', width: '100%', justifyContent: 'center' }}>
                    <ShieldCheck size={18} /> Approve Application
                  </button>
                  <button onClick={() => appState.updateAppStatus(selectedApp.id, 'Disabled')} className="btn btn-outline" style={{ width: '100%', justifyContent: 'center', borderColor: '#ef4444', color: '#ef4444' }}>
                    Reject
                  </button>
                </>
              )}
              
              {selectedApp.status === 'Active' && (
                <button onClick={() => appState.updateAppStatus(selectedApp.id, 'Disabled')} className="btn btn-outline" style={{ width: '100%', justifyContent: 'center' }}>
                  Disable Application
                </button>
              )}
              
              {selectedApp.status === 'Disabled' && (
                <button onClick={() => appState.updateAppStatus(selectedApp.id, 'Active')} className="btn btn-outline" style={{ width: '100%', justifyContent: 'center', color: '#16a34a', borderColor: '#16a34a' }}>
                  Enable Application
                </button>
              )}
              
              <button className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center' }}>
                Contact Developer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
