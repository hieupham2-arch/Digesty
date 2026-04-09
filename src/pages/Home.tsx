import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Star, Users, Play, BookOpen, Trophy, Sparkles, RefreshCw, Upload } from 'lucide-react';
import { appState, CATEGORIES, MiniApp } from '../data/mockData';

export default function Home() {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [apps, setApps] = useState(appState.apps);
  const [previewState, setPreviewState] = useState<'idle' | 'loading' | 'result'>('idle');
  const [loadingStep, setLoadingStep] = useState(0);
  const [previewUrl, setPreviewUrl] = useState('');

  useEffect(() => {
    const unsubscribe = appState.subscribe(() => {
      setApps([...appState.apps]);
    });
    return unsubscribe;
  }, []);

  const filteredApps = apps.filter(app => {
    const matchesSearch = app.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          app.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || app.category === selectedCategory;
    return matchesSearch && matchesCategory && app.status === 'Active';
  });

  const handleStartPreview = (name?: string) => {
    const finalName = name || previewUrl.trim();
    if (!finalName) return;
    
    setPreviewUrl(finalName);
    setPreviewState('loading');
    setLoadingStep(0);
    
    // Simulate multi-step loading
    const steps = [
      "🔍 Đang trích xuất nội dung...",
      "🧱 Đang xây dựng Vector Embeddings...",
      "🧠 AI đang tổng hợp insights...",
      "✨ Hoàn tất!"
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep++;
      setLoadingStep(currentStep);
      if (currentStep >= steps.length - 1) {
        clearInterval(interval);
        setTimeout(() => setPreviewState('result'), 800);
      }
    }, 1000);
  };

  const handleFileClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleStartPreview(file.name);
    }
  };

  const handleDeepDive = () => {
    localStorage.setItem('pending_teaser_file', previewUrl);
    navigate('/digest');
  };

  const featuredApp = apps.find(app => app.id === 'app-1');

  return (
    <div className="home-page" style={{ paddingBottom: '3rem' }}>
      
      {/* Hidden File Input */}
      <input 
        type="file" 
        ref={fileInputRef} 
        style={{ display: 'none' }} 
        onChange={handleFileChange}
        accept=".pdf,.docx,.txt"
      />

      {/* === TRẠM VIẾT SNEAK PEEK HERO SECTION === */}
      <section style={{
        marginBottom: '3rem',
        background: 'linear-gradient(120deg, #f8f4ff 0%, #e8f0fe 100%)',
        borderRadius: '1.5rem',
        overflow: 'hidden',
        border: '1px solid rgba(124,58,237,0.12)'
      }}>
        <div style={{ padding: '2rem 2rem 0 2rem', display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
          <div style={{ background: '#7c3aed', color: 'white', padding: '0.5rem 1rem', borderRadius: '99px', fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.08em' }}>
            DIGESTY TRẠM VIẾT ✨
          </div>
          <span style={{ fontSize: '0.85rem', color: '#64748b' }}>Nghiên cứu & Viết thông minh cùng AI</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 0 }}>
          {/* Left — Pitch */}
          <div style={{ padding: '1.5rem 2rem 2rem 2rem' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 900, lineHeight: 1.2, marginBottom: '1rem', color: '#1e1b4b' }}>
              Từ đọc hiểu thông minh<br/>đến sáng tạo chuyên sâu
            </h2>
            <p style={{ color: '#64748b', lineHeight: 1.6, marginBottom: '1.5rem', fontSize: '0.9rem' }}>
              Sử dụng <b>Digest</b> để tóm lược tài liệu & hỏi đáp nhanh. Sau đó chuyển sang <b>Trạm Viết</b> để dùng 9 Studio Tools biến ý tưởng thành Sơ đồ tư duy, Flashcards, Quiz, Báo cáo…
            </p>

            {/* Tools Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.5rem', marginBottom: '1.5rem' }}>
              {[
                { icon: '🧠', name: 'Sơ đồ tư duy' },
                { icon: '📋', name: 'Flashcards' },
                { icon: '✏️', name: 'Trắc nghiệm' },
                { icon: '📰', name: 'Báo cáo sâu' },
                { icon: '🗣️', name: 'Tranh biện' },
                { icon: '🎨', name: 'Truyện tranh' },
              ].map(t => (
                <div key={t.name} style={{
                  background: 'white', borderRadius: '0.75rem', padding: '0.6rem',
                  display: 'flex', alignItems: 'center', gap: '0.4rem',
                  fontSize: '0.75rem', fontWeight: 600, color: '#374151',
                  boxShadow: '0 1px 4px rgba(0,0,0,0.06)'
                }}>
                  <span>{t.icon}</span>{t.name}
                </div>
              ))}
            </div>

            <Link to="/letter" style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              background: '#7c3aed', color: 'white', padding: '0.85rem 1.75rem',
              borderRadius: '99px', fontWeight: 800, fontSize: '0.95rem',
              textDecoration: 'none', boxShadow: '0 4px 20px rgba(124,58,237,0.35)',
              transition: '0.2s'
            }}>
              Khám phá ngay <BookOpen size={18} />
            </Link>
          </div>

          {/* Right — Interactive App Preview */}
          <div style={{
            background: 'white',
            borderRadius: '1rem 0 0 0',
            padding: '1.25rem',
            margin: '1rem 0 0 0',
            boxShadow: '-4px -4px 20px rgba(0,0,0,0.06)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem',
            minHeight: '320px',
            overflow: 'hidden',
            position: 'relative'
          }}>
            {previewState === 'idle' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', height: '100%', justifyContent: 'center' }}>
                <div style={{ textAlign: 'center', marginBottom: '0.5rem' }}>
                   <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🎯</div>
                   <div style={{ fontWeight: 700, color: '#1e1b4b' }}>Trải nghiệm nhanh</div>
                   <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Dán link hoặc chọn tài liệu để AI phân tích ngay</div>
                </div>
                <div style={{ position: 'relative' }}>
                  <input 
                    type="text" 
                    placeholder="Dán link bài viết (vd: blog.cloudflare.com)..."
                    value={previewUrl}
                    onChange={(e) => setPreviewUrl(e.target.value)}
                    style={{
                      width: '100%', padding: '0.85rem 1rem', borderRadius: '0.75rem',
                      border: '2px solid #f1f5f9', background: '#f8fafc',
                      fontSize: '0.85rem', outline: 'none', transition: '0.2s'
                    }}
                    onKeyDown={(e) => e.key === 'Enter' && handleStartPreview()}
                  />
                  <button 
                    onClick={() => handleStartPreview()}
                    style={{
                      position: 'absolute', right: '6px', top: '6px',
                      background: previewUrl.trim() ? '#dc2626' : '#94a3b8',
                      color: 'white', border: 'none', padding: '0.5rem 1rem',
                      borderRadius: '0.5rem', fontWeight: 700, fontSize: '0.75rem',
                      cursor: 'pointer'
                    }}
                  >
                    Thử ngay
                  </button>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: 0.6 }}>
                   <div style={{ flex: 1, height: '1px', background: '#e2e8f0' }} />
                   <span style={{ fontSize: '0.7rem', fontWeight: 600 }}>HOẶC</span>
                   <div style={{ flex: 1, height: '1px', background: '#e2e8f0' }} />
                </div>
                <button 
                  onClick={handleFileClick}
                  style={{
                    background: 'white', border: '2px dashed #cbd5e1', padding: '1rem',
                    borderRadius: '0.75rem', color: '#64748b', fontSize: '0.8rem',
                    fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                    cursor: 'pointer'
                  }}
                >
                  <Upload size={16} /> Chọn File (PDF, Docx...)
                </button>
              </div>
            )}

            {previewState === 'loading' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', height: '100%', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
                <div className="preview-loader" style={{ position: 'relative', width: '60px', height: '60px' }}>
                   <RefreshCw className="animate-spin" size={60} color="#dc2626" style={{ opacity: 0.1 }} />
                   <Sparkles size={24} color="#dc2626" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} />
                </div>
                <div>
                   <div style={{ fontWeight: 800, color: '#1e1b4b', marginBottom: '0.5rem' }}>Đang xử lý tài liệu...</div>
                   <div style={{ fontSize: '0.85rem', color: '#dc2626', fontWeight: 600, minHeight: '1.2em' }}>
                     {[
                       "🔍 Đang trích xuất nội dung...",
                       "🧱 Đang xây dựng Vector Embeddings...",
                       "🧠 AI đang tổng hợp insights...",
                       "✨ Hoàn tất!"
                     ][loadingStep]}
                   </div>
                </div>
                <div style={{ width: '80%', height: '6px', background: '#f1f5f9', borderRadius: '3px', overflow: 'hidden' }}>
                   <div style={{ width: `${(loadingStep + 1) * 25}%`, height: '100%', background: '#dc2626', transition: '0.5s' }} />
                </div>
              </div>
            )}

            {previewState === 'result' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', animation: 'fadeIn 0.5s' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                   <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }} />
                   <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>Tài liệu đã sẵn sàng</span>
                </div>
                <div style={{ background: '#f8fafc', borderRadius: '0.75rem', padding: '0.75rem 1rem', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#ede9fe', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', flexShrink: 0 }}>📄</div>
                  <div style={{ overflow: 'hidden' }}>
                    <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#1e1b4b', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>{previewUrl}</div>
                    <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>Processed by Digesty AI</div>
                  </div>
                </div>
                <div style={{ background: '#f0fdf4', borderRadius: '0.75rem', padding: '1rem', borderLeft: '4px solid #22c55e' }}>
                   <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#166534', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                     <Sparkles size={14} /> AI DIGEST SUMMARY:
                   </div>
                   <div style={{ fontSize: '0.75rem', color: '#166534', lineHeight: 1.5 }}>
                     Tài liệu này đề cập đến nội dung về <b>{previewUrl}</b>. AI đã trích xuất 3 luận điểm chính: (1) Tối ưu hóa hiệu suất, (2) Khả năng mở rộng hệ thống, và (3) Tầm nhìn chiến lược dài hạn...
                   </div>
                </div>
                
                <button 
                  onClick={handleDeepDive}
                  style={{
                    marginTop: '0.5rem', background: '#1e1b4b', color: 'white',
                    padding: '0.75rem', borderRadius: '0.75rem', textAlign: 'center',
                    fontSize: '0.8rem', fontWeight: 700, textDecoration: 'none',
                    boxShadow: '0 4px 12px rgba(30,27,75,0.2)', cursor: 'pointer',
                    border: 'none', width: '100%'
                  }}
                >
                  Bắt đầu phân tích sâu →
                </button>
                
                <button 
                  onClick={() => setPreviewState('idle')}
                  style={{ background: 'none', border: 'none', color: '#94a3b8', fontSize: '0.7rem', fontWeight: 600, cursor: 'pointer' }}
                >
                  Thử tài liệu khác
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Core Services Section */}
      <section style={{ marginBottom: '3rem' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem' }}>Dịch vụ tiêu biểu</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          <Link to="/digest" className="card card-hover" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', border: '1px solid rgba(59, 130, 246, 0.2)' }}>
             <div className="flex items-center gap-3">
                <div style={{ background: '#3b82f6', color: 'white', padding: '0.6rem', borderRadius: '12px', display: 'flex' }}><BookOpen size={24}/></div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Digest</h3>
             </div>
             <p className="text-sm" style={{ color: 'var(--text-muted)', lineHeight: 1.5 }}>Tóm tắt tài liệu thông minh, tra cứu nhanh insights từ nhiều nguồn với công nghệ RAG tiên tiến.</p>
             <div style={{ marginTop: 'auto', color: '#3b82f6', fontWeight: 600, fontSize: '0.9rem' }}>Đọc nhanh ngay →</div>
          </Link>

          <Link to="/letter" className="card card-hover" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', border: '1px solid rgba(124, 58, 237, 0.2)' }}>
             <div className="flex items-center gap-3">
                <div style={{ background: '#7c3aed', color: 'white', padding: '0.6rem', borderRadius: '12px', display: 'flex' }}><Sparkles size={24}/></div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Trạm Viết</h3>
             </div>
             <p className="text-sm" style={{ color: 'var(--text-muted)', lineHeight: 1.5 }}>Không gian sáng tạo chuyên sâu với hệ sinh thái 9 Studio Tools giúp biến ý tưởng thành nội dung chuyên nghiệp.</p>
             <div style={{ marginTop: 'auto', color: '#7c3aed', fontWeight: 600, fontSize: '0.9rem' }}>Bắt đầu viết →</div>
          </Link>

          <Link to="/football" className="card card-hover" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', border: '1px solid rgba(0, 226, 138, 0.2)' }}>
             <div className="flex items-center gap-3">
                <div style={{ background: '#00e28a', color: 'white', padding: '0.6rem', borderRadius: '12px', display: 'flex' }}><Trophy size={24}/></div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Bóng đá</h3>
             </div>
             <p className="text-sm" style={{ color: 'var(--text-muted)', lineHeight: 1.5 }}>Dự đoán tỉ số Ngoại hạng Anh, soi kèo cùng AI XAI và nhận thưởng Credit hấp dẫn.</p>
             <div style={{ marginTop: 'auto', color: '#00e28a', fontWeight: 600, fontSize: '0.9rem' }}>Vào sân ngay →</div>
          </Link>

          <Link to="/tarot" className="card card-hover" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', border: '1px solid rgba(212, 175, 55, 0.2)' }}>
             <div className="flex items-center gap-3">
                <div style={{ background: '#d4af37', color: 'white', padding: '0.6rem', borderRadius: '12px', display: 'flex' }}><Star size={24}/></div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Tarot AI</h3>
             </div>
             <p className="text-sm" style={{ color: 'var(--text-muted)', lineHeight: 1.5 }}>Rút bài hàng ngày, giải mã vận mệnh và nhận lời khuyên từ vũ trụ thông qua AI.</p>
             <div style={{ marginTop: 'auto', color: '#d4af37', fontWeight: 600, fontSize: '0.9rem' }}>Rút bài ngay →</div>
          </Link>
        </div>
      </section>


      <div className="flex justify-between items-center" style={{ marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.875rem', fontWeight: 700, marginBottom: '0.5rem' }}>Mini Apps</h1>
          <p className="text-muted">Discover and embed powerful tools directly in your workspace.</p>
        </div>
        
        <div className="search-bar-container" style={{ width: '300px' }}>
          <Search size={18} className="text-muted" />
          <input 
            type="text" 
            placeholder="Search apps..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Featured Section */}
      {featuredApp && selectedCategory === 'All' && !searchQuery && (
        <section style={{ marginBottom: '3rem' }}>
          <div className="card" style={{ display: 'flex', overflow: 'hidden', padding: '0' }}>
            <div style={{ flex: 1, padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div className="flex items-center gap-2" style={{ marginBottom: '1rem' }}>
                <span className="badge" style={{ backgroundColor: 'var(--accent-red)', color: 'white' }}>Featured</span>
                <span className="text-sm text-muted">{featuredApp.category}</span>
              </div>
              <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1rem' }}>{featuredApp.name}</h2>
              <p style={{ fontSize: '1.125rem', color: 'var(--text-muted)', marginBottom: '1.5rem', maxWidth: '600px' }}>
                {featuredApp.fullDescription}
              </p>
              <div className="flex items-center gap-4">
                <Link to={`/apps/${featuredApp.id}/play`} className="btn btn-primary" style={{ padding: '0.75rem 1.5rem', fontSize: '1rem' }}>
                  <Play size={18} fill="currentColor" /> Open App
                </Link>
                <Link to={`/apps/${featuredApp.id}`} className="btn btn-secondary">
                  View Details
                </Link>
              </div>
            </div>
            <div style={{ flex: 1, minHeight: '300px', backgroundImage: `url(${featuredApp.screenshots[0]})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
            </div>
          </div>
        </section>
      )}

      {/* Category Pills */}
      <div className="flex items-center gap-2" style={{ marginBottom: '2rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
        {CATEGORIES.map(cat => (
          <button 
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`badge ${selectedCategory === cat ? '' : 'text-muted'}`}
            style={selectedCategory === cat ? { backgroundColor: 'var(--accent-red)', color: 'white', padding: '0.375rem 1rem', fontSize: '0.875rem' } : { padding: '0.375rem 1rem', fontSize: '0.875rem' }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* App Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
        {filteredApps.map(app => (
          <AppCard key={app.id} app={app} />
        ))}
        {filteredApps.length === 0 && (
          <div style={{ gridColumn: '1 / -1', padding: '4rem 0', textAlign: 'center', color: 'var(--text-muted)' }}>
            <p>No mini apps found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function AppCard({ app }: { app: MiniApp }) {
  return (
    <div className="card card-hover" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="flex items-start justify-between" style={{ marginBottom: '1rem' }}>
        <img src={app.iconUrl} alt={app.name} style={{ width: '48px', height: '48px', borderRadius: '12px', flexShrink: 0 }} />
        <Link to={`/apps/${app.id}/play`} className="btn btn-primary text-sm" style={{ padding: '0.375rem 0.75rem', borderRadius: '20px' }}>
          Open
        </Link>
      </div>
      
      <div style={{ flex: 1 }}>
        <Link to={`/apps/${app.id}`}>
          <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '0.25rem' }}>{app.name}</h3>
        </Link>
        <p className="text-sm text-muted" style={{ marginBottom: '0.75rem' }}>by {app.developer}</p>
        <p className="text-sm" style={{ marginBottom: '1rem', lineHeight: 1.5, color: '#475569' }}>
          {app.shortDescription}
        </p>
        
        <div className="flex gap-2" style={{ marginBottom: '1rem', flexWrap: 'wrap' }}>
          {app.tags.map(tag => (
            <span key={tag} className="badge" style={{ fontSize: '0.7rem' }}>{tag}</span>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between text-sm text-muted" style={{ paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
        <div className="flex items-center gap-1">
          <Star size={14} className="text-accent-red" fill="currentColor" />
          <span style={{ fontWeight: 500, color: 'var(--text-main)' }}>{app.rating}</span>
        </div>
        <div className="flex items-center gap-1">
          <Users size={14} />
          <span>{(app.activeUsers / 1000).toFixed(1)}k users</span>
        </div>
      </div>
    </div>
  );
}
