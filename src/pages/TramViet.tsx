import { useState, useRef, useEffect } from 'react';
import { 
  Mail, Share2, Lightbulb, BookOpen, 
  Sparkles, PenTool, Copy, Edit3, Loader2,
  X, Plus, Search, ChevronDown, ChevronUp, Wand2, Type, CheckCircle2, FileText, MoveRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { SlangStore, SlangWord } from '../data/mockData';
import './TramViet.css';

type TabType = 'Sửa' | 'Viết' | 'Dịch' | 'IELTS' | 'Digest' | 'Lịch sử';
type ToolId = 'email' | 'social' | 'outline' | 'essay' | 'slangsty';

interface ToolConfig {
  id: ToolId;
  label: string;
  icon: React.ReactNode;
}

const TOOLS: ToolConfig[] = [
  { id: 'email', label: 'Soạn Email/Đơn', icon: <Mail size={24} /> },
  { id: 'social', label: 'Viết bài MXH', icon: <Share2 size={24} /> },
  { id: 'outline', label: 'Tìm ý & Dàn bài', icon: <Lightbulb size={24} /> },
  { id: 'essay', label: 'Viết văn', icon: <BookOpen size={24} /> },
  { id: 'slangsty', label: 'Bắt Trend Slangsty', icon: <Sparkles size={24} /> }
];

export default function TramViet() {
  const navigate = useNavigate();
  
  const [activeTab, setActiveTab] = useState<TabType>('Viết');
  const [activeTool, setActiveTool] = useState<ToolId>('email');
  
  const [inputText, setInputText] = useState('Hôm nay đi làm thật sự là một ngày rắc rối và mệt mỏi. Sáng thì trễ giờ, chiều thì sếp mắng. Chẳng biết bao giờ mới được thăng chức để tự do làm chủ cuộc đời. Không muốn nói nhiều nữa, tóm lại là buồn!');
  const [configFormat, setConfigFormat] = useState('Theo dõi sau sự kiện');
  const [configTone, setConfigTone] = useState('Trang trọng');

  const [slangAutoTooltip, setSlangAutoTooltip] = useState<{ x: number, y: number, text: string } | null>(null);

  const [isGenerating, setIsGenerating] = useState(false);
  const [resultText, setResultText] = useState<string | null>(null);

  const [slangstyPopupPos, setSlangstyPopupPos] = useState<{x: number, y: number} | null>(null);
  const [selectedText, setSelectedText] = useState('');
  const [aiSuggestedSlangs, setAiSuggestedSlangs] = useState<SlangWord[]>([]);
  
  const [isBoardOpen, setIsBoardOpen] = useState(false);
  const [boardMode, setBoardMode] = useState<'normal' | 'replace'>('normal');
  const [searchSlangText, setSearchSlangText] = useState('');
  const [slangList, setSlangList] = useState<SlangWord[]>([]);
  const [expandedSlangId, setExpandedSlangId] = useState<string | null>(null);
  const [isAddSlangModalOpen, setIsAddSlangModalOpen] = useState(false);
  
  const [newSlang, setNewSlang] = useState({ word: '', definition: '', example: '', longExplanation: '', author: '' });

  const resultPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const unsubscribe = SlangStore.subscribe((data) => {
      setSlangList(data);
    });
    return () => {
      unsubscribe();
    };
  }, []);

  const handleSelectTool = (toolId: ToolId) => {
    setActiveTool(toolId);
    if (toolId === 'slangsty') {
      setConfigTone('Hài hước / Vibe Gen-Z');
    }
  };

  const highlightSlangs = (text: string) => {
    let newText = text;
    // Sort by length to replace longer slangs first
    const sortedSlangs = [...slangList].sort((a, b) => b.word.length - a.word.length);
    sortedSlangs.forEach(slang => {
      // Regex for Vietnamese word boundary simulation
      const escapeRegExp = (str: string) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(`(^|\\s|[.,!?\\[\\]()])(${escapeRegExp(slang.word)})(?=\\s|[.,!?\\[\\]()]|$)`, 'gi');
      newText = newText.replace(regex, `$1<span class="tv-slang-highlighted" data-definition="${slang.definition}">$2</span>`);
    });
    return newText;
  };

  const handleGenerate = () => {
    if (!inputText.trim()) {
      alert('Vui lòng nhập ý chính cần viết!');
      return;
    }
    
    setIsGenerating(true);
    setResultText(null);

    setTimeout(() => {
      setIsGenerating(false);
      let mockOutput = '';
      if (activeTool === 'slangsty') {
        mockOutput = `Bài đăng bắt trend: \n\nHê lô mấy ní, hôm nay đi làm tự nhiên thấy chằm kẽm ngang vì dính ngay thanh niên đồng nghiệp báo thủ. Người rõ rành rành red flag mà lại cứ hay ra vẻ, chán chả buồn nói. Nma thôi khum sao, cười một nụ cười vô tri rồi tự nhủ mình phải thật slay và keo lỳ để cuối năm flex quả thưởng Tết!\n\nTúm lại là mỏ hỗn vậy thôi chứ tâm tui thiện lành lắm. Xong gòi, đi ngủ! ⭐`;
      } else {
        mockOutput = `Hôm nay đi làm quả thực là một ngày đầy thử thách và mệt mỏi. Buổi sáng thì đi trễ, đến chiều lại bị cấp trên khiển trách. Đôi lúc tôi chỉ mong mỏi nhanh chóng thăng tiến để có thể định đoạt cuộc sống của chính mình. Suy cho cùng, quả là một ngày đáng buồn mà tôi không muốn nhắc lại thêm!`;
      }
      setResultText(highlightSlangs(mockOutput));
    }, 1500);
  };

  useEffect(() => {
    const handleSelection = () => {
      const selection = window.getSelection();
      if (resultText && selection && selection.toString().trim().length > 2) {
        const range = selection.getRangeAt(0);
        const rect = range.getBoundingClientRect();
        if (resultPanelRef.current && resultPanelRef.current.contains(selection.anchorNode)) {
             setSlangstyPopupPos({ x: rect.left + rect.width / 2, y: rect.top });
            setSelectedText(selection.toString());
            return;
        }
      }
      setSlangstyPopupPos(null);
    };

    document.addEventListener('mouseup', handleSelection);
    return () => document.removeEventListener('mouseup', handleSelection);
  }, [resultText]);

  const handleSlangstyifyInline = () => {
    if (!selectedText) return;
    setBoardMode('replace');
    
    // AI Mock Logic: Semantic Suggestion dựa trên bộ keyword
    const lowerText = selectedText.toLowerCase();
    let semanticMatches = slangList.filter(s => {
       const def = s.definition.toLowerCase();
       if ((lowerText.includes('mệt') || lowerText.includes('buồn') || lowerText.includes('chán')) && def.includes('mệt')) return true;
       if ((lowerText.includes('vô nghĩa') || lowerText.includes('linh tinh') || lowerText.includes('bậy')) && def.includes('sai')) return true;
       if (lowerText.includes('đẹp') && def.includes('chất')) return true;
       return false;
    });

    if (semanticMatches.length < 2) {
       // Fallback nếu không khớp bối cảnh, random 2 từ
       semanticMatches = slangList.slice(0, 2);
    }
    setAiSuggestedSlangs(semanticMatches.slice(0, 2));

    setIsBoardOpen(true);
    setSlangstyPopupPos(null);
  };

  const handleSlangWriteWord = (slang: SlangWord) => {
    setActiveTab('Viết');
    handleSelectTool('slangsty');
    setInputText(`Viết đoạn văn sử dụng từ lóng: ${slang.word} (${slang.definition})`);
    setIsBoardOpen(false);
  };

  const handleSlangInsert = (slang: SlangWord) => {
    if (resultText) {
      setResultText(`${resultText} ${slang.word}`);
    } else {
      setResultText(slang.word);
    }
    setIsBoardOpen(false);
  };

  const handleSlangReplace = (slang: SlangWord) => {
    if (!selectedText || !resultText) return;
    setIsBoardOpen(false);
    setIsGenerating(true); // Kích hoạt UI loading để mô phỏng Rewrite ngữ cảnh

    setTimeout(() => {
       setIsGenerating(false);
       const replaceId = `slang-replace-${Date.now()}`;
       const replaceSpan = `<span id="${replaceId}" class="slang-magical-replace" title="Nhấp để hoàn tác về chữ '${selectedText}'" data-original="${selectedText}">${slang.word}</span>`;
       setResultText(resultText.replace(selectedText, replaceSpan));
       setBoardMode('normal');
       window.getSelection()?.removeAllRanges();
    }, 800); // 800ms mock AI response time
  };

  const handleAddSlangSubmit = () => {
    if (!newSlang.word || !newSlang.definition) {
      alert('Vui lòng nhập Từ vựng và Ý nghĩa!');
      return;
    }
    // Rule 1: Ràng buộc Ngôn ngữ (Chỉ cho phép chuỗi Text thông thường VN/EN)
    const languageRuleRegex = /^[a-zA-ZÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚĂĐĨŨƠàáâãèéêìíòóôõùúăđĩũơƯĂẠẢẤẦẨẪẬẮẰẲẴẶẸẺẼỀỀỂưăạảấầẩẫậắằẳẵặẹẻẽềềểỄỆỈỊỌỎỐỒỔỖỘỚỜỞỠỢỤỦỨỪễệỉịọỏốồổỗộớờởỡợụủứừỬỮỰỲỴÝỶỸửữựỳỵỷỹ\s0-9]+$/;
    if (!languageRuleRegex.test(newSlang.word)) {
      alert('[Ngôn ngữ bị chặn] Bạn chỉ được dùng Tiếng Việt và Tiếng Anh để đăng từ. Vui lòng không dùng ký tự lạ hoặc spam!');
      return;
    }

    SlangStore.addSlang(newSlang);
    setNewSlang({ word: '', definition: '', example: '', longExplanation: '', author: '' });
    setIsAddSlangModalOpen(false);
  };

  const handleResultContentClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.classList.contains('slang-magical-replace')) {
      const originalWord = target.getAttribute('data-original');
      const spanId = target.getAttribute('id');
      if (originalWord && spanId && resultText) {
        const regex = new RegExp(`<span[^>]*id="${spanId}"[^>]*>.*?</span>`);
        setResultText(resultText.replace(regex, originalWord));
      }
    } else if (target.classList.contains('tv-slang-highlighted')) {
      window.open('/app/vibe-dictionary', '_blank');
    }
  };

  const handleResultContentMouseOver = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.classList.contains('tv-slang-highlighted')) {
      const def = target.getAttribute('data-definition');
      if (def) {
         const rect = target.getBoundingClientRect();
         setSlangAutoTooltip({
            x: rect.left + rect.width / 2,
            y: rect.top - 10,  // Slightly above the word
            text: def
         });
      }
    }
  };

  const handleResultContentMouseOut = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    // Debounce or just clear if leaving the span
    if (target.classList.contains('tv-slang-highlighted')) {
       setSlangAutoTooltip(null);
    }
  };

  const filteredSlangs = slangList.filter(s => s.word.toLowerCase().includes(searchSlangText.toLowerCase()));


  const renderRightPanel = () => (
    <section className="tv-panel tv-right-panel" ref={resultPanelRef}>
      {!resultText && !isGenerating ? (
        <div className="tv-empty-state">
          <div className="tv-empty-icon">
            <PenTool size={32} color="#dc2626" />
            <div className="tv-empty-icon-badge"><Sparkles size={12} /></div>
          </div>
          <h2 className="tv-empty-title">Sẵn sàng hỗ trợ bạn!</h2>
          <p className="tv-empty-subtitle">Nhập nội dung ở bảng bên trái và nhấn nút xử lý để bắt đầu sáng tạo.</p>
          <div className="tv-status-badge"><div className="dot"></div> System Online</div>
        </div>
      ) : isGenerating ? (
        <div className="tv-empty-state" style={{ opacity: 0.7 }}>
          <Loader2 className="animate-spin" size={48} color="#dc2626" style={{ marginBottom: '1.5rem' }} />
          <h2 className="tv-empty-title">AI Đang xử lý...</h2>
          <p className="tv-empty-subtitle">{boardMode === 'replace' ? "Vibe Slangsty đang viết lại cấu trúc câu để mượt mà ngữ cảnh..." : "Đang nạp dữ liệu và tối ưu hoá câu từ."}</p>
        </div>
      ) : (
        <div className="tv-result-state">
          <div className="tv-result-header">
            <div className="tv-result-title">Kết quả xử lý</div>
            <div className="tv-result-actions">
              <button className="tv-action-btn"><Copy size={16} /> Sao chép</button>
              <button className="tv-action-btn"><Edit3 size={16} /> Edit</button>
            </div>
          </div>
          <div 
             className="tv-result-content" 
             dangerouslySetInnerHTML={{ __html: resultText || '' }} 
             onClick={handleResultContentClick}
             onMouseOver={handleResultContentMouseOver}
             onMouseOut={handleResultContentMouseOut}
          />
          <div style={{ position: 'absolute', bottom: '1.5rem', left: '2rem', right: '2rem', padding: '1rem', background: '#fef3c7', borderRadius: '0.75rem', border: '1px solid #fbbf24', display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
            <Sparkles color="#d97706" size={20} style={{ flexShrink: 0, marginTop: '2px' }} />
            <div style={{ fontSize: '0.9rem', color: '#92400e', lineHeight: 1.5 }}>
              <strong>Mẹo:</strong> Bôi đen bất kỳ đoạn văn nào bên trên để dùng tính năng <strong>Slangsty-ify</strong> (Thay thế bằng ngôn ngữ mạng Gen-Z).
            </div>
          </div>
        </div>
      )}
      {slangstyPopupPos && (
        <div className="tv-slang-tooltip" style={{ top: slangstyPopupPos.y, left: slangstyPopupPos.x }} onMouseDown={e => e.preventDefault()} onClick={handleSlangstyifyInline}>
          <Sparkles size={16} color="#fbbf24" /> Vibe Slangsty
        </div>
      )}
      {slangAutoTooltip && (
        <div className="tv-slang-def-tooltip" style={{ position: 'fixed', top: slangAutoTooltip.y, left: slangAutoTooltip.x, transform: 'translate(-50%, -100%)', background: '#1e293b', color: 'white', padding: '8px 12px', borderRadius: '8px', fontSize: '0.85rem', zIndex: 1000, pointerEvents: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', maxWidth: '250px' }}>
          💡 <strong>Định nghĩa:</strong> {slangAutoTooltip.text}
          <div style={{ fontSize: '0.7rem', color: '#94a3b8', marginTop: '4px', fontStyle: 'italic' }}>Click để mở bản đồ Slangsty</div>
          <div style={{ position: 'absolute', bottom: '-4px', left: '50%', transform: 'translateX(-50%)', width: 0, height: 0, borderLeft: '6px solid transparent', borderRight: '6px solid transparent', borderTop: '6px solid #1e293b' }}></div>
        </div>
      )}
    </section>
  );

  const renderSuaTab = () => (
    <main className="tv-main-layout">
      <section className="tv-panel tv-left-panel">
        <div className="tv-edit-tools-grid">
          <div className="tv-edit-card active">
             <div className="tv-edit-card-icon"><Wand2 size={18} /></div>
             <span className="tv-edit-card-label">Sửa tự động</span>
          </div>
          <div className="tv-edit-card">
             <div className="tv-edit-card-icon"><CheckCircle2 size={18} /></div>
             <span className="tv-edit-card-label">Kiểm tra lỗi</span>
          </div>
          <div className="tv-edit-card">
             <div className="tv-edit-card-icon"><Type size={18} /></div>
             <span className="tv-edit-card-label">Đổi văn phong</span>
          </div>
          <div className="tv-edit-card">
             <div className="tv-edit-card-icon"><FileText size={18} /></div>
             <span className="tv-edit-card-label">Chỉnh độ dài</span>
          </div>
        </div>

        <div className="tv-form-group" style={{ flex: 1 }}>
          <label className="tv-form-label">Văn bản cần sửa</label>
          <div className="tv-textarea-wrapper" style={{ minHeight: '150px' }}>
             <textarea 
               className="tv-textarea"
               placeholder="Nhập nội dung bạn muốn chỉnh sửa..."
               value={inputText}
               onChange={e => setInputText(e.target.value)}
             />
             <div className="tv-char-count">{inputText.length} / 5.000</div>
          </div>
        </div>
        <input 
           type="text" 
           className="tv-small-input"
           placeholder="Sửa lỗi và cải thiện nhẹ nhàng."
           value={configFormat}
           onChange={e => setConfigFormat(e.target.value)}
        />
        <button className="tv-submit-btn" onClick={handleGenerate} disabled={isGenerating}>
          {isGenerating ? <Loader2 className="animate-spin" size={20} /> : <Sparkles size={20} />} Chỉnh sửa
        </button>
      </section>
      {renderRightPanel()}
    </main>
  );

  const renderDichTab = () => (
    <main className="tv-dich-layout">
       <section className="tv-dich-panel">
          <div className="tv-dich-header">
             <div className="tv-dich-label" style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                <span style={{ fontSize: '0.85rem' }}>Dịch tự động</span>
                <span>{inputText.length} / 5.000</span>
             </div>
          </div>
          <textarea 
             className="tv-dich-textarea"
             placeholder="Nhập nội dung cần dịch..."
             value={inputText}
             onChange={e => {
               setInputText(e.target.value);
               if (e.target.value.length > 5 && !isGenerating) {
                  setIsGenerating(true);
                  setTimeout(() => { setIsGenerating(false); setResultText(`[Bản dịch AI]:\n\n${e.target.value}`); }, 1500);
               }
             }}
          />
       </section>

       <section className="tv-dich-panel" ref={resultPanelRef}>
          <div className="tv-dich-header">
             <div style={{ flex: 1 }}>
                <div className="tv-dich-label">NGÔN NGỮ ĐÍCH</div>
                <select className="tv-dich-select"><option>Tiếng Việt</option><option>Tiếng Anh</option></select>
             </div>
             <div style={{ flex: 1 }}>
                <div className="tv-dich-label">PHONG CÁCH</div>
                <select className="tv-dich-select"><option>Giữ nguyên</option><option>Hài hước / Gen Z</option></select>
             </div>
          </div>
          <div className="tv-dich-textarea" style={{ position: 'relative' }}>
            {isGenerating ? (
               <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', opacity: 0.5 }}>
                 <Loader2 className="animate-spin" size={32} color="#dc2626" />
               </div>
            ) : resultText ? (
               <div dangerouslySetInnerHTML={{ __html: resultText }} />
            ) : (
               <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', opacity: 0.2 }}>
                 <PenTool size={48} color="#dc2626" />
               </div>
            )}
            {slangstyPopupPos && (
               <div className="tv-slang-tooltip" style={{ top: slangstyPopupPos.y, left: slangstyPopupPos.x }} onMouseDown={e => e.preventDefault()} onClick={handleSlangstyifyInline}>
                 <Sparkles size={16} color="#fbbf24" /> Vibe Slangsty
               </div>
            )}
          </div>
       </section>
    </main>
  );

  const renderVietTab = () => (
    <main className="tv-main-layout">
        <section className="tv-panel tv-left-panel">
          <div className="tv-tools-grid">
            {TOOLS.map(tool => (
               <div key={tool.id} className={`tv-tool-card ${tool.id === 'slangsty' ? 'slangsty' : ''} ${activeTool === tool.id ? 'active' : ''}`} onClick={() => handleSelectTool(tool.id)}>
                 <div className="tv-tool-icon">{tool.icon}</div>
                 <span className="tv-tool-label">{tool.label}</span>
               </div>
            ))}
          </div>

          <div className="tv-form-group" style={{ flex: 1 }}>
            <label className="tv-form-label">Ý chính cần viết {activeTool === 'slangsty' && <Sparkles size={16} color="#fbbf24" />}</label>
            <div className="tv-textarea-wrapper">
               <textarea className="tv-textarea" placeholder="Nhập nội dung cần soạn thảo..." value={inputText} onChange={e => setInputText(e.target.value)} />
               <div className="tv-char-count">{inputText.length} / 5.000</div>
            </div>
          </div>

          <div className="tv-options-row">
            <div className="tv-select-group">
              <label className="tv-form-label" style={{ fontSize: '0.8rem', color: '#64748b' }}>Loại thư / khung mẫu</label>
              <select className="tv-select" value={configFormat} onChange={(e) => setConfigFormat(e.target.value)}>
                <option>Theo dõi sau sự kiện</option><option>Bài đăng Facebook</option><option>Tự do</option>
              </select>
            </div>
            <div className="tv-select-group">
              <label className="tv-form-label" style={{ fontSize: '0.8rem', color: '#64748b' }}>Giọng điệu</label>
              <select className="tv-select" value={configTone} onChange={(e) => setConfigTone(e.target.value)}>
                <option>Trang trọng</option><option>Thân thiện</option><option>Hài hước / Vibe Gen-Z</option>
              </select>
            </div>
          </div>
          <button className="tv-submit-btn" onClick={handleGenerate} disabled={isGenerating}>
            {isGenerating ? <><Loader2 className="animate-spin" size={20} /> Đang xuất chiêu...</> : <><Sparkles size={20} /> Viết</>}
          </button>
        </section>
        {renderRightPanel()}
      </main>
  );

  return (
    <div className="tv-root">
      {/* HEADER TABS */}
      <header className="tv-header">
        <div className="tv-brand" onClick={() => navigate('/')} style={{cursor: 'pointer'}}>
          <h1 className="tv-brand-title">Trạm Viết</h1>
          <span className="tv-brand-subtitle">Digesty Vibe Writing Tool</span>
        </div>

        <nav className="tv-nav-pill-group">
          {(['Sửa', 'Viết', 'Dịch', 'IELTS'] as TabType[]).map((tab) => (
            <button 
              key={tab} 
              className={`tv-nav-pill ${activeTab === tab ? 'active' : ''}`}
              onClick={() => { setActiveTab(tab); setResultText(null); setIsGenerating(false); }}
            >
              {tab === 'Sửa' && <Edit3 size={16} />}
              {tab === 'Viết' && <PenTool size={16} />}
              {tab}
            </button>
          ))}
          <button className="tv-nav-pill right-spaced" onClick={() => navigate('/digest')}><Sparkles size={16} /> Digest</button>
          <button className="tv-nav-pill">Lịch sử</button>
        </nav>
        <div style={{ width: '150px' }}></div>
      </header>

      {/* DYNAMIC TAB RENDERING */}
      {activeTab === 'Sửa' && renderSuaTab()}
      {activeTab === 'Dịch' && renderDichTab()}
      {activeTab === 'Viết' && renderVietTab()}
      {/* If IELTS, fallback to nothing or Viet */}
      {activeTab === 'IELTS' && renderVietTab()}

      {/* FLOATING TRIGGER BUTTON FOR SLANGSTY QUICK BOARD */}
      {!isBoardOpen && (
        <button className="tv-slang-board-trigger" onClick={() => { setBoardMode('normal'); setIsBoardOpen(true); }}>
          <BookOpen size={20} />
          <span>Tra Slang</span>
        </button>
      )}

      {/* QUICK SLANG BOARD */}
      {isBoardOpen && (
        <div className="tv-board-overlay" onClick={() => setIsBoardOpen(false)}>
          <div className="tv-slang-board" onClick={e => e.stopPropagation()}>
            <div className="tv-board-header">
               <div className="tv-board-title">
                  <Sparkles size={20} color="#fbbf24" /> 
                  {boardMode === 'replace' ? 'Chọn Slang thay thế' : 'Từ điển Vibe'}
               </div>
               <div style={{ display: 'flex', gap: '8px' }}>
                 <button className="tv-board-close" onClick={() => setIsAddSlangModalOpen(true)} title="Thêm từ mới" style={{ color: '#d97706', background: '#fef3c7', borderRadius: '4px', padding: '4px' }}>
                    <Plus size={20} />
                 </button>
                 <button className="tv-board-close" onClick={() => setIsBoardOpen(false)}>
                    <X size={24} />
                 </button>
               </div>
            </div>
            
            <div className="tv-board-search">
               <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                 <Search size={18} color="#94a3b8" style={{ position: 'absolute', left: '1rem' }} />
                 <input type="text" placeholder="Tìm kiếm từ lóng..." value={searchSlangText} onChange={e => setSearchSlangText(e.target.value)} style={{ paddingLeft: '2.5rem' }} />
               </div>
               {boardMode === 'replace' && (
                  <div style={{ marginTop: '0.75rem', fontSize: '0.85rem', color: '#b45309', background: '#fef3c7', padding: '0.5rem', borderRadius: '0.5rem' }}>
                    <strong>Đang bôi đen:</strong> "{selectedText}"
                  </div>
               )}
            </div>
            
             {/* AI SUGGESTION BLOCK */}
             {boardMode === 'replace' && aiSuggestedSlangs.length > 0 && (
                <div style={{ padding: '0 1.5rem' }}>
                  <div className="tv-ai-suggestion-block">
                     <div className="tv-ai-title">🤖 AI Nghĩ Bạn Nên Dùng</div>
                     <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                       {aiSuggestedSlangs.map(sg => (
                         <button 
                           key={`sg-${sg.id}`}
                           onClick={() => handleSlangReplace(sg)}
                           style={{ 
                             background: 'white', border: '1px solid #fbbf24', borderRadius: '0.5rem', 
                             padding: '0.5rem 1rem', fontSize: '0.9rem', fontWeight: 700, 
                             color: '#b45309', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px',
                             boxShadow: '0 2px 4px rgba(251, 191, 36, 0.2)'
                           }}
                         >
                           {sg.word} ✨
                         </button>
                       ))}
                     </div>
                  </div>
                </div>
             )}

            <div className="tv-board-list">
              {filteredSlangs.map(slang => (
                <div key={slang.id} className="tv-board-item">
                   <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <h4 style={{ color: slang.tags?.includes('Từ mới') ? '#dc2626' : undefined }}>
                        {slang.word} 
                        {slang.tags?.includes('Từ mới') && <span style={{ fontSize: '0.65rem', background: '#fef2f2', color: '#dc2626', padding: '2px 6px', borderRadius: '4px', marginLeft: '6px', verticalAlign: 'middle' }}>NEW</span>}
                      </h4>
                      <button className="tv-wiki-btn" onClick={() => setExpandedSlangId(expandedSlangId === slang.id ? null : slang.id)}>
                         Chi tiết {expandedSlangId === slang.id ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                      </button>
                   </div>
                   <p>{slang.definition}</p>
                   
                   {expandedSlangId === slang.id && (
                     <div className="tv-board-item-details">
                       {slang.longExplanation || "Từ vựng được cập nhật bởi cộng đồng. Hãy sử dụng để hiểu rõ hơn vibe của giới trẻ!"}
                       {slang.author && <div style={{ marginTop: '8px', fontWeight: 'bold' }}>✍️ Contributor: {slang.author}</div>}
                     </div>
                   )}

                   <div className="tv-board-actions" style={{ marginTop: expandedSlangId === slang.id ? '1rem' : '0' }}>
                     {boardMode === 'replace' ? (
                        <button className="tv-board-btn primary" onClick={() => handleSlangReplace(slang)}>✨ Thay thế</button>
                     ) : (
                        <>
                          <button className="tv-board-btn primary" onClick={() => handleSlangWriteWord(slang)}>
                            <MoveRight size={14} /> Dùng viết văn 
                          </button>
                          <button className="tv-board-btn secondary" onClick={() => handleSlangInsert(slang)}>
                            <Plus size={14} /> Chèn vào bài
                          </button>
                        </>
                     )}
                   </div>
                </div>
              ))}
              {filteredSlangs.length === 0 && (
                <div style={{ textAlign: 'center', padding: '2rem 0', color: '#94a3b8' }}>Khum tìm thấy từ nào!</div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODAL THÊM TỪ MỚI */}
      {isAddSlangModalOpen && (
        <div className="tv-modal-overlay" onClick={() => setIsAddSlangModalOpen(false)}>
          <div className="tv-modal" onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, margin: 0, color: 'var(--accent-red)' }}>Đóng góp từ mới</h3>
              <X size={20} style={{ cursor: 'pointer', color: '#94a3b8' }} onClick={() => setIsAddSlangModalOpen(false)} />
            </div>
            
            <div style={{ display: 'flex', gap: '10px' }}>
              <select className="tv-modal-input" style={{ width: '130px', flex: 'none' }} title="Ngôn ngữ">
                <option value="vi">Tiếng Việt</option>
                <option value="en">Tiếng Anh</option>
              </select>
              <input className="tv-modal-input" placeholder="Từ lóng (Ví dụ: Thể thao, Trầm kẽm...)" style={{ flex: 1 }} value={newSlang.word} onChange={e => setNewSlang({...newSlang, word: e.target.value})} />
            </div>
            <p style={{ fontSize: '0.75rem', color: '#dc2626', margin: '-5px 0 5px 0' }}>* Lưu ý: Hiện tại hệ thống chỉ hỗ trợ từ vựng Tiếng Việt và Tiếng Anh.</p>
            <textarea className="tv-modal-textarea" rows={2} placeholder="Ý nghĩa ngắn gọn..." value={newSlang.definition} onChange={e => setNewSlang({...newSlang, definition: e.target.value})} />
            <textarea className="tv-modal-textarea" rows={3} placeholder="Mô tả sự tích, nguồn gốc chi tiết hơn..." value={newSlang.longExplanation} onChange={e => setNewSlang({...newSlang, longExplanation: e.target.value})} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <input className="tv-modal-input" placeholder="Ví dụ sử dụng..." style={{ flex: 2 }} value={newSlang.example} onChange={e => setNewSlang({...newSlang, example: e.target.value})} />
              <input className="tv-modal-input" placeholder="Tên tác giả..." style={{ flex: 1 }} value={newSlang.author} onChange={e => setNewSlang({...newSlang, author: e.target.value})} />
            </div>

            <button className="tv-submit-btn" style={{ padding: '0.75rem', fontSize: '1rem' }} onClick={handleAddSlangSubmit}>
               <CheckCircle2 size={18} /> Gửi duyệt lên Slangsty
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
