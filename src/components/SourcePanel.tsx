import { useState } from 'react';
import { 
  FileText, Link as LinkIcon, Upload, X, File, FileCode
} from 'lucide-react';

export interface SourceInfo {
  id: string;
  type: 'url' | 'pdf' | 'text';
  title: string;
  urlOrContent?: string;
  size?: string;
}

interface SourcePanelProps {
  sources: SourceInfo[];
  onAddSource: (source: SourceInfo) => void;
  onRemoveSource: (id: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export default function SourcePanel({ sources, onAddSource, onRemoveSource, isOpen, onClose }: SourcePanelProps) {
  const [activeTab, setActiveTab] = useState<'link' | 'text'>('link');
  const [inputValue, setInputValue] = useState('');

  const handleAdd = () => {
    if (!inputValue.trim()) return;
    
    // Simulate checking limit
    if (sources.length >= 10) {
      alert("Bạn đã đạt giới hạn 10 nguồn tài liệu cho Workspace này.");
      return;
    }

    const newSource: SourceInfo = {
      id: Math.random().toString(36).substring(7),
      type: activeTab === 'link' ? 'url' : 'text',
      title: activeTab === 'link' ? inputValue : 'Văn bản nháp...',
      urlOrContent: inputValue,
      size: activeTab === 'link' ? 'Link' : `${Math.round(inputValue.length / 1024)} KB`
    };

    onAddSource(newSource);
    setInputValue('');
  };

  const currentIcon = (type: string) => {
    if (type === 'url') return <LinkIcon size={18} className="source-icon" />;
    if (type === 'pdf') return <File size={18} className="source-icon" />;
    return <FileText size={18} className="source-icon" />;
  };

  return (
    <div className={`workspace-sidebar ${isOpen ? '' : 'collapsed'}`}>
      <div className="sidebar-header">
        <h3>Nguồn Tài Liệu ({sources.length}/10)</h3>
        <button onClick={onClose} style={{ color: '#64748b' }}><X size={20} /></button>
      </div>

      <div className="sidebar-content">
        {sources.length === 0 ? (
          <div style={{ textAlign: 'center', color: '#94a3b8', marginTop: '2rem', fontSize: '0.875rem' }}>
            <FileCode size={32} style={{ margin: '0 auto 1rem', opacity: 0.5 }} />
            <p>Chưa có tài liệu nào.</p>
            <p style={{ fontSize: '0.75rem', marginTop: '0.5rem' }}>Thêm Link HOẶC Tải File để bắt đầu Digest.</p>
          </div>
        ) : (
          sources.map(src => (
            <div key={src.id} className="source-item relative group">
              {currentIcon(src.type)}
              <div className="source-info">
                <div className="source-title">{src.title}</div>
                <div className="source-meta">{src.size || src.type.toUpperCase()}</div>
              </div>
              <button 
                onClick={() => onRemoveSource(src.id)}
                style={{ color: '#ef4444', opacity: 0, position: 'absolute', right: '0.75rem' }} 
                className="group-hover:opacity-100 transition-opacity"
              >
                <X size={16} />
              </button>
            </div>
          ))
        )}
      </div>

      <div className="add-source-section">
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
          <button 
            style={{ color: activeTab === 'link' ? '#dc2626' : '#64748b', fontSize: '0.875rem', fontWeight: 500, paddingBottom: '0.25rem', borderBottom: activeTab === 'link' ? '2px solid #dc2626' : 'none' }}
            onClick={() => setActiveTab('link')}
          >
            Thêm Link
          </button>
          <button 
             style={{ color: activeTab === 'text' ? '#dc2626' : '#64748b', fontSize: '0.875rem', fontWeight: 500, paddingBottom: '0.25rem', borderBottom: activeTab === 'text' ? '2px solid #dc2626' : 'none' }}
            onClick={() => setActiveTab('text')}
          >
            Văn bản
          </button>
        </div>

        <input 
          type="text" 
          className="light-input" 
          placeholder={activeTab === 'link' ? "Nhập HTTPS Link..." : "Dán văn bản..."}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
        />
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button className="light-btn-primary" onClick={handleAdd}>
            Thêm
          </button>
          <button style={{ backgroundColor: '#ffffff', color: '#64748b', border: '1px dashed #cbd5e1', borderRadius: '0.5rem', width: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }} className="hover:border-red-500 hover:text-red-500" title="Tải lên PDF/Docx (Giả lập)">
            <Upload size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
