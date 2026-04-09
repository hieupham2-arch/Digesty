import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Book, FileText, ListChecks, ChevronRight, Menu, X, ArrowLeft, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import Mermaid from '../components/Mermaid';

const DOCS = [
  { id: 'business', title: 'Business PRD', icon: Book, file: 'digest_prd_business.md' },
  { id: 'technical', title: 'Technical PRD', icon: FileText, file: 'digest_prd_technical.md' },
  { id: 'backlog', title: 'Product Backlog', icon: ListChecks, file: 'digest_userstory_backlog.md' },
  { id: 'slangsty', title: '✦ Slangsty PRD (EN)', icon: Sparkles, file: 'slangsty_prd.md' },
  { id: 'slangsty_vi', title: '✦ Slangsty PRD (VI)', icon: Sparkles, file: 'slangsty_prd_vi.md' }
];

const Docs: React.FC = () => {
  const [activeDoc, setActiveDoc] = useState(DOCS[0]);
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [zoomedSvg, setZoomedSvg] = useState<string | null>(null);

  useEffect(() => {
    const handleZoom = (e: any) => {
      setZoomedSvg(e.detail.svg);
    };
    window.addEventListener('zoom-diagram', handleZoom);
    return () => window.removeEventListener('zoom-diagram', handleZoom);
  }, []);

  useEffect(() => {
    setLoading(true);
    fetch(`/docs/${activeDoc.file}`)
      .then(res => res.text())
      .then(text => {
        setContent(text);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch doc:', err);
        setLoading(false);
      });
  }, [activeDoc]);

  return (
    <div className="docs-portal" style={{
      display: 'flex',
      minHeight: 'calc(100vh - 60px)',
      background: '#f8fafc',
      position: 'relative'
    }}>
      {/* Mobile Sidebar Toggle */}
      <button 
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          background: '#7c3aed',
          color: 'white',
          width: '3.5rem',
          height: '3.5rem',
          borderRadius: '50%',
          display: 'none', // Hidden on desktop
          zIndex: 100,
          boxShadow: '0 10px 25px rgba(124, 58, 237, 0.4)',
          justifyContent: 'center',
          alignItems: 'center'
        }}
        className="mobile-only"
      >
        {isSidebarOpen ? <X /> : <Menu />}
      </button>

      {/* Sidebar */}
      <aside style={{
        width: isSidebarOpen ? '280px' : '0',
        background: 'white',
        borderRight: '1px solid #e2e8f0',
        padding: isSidebarOpen ? '2rem 1.5rem' : '0',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        overflow: 'hidden',
        position: 'sticky',
        top: '60px',
        height: 'calc(100vh - 60px)',
        zIndex: 40,
        flexShrink: 0
      }}>
        <div style={{ marginBottom: '2rem' }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#64748b', fontSize: '0.85rem', fontWeight: 600, marginBottom: '1.5rem' }}>
            <ArrowLeft size={16} /> Quay lại Trang chủ
          </Link>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1e1b4b', marginBottom: '0.5rem' }}>
            Tài liệu Dự án
          </h2>
          <p style={{ fontSize: '0.75rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 700 }}>
            Digesty Workspace
          </p>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {DOCS.map(doc => {
            const Icon = doc.icon;
            const isActive = activeDoc.id === doc.id;
            return (
              <button
                key={doc.id}
                onClick={() => setActiveDoc(doc)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.85rem 1rem',
                  borderRadius: '0.75rem',
                  width: '100%',
                  textAlign: 'left',
                  background: isActive ? '#f5f3ff' : 'transparent',
                  color: isActive ? '#7c3aed' : '#64748b',
                  fontWeight: isActive ? 700 : 500,
                  transition: '0.2s',
                  border: 'none',
                  whiteSpace: 'nowrap'
                }}
              >
                <Icon size={20} />
                <span style={{ fontSize: '0.9rem' }}>{doc.title}</span>
                {isActive && <ChevronRight size={16} style={{ marginLeft: 'auto' }} />}
              </button>
            );
          })}
        </nav>

        <div style={{
          marginTop: 'auto',
          padding: '1.5rem',
          background: 'linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)',
          borderRadius: '1rem',
          color: 'white',
          fontSize: '0.8rem'
        }}>
          <div style={{ fontWeight: 800, marginBottom: '0.5rem' }}>Docs-as-Code</div>
          <p style={{ opacity: 0.9, lineHeight: 1.4 }}>
            Tài liệu này được render trực tiếp từ Markdown để đảm bảo tính nhất quán và đầy đủ.
          </p>
        </div>
      </aside>

      {/* Main Content Area */}
      <main style={{
        flex: 1,
        padding: '3rem 4rem',
        maxWidth: '1000px',
        margin: '0 auto',
        overflowY: 'auto',
        background: 'white'
      }}>
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ width: '40px', height: '40px', border: '4px solid #f1f5f9', borderTopColor: '#7c3aed', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
            <p style={{ color: '#94a3b8', fontWeight: 600 }}>Đang tải tài liệu...</p>
          </div>
        ) : (
          <article className="markdown-content" style={{ animation: 'fadeIn 0.4s' }}>
            <ReactMarkdown 
              remarkPlugins={[remarkGfm]}
              components={{
                code({ node, inline, className, children, ...props }: any) {
                  const match = /language-(\w+)/.exec(className || '');
                  if (!inline && match && match[1] === 'mermaid') {
                    return <Mermaid chart={String(children).replace(/\n$/, '')} />;
                  }
                  return (
                    <code className={className} {...props} style={{ 
                      background: '#f1f5f9', 
                      padding: '0.2rem 0.4rem', 
                      borderRadius: '4px',
                      fontSize: '0.85em',
                      color: '#475569'
                    }}>
                      {children}
                    </code>
                  );
                },
                h1: ({ children }) => <h1 style={{ fontSize: '2.5rem', fontWeight: 900, color: '#1e1b4b', marginBottom: '2rem', borderBottom: '4px solid #f5f3ff', paddingBottom: '1rem' }}>{children}</h1>,
                h2: ({ children }) => <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#1e1b4b', marginTop: '3rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}><span style={{ width: '4px', height: '24px', background: '#7c3aed', borderRadius: '2px' }} />{children}</h2>,
                h3: ({ children }) => <h3 style={{ fontSize: '1.35rem', fontWeight: 700, color: '#334155', marginTop: '2.5rem', marginBottom: '1rem' }}>{children}</h3>,
                p: ({ children }) => <p style={{ fontSize: '1.05rem', color: '#475569', lineHeight: 1.7, marginBottom: '1.25rem' }}>{children}</p>,
                ul: ({ children }) => <ul style={{ paddingLeft: '1.5rem', marginBottom: '1.5rem', listStyleType: 'disc' }}>{children}</ul>,
                li: ({ children }) => <li style={{ marginBottom: '0.5rem', color: '#475569', lineHeight: 1.6 }}>{children}</li>,
                table: ({ children }) => (
                  <div style={{ overflowX: 'auto', marginBottom: '2rem', borderRadius: '0.75rem', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>{children}</table>
                  </div>
                ),
                thead: ({ children }) => <thead style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0' }}>{children}</thead>,
                th: ({ children }) => <th style={{ padding: '0.75rem 1rem', fontWeight: 700, color: '#1e1b4b' }}>{children}</th>,
                td: ({ children }) => <td style={{ padding: '0.75rem 1rem', borderBottom: '1px solid #f1f5f9', color: '#475569' }}>{children}</td>,
                blockquote: ({ children }) => (
                  <blockquote style={{ 
                    borderLeft: '4px solid #7c3aed', 
                    background: '#f5f3ff', 
                    padding: '1rem 1.5rem', 
                    borderRadius: '0 0.75rem 0.75rem 0',
                    margin: '2rem 0',
                    fontStyle: 'italic',
                    color: '#5b21b6'
                  }}>
                    {children}
                  </blockquote>
                )
              }}
            >
              {content}
            </ReactMarkdown>
          </article>
        )}
      </main>

      {/* Zoom Modal Overlay */}
      {zoomedSvg && (
        <div 
          onClick={() => setZoomedSvg(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.8)',
            backdropFilter: 'blur(8px)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem',
            cursor: 'zoom-out',
            animation: 'fadeIn 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
          }}
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'white',
              padding: '2rem',
              borderRadius: '1.5rem',
              maxWidth: '95vw',
              maxHeight: '90vh',
              overflow: 'auto',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
              position: 'relative',
              cursor: 'default'
            }}
          >
            <button 
              onClick={() => setZoomedSvg(null)}
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                padding: '0.5rem',
                borderRadius: '50%',
                background: '#f1f5f9',
                color: '#64748b'
              }}
              className="close-hover"
            >
              <X size={20} />
            </button>
            <div 
              style={{ width: '100%', height: '100%' }}
              dangerouslySetInnerHTML={{ __html: zoomedSvg }} 
            />
          </div>
        </div>
      )}

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .markdown-content table tr:last-child td { border-bottom: none; }
        .markdown-content blockquote p { margin-bottom: 0; }
        @media (max-width: 1024px) {
          .docs-portal aside { position: fixed; height: calc(100vh - 60px); }
          .mobile-only { display: flex !important; }
        }
        .close-hover:hover { background: #e2e8f0 !important; }
        .cursor-zoom-in:hover { transform: translateY(-2px); }
      `}</style>
    </div>
  );
};

export default Docs;
