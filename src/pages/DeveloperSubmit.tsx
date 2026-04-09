import React, { useState } from 'react';
import { CATEGORIES, appState } from '../data/mockData';
import { Save, Send, ShieldAlert, Link as LinkIcon, Info } from 'lucide-react';

export default function DeveloperSubmit() {
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    description: '',
    category: 'Productivity',
    iconUrl: '',
    launchUrl: '',
    allowedDomains: '',
    requiresAuth: true,
    allowStandalone: false,
    version: '1.0.0',
    contactEmail: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = type === 'checkbox' ? (e.target as HTMLInputElement).checked : undefined;
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newApp = {
      id: `app-${Date.now()}`,
      name: formData.name,
      developer: formData.contactEmail.split('@')[0] || "Unknown",
      category: formData.category,
      shortDescription: formData.description,
      fullDescription: formData.description,
      tags: [],
      rating: 0,
      activeUsers: 0,
      iconUrl: formData.iconUrl || `https://api.dicebear.com/7.x/shapes/svg?seed=${formData.slug}&backgroundColor=94a3b8`,
      launchUrl: formData.launchUrl,
      screenshots: ["https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop"],
      supportsStandalone: formData.allowStandalone,
      requiresDigestyLogin: formData.requiresAuth,
      status: 'Pending' as const,
      version: formData.version,
      updatedAt: new Date().toISOString().split('T')[0]
    };
    appState.addApp(newApp);
    alert('Application submitted for review (Mock functionality)! Check the Admin portal to approve it.');
  };

  const handleSaveDraft = () => {
    alert('Draft saved (Mock functionality)');
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', paddingBottom: '4rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>Submit Mini App</h1>
        <p className="text-muted" style={{ fontSize: '1.125rem' }}>Register your app to be embedded and distributed within Digesty.</p>
      </div>

      <div className="card" style={{ padding: '2rem' }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Section 1: Basic Info */}
          <section>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-color)', marginBottom: '1.5rem' }}>Basic Information</h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
              <div>
                <label className="text-sm" style={{ fontWeight: 500, display: 'block', marginBottom: '0.5rem' }}>App Name *</label>
                <input required type="text" name="name" className="input-field" value={formData.name} onChange={handleChange} placeholder="e.g. Acme Planner" />
              </div>
              <div>
                <label className="text-sm" style={{ fontWeight: 500, display: 'block', marginBottom: '0.5rem' }}>App Slug *</label>
                <input required type="text" name="slug" className="input-field" value={formData.slug} onChange={handleChange} placeholder="acme-planner" />
                <p className="text-sm text-muted" style={{ marginTop: '0.25rem' }}>Used in URLs: digesty.com/apps/acme-planner</p>
              </div>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label className="text-sm" style={{ fontWeight: 500, display: 'block', marginBottom: '0.5rem' }}>Short Description *</label>
              <textarea required name="description" className="input-field" value={formData.description} onChange={handleChange} rows={3} placeholder="A brief summary of what your app does..."></textarea>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <div>
                <label className="text-sm" style={{ fontWeight: 500, display: 'block', marginBottom: '0.5rem' }}>Category *</label>
                <select required name="category" className="input-field" value={formData.category} onChange={handleChange}>
                  {CATEGORIES.filter(c => c !== 'All').map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-sm" style={{ fontWeight: 500, display: 'block', marginBottom: '0.5rem' }}>Icon URL *</label>
                <input required type="url" name="iconUrl" className="input-field" value={formData.iconUrl} onChange={handleChange} placeholder="https://..." />
              </div>
            </div>
          </section>

          {/* Section 2: Integration & Hosting */}
          <section>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-color)', marginBottom: '1.5rem' }}>Integration & Hosting</h2>
            
            <div style={{ padding: '1rem', backgroundColor: '#f0f9ff', borderRadius: '8px', border: '1px solid #bae6fd', marginBottom: '1.5rem' }}>
              <div className="flex items-start gap-2">
                <Info size={20} className="text-accent-red" style={{ flexShrink: 0, marginTop: '2px' }} />
                <p className="text-sm" style={{ color: '#0369a1', lineHeight: 1.5 }}>
                  Phase 1 applications are self-hosted by the developer. Digesty will map to your provided <strong>Launch URL</strong> inside an iframe.
                </p>
              </div>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label className="text-sm" style={{ fontWeight: 500, display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <LinkIcon size={16} className="text-muted" /> Launch URL *
              </label>
              <input required type="url" name="launchUrl" className="input-field" value={formData.launchUrl} onChange={handleChange} placeholder="https://your-domain.com/app" />
              <p className="text-sm text-muted" style={{ marginTop: '0.25rem' }}>The entry point where Digesty will embed your application.</p>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label className="text-sm" style={{ fontWeight: 500, display: 'block', marginBottom: '0.5rem' }}>Allowed Domains (CORS/Whitelist)</label>
              <input type="text" name="allowedDomains" className="input-field" value={formData.allowedDomains} onChange={handleChange} placeholder="e.g. *.your-domain.com" />
            </div>

            <div className="flex flex-col gap-4">
              <label className="flex items-center gap-3 cursor-pointer" style={{ padding: '1rem', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
                <input type="checkbox" name="requiresAuth" checked={formData.requiresAuth} onChange={handleChange} style={{ width: '18px', height: '18px' }} />
                <div>
                  <div style={{ fontWeight: 500, marginBottom: '0.25rem' }}>Requires Digesty Authentication Token</div>
                  <p className="text-sm text-muted">Pass a short-lived token to your Launch URL to authenticate users contextually.</p>
                </div>
              </label>

              <label className="flex items-center gap-3 cursor-pointer" style={{ padding: '1rem', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
                <input type="checkbox" name="allowStandalone" checked={formData.allowStandalone} onChange={handleChange} style={{ width: '18px', height: '18px' }} />
                <div>
                  <div style={{ fontWeight: 500, marginBottom: '0.25rem' }}>Allow Standalone Access</div>
                  <p className="text-sm text-muted">Users can launch this app outside of the Digesty shell.</p>
                </div>
              </label>
            </div>
          </section>

          {/* Section 3: Admin & Review */}
          <section>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-color)', marginBottom: '1.5rem' }}>Version & Support</h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <div>
                <label className="text-sm" style={{ fontWeight: 500, display: 'block', marginBottom: '0.5rem' }}>Initial Version</label>
                <input required type="text" name="version" className="input-field" value={formData.version} onChange={handleChange} />
              </div>
              <div>
                <label className="text-sm" style={{ fontWeight: 500, display: 'block', marginBottom: '0.5rem' }}>Contact Email *</label>
                <input required type="email" name="contactEmail" className="input-field" value={formData.contactEmail} onChange={handleChange} placeholder="dev@your-domain.com" />
                <p className="text-sm text-muted" style={{ marginTop: '0.25rem' }}>Used for review feedback and platform updates.</p>
              </div>
            </div>
          </section>

          {/* Actions */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem', paddingTop: '2rem', borderTop: '1px solid var(--border-color)' }}>
            <div className="flex items-center gap-2 text-sm text-muted">
              <ShieldAlert size={16} /> All apps are subject to review.
            </div>
            <div className="flex gap-3">
              <button type="button" onClick={handleSaveDraft} className="btn btn-secondary" style={{ padding: '0.75rem 1.5rem' }}>
                <Save size={18} /> Save Draft
              </button>
              <button type="submit" className="btn btn-primary" style={{ padding: '0.75rem 1.5rem' }}>
                <Send size={18} fill="currentColor" /> Submit for Review
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
