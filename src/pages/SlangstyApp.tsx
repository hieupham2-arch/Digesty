import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { SlangStore, SlangWord } from '../data/mockData';
import { Search, ThumbsUp, Sparkles, X, Plus, CheckCircle2, RefreshCw } from 'lucide-react';
import './SlangstyApp.css';

function getAISummarySnippet(word: SlangWord): string {
  const base = word.definition.length > 80 ? word.definition.slice(0, 80) + '...' : word.definition;
  return `⚡ ${base}`;
}

export default function SlangstyApp() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'trending' | 'newest'>('trending');
  const [memeWord, setMemeWord] = useState<string | null>(null);
  
  const [slangList, setSlangList] = useState<SlangWord[]>([]);
  
  // Add Word Modal
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [newSlang, setNewSlang] = useState({ word: '', definition: '', example: '', longExplanation: '', author: '' });

  useEffect(() => {
    const unsub = SlangStore.subscribe(data => setSlangList(data));
    return () => { unsub(); };
  }, []);

  const filteredWords = slangList.filter(w => 
    w.word.toLowerCase().includes(searchTerm.toLowerCase()) ||
    w.definition.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const displayWords = activeTab === 'newest'
    ? [...filteredWords].sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''))
    : filteredWords;

  const handleSubmitNewWord = () => {
    if (!newSlang.word || !newSlang.definition) {
      alert('Vui lòng nhập từ và giải nghĩa!');
      return;
    }
    // Rule 1: Ràng buộc Ngôn ngữ
    const languageRuleRegex = /^[a-zA-ZÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚĂĐĨŨƠàáâãèéêìíòóôõùúăđĩũơƯĂẠẢẤẦẨẪẬẮẰẲẴẶẸẺẼỀỀỂưăạảấầẩẫậắằẳẵặẹẻẽềềểỄỆỈỊỌỎỐỒỔỖỘỚỜỞỠỢỤỦỨỪễệỉịọỏốồổỗộớờởỡợụủứừỬỮỰỲỴÝỶỸửữựỳỵỷỹ\s0-9]+$/;
    if (!languageRuleRegex.test(newSlang.word)) {
      alert('[Ngôn ngữ bị chặn] Bạn chỉ được dùng Tiếng Việt và Tiếng Anh để đăng từ. Vui lòng không dùng ký tự lạ hoặc spam!');
      return;
    }
    
    SlangStore.addSlang(newSlang);
    setIsSubmitModalOpen(false);
    setNewSlang({ word: '', definition: '', example: '', longExplanation: '', author: '' });
    setActiveTab('newest'); // switch to newest to see the word
    setSearchTerm('');
  };

  return (
    <div className="slangsty-container">
      {/* Header */}
      <header className="slangsty-header">
        <div className="slangsty-logo" onClick={() => window.location.href = '/'}>
           <Sparkles size={24} color="#fbbf24" />
           <span className="slangsty-title-vibe">SLANGSTY</span>
        </div>
        <div className="slangsty-nav">
           <button 
             className={`slangsty-nav-btn ${activeTab === 'trending' ? 'active' : ''}`}
             onClick={() => setActiveTab('trending')}
           >Trending</button>
           <button 
             className={`slangsty-nav-btn ${activeTab === 'newest' ? 'active' : ''}`}
             onClick={() => setActiveTab('newest')}
           >Mới cập nhật</button>
        </div>
      </header>

      {/* Hero / Search */}
      <section className="slangsty-hero">
        <h1>Từ Điển Hệ Vibe</h1>
        <p>Phiêu cùng ngôn ngữ Gen-Z. Giải ngố những từ lóng, những câu nói viral rần rần trên tóp tóp.</p>
        <div className="slangsty-search-bar" style={{ display: 'flex', gap: '1rem', alignItems: 'stretch' }}>
           <div style={{ flex: 1, position: 'relative' }}>
             <Search size={24} className="slangsty-search-icon" style={{ position: 'absolute', top: '16px', left: '20px' }} />
             <input 
               type="text" 
               className="slangsty-search-input" 
               placeholder="Tra từ gì thả vô đây khum là tối cổ..."
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
             />
           </div>
           
           <button 
             onClick={() => setIsSubmitModalOpen(true)}
             style={{ 
                background: 'var(--accent-red)', color: 'white', border: 'none', 
                borderRadius: '99px', padding: '0 2rem', fontWeight: 'bold',
                display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer',
                boxShadow: '0 10px 15px -3px rgba(220,38,38,0.2)'
             }}>
             <Plus size={20} /> Đóng góp từ mới
           </button>
        </div>
      </section>

      {/* Feed */}
      <main className="slangsty-main-content">
         <h2 className="slangsty-section-title">
           {searchTerm ? `Kết quả tìm kiếm cho “${searchTerm}”` : (activeTab === 'trending' ? '🔥 Top Trending Hôm Nay' : '✨ Mới cập nhật')}
         </h2>
         
         {filteredWords.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
               Khum tìm thấy từ này gòi, thử đóng góp từ mới đi nhé!
            </div>
         ) : (
           displayWords.map((word) => (
             <div
               key={word.id}
               className="slang-card"
               style={{ cursor: 'pointer' }}
               onClick={() => navigate(`/app/vibe-dictionary/${encodeURIComponent(word.word)}`)}
             >
               <div className="slang-word-header">
                 <div>
                   <h3 className="slang-word" style={{ color: word.tags?.includes('Từ mới') ? '#dc2626' : undefined }}>
                     {word.word}
                     {word.tags?.includes('Từ mới') && <span style={{ fontSize: '0.75rem', background: '#fef2f2', color: '#dc2626', padding: '2px 8px', borderRadius: '4px', marginLeft: '8px', verticalAlign: 'middle', fontWeight: 600 }}>NEW</span>}
                   </h3>
                   <div className="slang-tags">
                     {word.tags?.map(tag => <span key={tag} className="slang-tag">{tag}</span>)}
                   </div>
                 </div>
               </div>

               {/* AI Summary snippet — always visible */}
               <div style={{ margin: '0.75rem 0 0.5rem', padding: '0.6rem 0.85rem', background: '#fffbeb', borderRadius: '0.6rem', border: '1px solid #fef08a', fontSize: '0.85rem', color: '#854d0e', display: 'flex', gap: '6px', alignItems: 'flex-start', lineHeight: 1.5 }}>
                 <Sparkles size={13} color="#d97706" style={{ flexShrink: 0, marginTop: '3px' }} />
                 <span>{getAISummarySnippet(word)}</span>
               </div>

               {/* Definition */}
               <p style={{ margin: '0 0 0.5rem', fontSize: '0.95rem', color: 'var(--text-main)', lineHeight: 1.6 }}>
                 {word.definition}
               </p>

               {/* Usage example */}
               {word.example && (
                 <p style={{ margin: '0 0 0.75rem', fontStyle: 'italic', fontSize: '0.85rem', color: '#64748b', paddingLeft: '0.75rem', borderLeft: '2px solid #fbbf24' }}>
                   "{word.example}"
                 </p>
               )}

               <div className="slang-actions" style={{ marginTop: '0.25rem' }} onClick={e => e.stopPropagation()}>
                 <div className="vote-group">
                   <button className="vote-btn upvote" onClick={e => { e.stopPropagation(); }}>
                     <ThumbsUp size={16} /> {word.upvotes.toLocaleString()}
                   </button>
                 </div>
                 <div className="action-tools" style={{ marginLeft: 'auto' }}>
                   <button
                     className="tool-btn"
                     style={{ color: 'var(--accent-red)', fontWeight: 600, fontSize: '0.85rem' }}
                     onClick={e => { e.stopPropagation(); navigate(`/app/vibe-dictionary/${encodeURIComponent(word.word)}`); }}
                   >
                     Xem chi tiết →
                   </button>
                 </div>
               </div>
             </div>
           ))
         )}
      </main>

      {/* Meme Modal */}
      {memeWord && (
        <div className="meme-modal-overlay" onClick={() => setMemeWord(null)}>
           <div className="meme-modal" onClick={e => e.stopPropagation()}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                 <h3 style={{ margin: 0, color: 'var(--text-main)', fontSize: '1.25rem' }}>AI Generate Meme</h3>
                 <button onClick={() => setMemeWord(null)} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                   <X size={24} />
                 </button>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: 0 }}>Đang mượn năng lượng vũ trụ để tạo meme cho chữ <strong>{memeWord}</strong>...</p>
              
              <div className="meme-image-preview">
                {memeWord}
              </div>

              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                 <button className="tool-btn" style={{ flex: 1, justifyContent: 'center', background: '#fbbf24', color: '#0f172a' }}>
                    Tải về máy
                 </button>
                 <button className="tool-btn" style={{ flex: 1, justifyContent: 'center' }}>
                    <RefreshCw size={16} className="animate-spin" /> Đổi hình khác
                 </button>
              </div>
           </div>
        </div>
      )}

      {/* Add New Word Modal */}
      {isSubmitModalOpen && (
        <div className="meme-modal-overlay" onClick={() => setIsSubmitModalOpen(false)}>
           <div className="meme-modal" onClick={e => e.stopPropagation()} style={{ maxWidth: '600px', width: '90%' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                 <h3 style={{ margin: 0, color: 'var(--accent-red)', fontSize: '1.5rem' }}>Đóng góp từ lóng</h3>
                 <button onClick={() => setIsSubmitModalOpen(false)} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                   <X size={24} />
                 </button>
              </div>
              <p style={{ color: 'var(--text-muted)' }}>Cộng đồng Digesty tri ân vốn từ vựng phong phú của bạn.</p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <select style={{ padding: '1rem', border: '1px solid var(--border-color)', borderRadius: '0.5rem', outline: 'none', width: '130px', flex: 'none' }}>
                    <option value="vi">Tiếng Việt</option>
                    <option value="en">Tiếng Anh</option>
                  </select>
                  <input style={{ flex: 1, padding: '1rem', border: '1px solid var(--border-color)', borderRadius: '0.5rem', outline: 'none' }} placeholder="Từ lóng..." value={newSlang.word} onChange={e => setNewSlang({...newSlang, word: e.target.value})} />
                </div>
                <p style={{ fontSize: '0.75rem', color: '#dc2626', margin: '-5px 0 5px 0' }}>* Lưu ý: Hiện tại hệ thống chỉ hỗ trợ từ vựng Tiếng Việt và Tiếng Anh.</p>
                <textarea style={{ width: '100%', padding: '1rem', border: '1px solid var(--border-color)', borderRadius: '0.5rem', outline: 'none', resize: 'none' }} rows={2} placeholder="Sử dụng trong tình huống nào?" value={newSlang.definition} onChange={e => setNewSlang({...newSlang, definition: e.target.value})} />
                <textarea style={{ width: '100%', padding: '1rem', border: '1px solid var(--border-color)', borderRadius: '0.5rem', outline: 'none', resize: 'none' }} rows={3} placeholder="Ghi chú thêm về nguồn gốc, xuất xứ, hoặc ý nghĩa chuyên sâu..." value={newSlang.longExplanation} onChange={e => setNewSlang({...newSlang, longExplanation: e.target.value})} />
                <div style={{ display: 'flex', gap: '1rem' }}>
                   <input style={{ flex: 2, padding: '1rem', border: '1px solid var(--border-color)', borderRadius: '0.5rem', outline: 'none' }} placeholder="Cho 1 ví dụ cụ thể..." value={newSlang.example} onChange={e => setNewSlang({...newSlang, example: e.target.value})} />
                   <input style={{ flex: 1, padding: '1rem', border: '1px solid var(--border-color)', borderRadius: '0.5rem', outline: 'none' }} placeholder="Tên tác giả" value={newSlang.author} onChange={e => setNewSlang({...newSlang, author: e.target.value})} />
                </div>

                <button 
                  onClick={handleSubmitNewWord}
                  style={{ background: 'var(--accent-red)', color: 'white', padding: '1rem', border: 'none', borderRadius: '0.5rem', fontSize: '1.1rem', fontWeight: 'bold', display: 'flex', justifyContent: 'center', gap: '8px', cursor: 'pointer' }}
                >
                  <CheckCircle2 size={20} /> Gửi cho Admin duyệt
                </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
}
