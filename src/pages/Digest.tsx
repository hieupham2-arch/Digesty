import { useState, useRef, useEffect } from 'react';
import { 
  Upload, FileText, CheckSquare, Square, 
  X, Sparkles, BrainCircuit, 
  RefreshCw, Layers, ChevronLeft, HelpCircle,
  Menu, LayoutDashboard, Trash2,
  Layout, GitBranch, Image as ImageIcon, MessageCircle,
  PanelRightClose, PanelRightOpen
} from 'lucide-react';
import './TramViet.css';
import './Workspace.css'; 

interface Source {
  id: string;
  title: string;
  type: 'url' | 'pdf' | 'text';
  url?: string;
  summary: string;
  keyPoints: string[];
  originalText: string;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'ai';
  content: string;
}

interface SavedOutput {
  id: string;
  type: string;
  title: string;
  content: string;
  sourceCount: number;
  timeString: string;
  isLoading?: boolean;
}

export default function Digest() {
  const [sources, setSources] = useState<Source[]>([
    {
      id: 's-initial-1',
      title: 'Cloudflare: Rewriting Core in 7 Days',
      type: 'url',
      url: 'blog.cloudflare.com',
      summary: 'Tài liệu chi tiết về cách đội ngũ kỹ sư Cloudflare sử dụng AI để tái cấu trúc hệ thống backend lõi chỉ trong vòng một tuần, giảm 80% thời gian code thủ công.',
      keyPoints: [
        "Sử dụng AI workflow để sinh mã boilerplate",
        "Cơ chế Reviewer nghiêm ngặt bởi con người",
        "Tiết kiệm 80% thời gian triển khai thực tế"
      ],
      originalText: 'Cloudflare recently shared a fascinating case study on how they leveraged AI agents to rewrite a significant portion of their core networking infrastructure. By providing high-level specifications and architectural constraints to the models, they were able to generate functional, high-performance code that passed all internal benchmarks...'
    },
    {
      id: 's-initial-2',
      title: 'Deep Dive: Vector Databases',
      type: 'text',
      url: 'Pasted Text',
      summary: 'Phân tích về vai trò của Vector Databases (như pgvector, Pinecone) trong việc xây dựng các hệ thống RAG hiện đại.',
      keyPoints: [
        "Vector embedding giúp tìm kiếm theo ngữ nghĩa",
        "Khả năng mở rộng quy mô lên hàng tỷ vector",
        "Tích hợp linh hoạt với các LLM phổ biến"
      ],
      originalText: 'Vector databases are specialized storage systems designed to handle high-dimensional vectors, which are numerical representations of data (text, images, audio) created by embedding models. Unlike traditional relational databases that use exact matches, vector databases enable semantic search...'
    }
  ]);
  const [selectedSourceIds, setSelectedSourceIds] = useState<string[]>(['s-initial-1', 's-initial-2']);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      role: 'ai',
      content: 'Chào mừng bạn đến với **Digesty Digest**! Mình đã sẵn sàng hỗ trợ bạn tóm tắt và phân tích các tài liệu. Bạn muốn mình bóc tách thông tin gì từ các nguồn này?'
    }
  ]);
  const [savedOutputs, setSavedOutputs] = useState<SavedOutput[]>([
    {
      id: 'o-init-1',
      type: 'mindmap',
      title: 'Mindmap: AI Engineering 2024',
      content: '## AI Engineering Components\n- **Retrieval Layer**\n  - Vector DBs\n  - Semantic Search\n- **Generation Layer**\n  - LLM Integration\n  - Prompt Engineering',
      sourceCount: 2,
      timeString: '2 hours ago'
    }
  ]);
  
  const [activeTab, setActiveTab] = useState('Digest');
  const [activeSourceId, setActiveSourceId] = useState<string | null>(null);

  // Auth States
  const [isGuest, setIsGuest] = useState(true); // toggle for demo
  const [showPaywallModal, setShowPaywallModal] = useState(false);
  
  // Advanced Studio States
  const [studioModalTool, setStudioModalTool] = useState<string | null>(null);
  const [isGeneratingStudio, setIsGeneratingStudio] = useState(false);
  
  const [inputText, setInputText] = useState('');
  const [isAddingSource, setIsAddingSource] = useState(false);
  const [newSourceUrl, setNewSourceUrl] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);
  
  // Interactive Studio States
  const [activeFlashcardIndex, setActiveFlashcardIndex] = useState(0);
  const [quizScores, setQuizScores] = useState<Record<number, string | null>>({});
  const [minigameState, setMinigameState] = useState<'start' | 'playing' | 'end'>('start');

  // Mobile Responsive States
  const [mobileSidebar, setMobileSidebar] = useState<'none' | 'left' | 'right'>('none');
  const [isStudioOpen, setIsStudioOpen] = useState(true);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isChatLoading, activeSourceId]);

  useEffect(() => {
    // Check for handover from Home Teaser
    const pendingFile = localStorage.getItem('pending_teaser_file');
    if (pendingFile) {
      const newId = `s-teaser-${Date.now()}`;
      const mockSource: Source = {
        id: newId,
        title: pendingFile,
        type: pendingFile.startsWith('http') ? 'url' : 'pdf',
        url: pendingFile.startsWith('http') ? pendingFile : 'Uploaded File',
        summary: `Đây là bản phân tích đầy đủ cho tài liệu "${pendingFile}". AI đã sẵn sàng hỗ trợ bạn nghiên cứu sâu hơn.`,
        keyPoints: ["Phân tích ngữ nghĩa chi tiết", "Trích dẫn nguồn trực tiếp", "Kết nối kiến thức liên quan"],
        originalText: `Nội dung chi tiết của ${pendingFile} đang được xử lý trong workspace...`
      };

      setSources(prev => [mockSource, ...prev]);
      setSelectedSourceIds([newId]);
      setActiveSourceId(newId);
      
      setMessages(prev => [
        ...prev, 
        { 
          id: `m-teaser-${Date.now()}`, 
          role: 'ai', 
          content: `Lấy dữ liệu từ bản xem trước! Mình đã nạp thành công tài liệu **${pendingFile}** vào Trạm Viết. Bạn muốn bắt đầu phân tích sâu phần nào trước?` 
        }
      ]);

      localStorage.removeItem('pending_teaser_file');
    }
  }, []);

  const toggleMobileSidebar = (side: 'left' | 'right') => {
    setMobileSidebar(prev => prev === side ? 'none' : side);
  };

  const handleSelectSourceCheckbox = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedSourceIds(prev => 
      prev.includes(id) ? prev.filter(sid => sid !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedSourceIds.length === sources.length) {
      setSelectedSourceIds([]);
    } else {
      setSelectedSourceIds(sources.map(s => s.id));
    }
  };

  const handleDeleteSource = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSources(prev => prev.filter(s => s.id !== id));
    setSelectedSourceIds(prev => prev.filter(sid => sid !== id));
    if (activeSourceId === id) setActiveSourceId(null);
  };

  const handleFocusSource = (id: string) => {
    setActiveSourceId(id);
  };

  const handleOpenStudioTool = (toolId: string, label: string) => {
    if (isGuest) {
      setShowPaywallModal(true);
      return;
    }
    setIsGeneratingStudio(true);

    if (toolId.toLowerCase() === 'flashcards') setActiveFlashcardIndex(0);
    if (toolId.toLowerCase() === 'quiz') setQuizScores({});
    if (toolId.toLowerCase() === 'minigame') setMinigameState('start');

    setTimeout(() => {
      setIsGeneratingStudio(false);
      setStudioModalTool(toolId);
      
      const newOut: SavedOutput = {
        id: `o${Date.now()}`,
        type: toolId.toLowerCase(),
        title: label,
        content: '', 
        sourceCount: selectedSourceIds.length,
        timeString: 'Vừa xong',
        isLoading: false
      };
      setSavedOutputs(prev => [newOut, ...prev]);
    }, 1200);
  };

  const RenderStudioContent = (toolId: string | null) => {
    if (!toolId) return null;
    const tid = toolId.toLowerCase();

    switch (tid) {
      case 'mindmap':
        return (
          <div className="tv-mindmap-container">
            <div className="tv-mindmap-header">
               <h3>Sơ đồ tư duy: {toolId}</h3>
               <p>Sơ đồ hóa các khái niệm then chốt từ {selectedSourceIds.length} tài liệu.</p>
            </div>
            <div className="tv-mindmap-canvas">
              <div className="tv-mindmap-node central animate-float">
                <BrainCircuit size={20} />
                <span>Nghiên cứu Digesty</span>
              </div>
              
              <div className="tv-mindmap-connection-line v-line"></div>
              
              <div className="tv-mindmap-row">
                <div className="tv-mindmap-branch">
                  <div className="tv-mindmap-node secondary">
                    <Layers size={16} />
                    <span>Dữ liệu (RAG)</span>
                  </div>
                  <div className="tv-mindmap-connection-line v-short"></div>
                  <div className="tv-mindmap-sub-nodes">
                    <div className="tv-mindmap-node tertiary">Vector DB</div>
                    <div className="tv-mindmap-node tertiary">Embedding</div>
                  </div>
                </div>

                <div className="tv-mindmap-branch">
                  <div className="tv-mindmap-node secondary">
                    <Layout size={16} />
                    <span>Trạm Viết</span>
                  </div>
                  <div className="tv-mindmap-connection-line v-short"></div>
                  <div className="tv-mindmap-sub-nodes">
                    <div className="tv-mindmap-node tertiary">Studio Grid</div>
                    <div className="tv-mindmap-node tertiary">Digest UI</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case 'quiz':
        return (
          <div className="tv-quiz-container">
            <div className="tv-quiz-progress">
               <div className="tv-progress-track"><div className="tv-progress-fill" style={{ width: '33%' }}></div></div>
               <span>Câu hỏi 1 / 3</span>
            </div>
            
            <div className="tv-quiz-card animate-slide-in">
              <h3 className="tv-quiz-question">Câu hỏi: Ưu điểm cốt lõi của việc sử dụng Vector Database trong hệ thống Trạm Viết là gì?</h3>
              <div className="tv-quiz-options">
                {[
                  { id: 'a', text: 'Tăng tốc độ tải file PDF truyền thống' },
                  { id: 'b', text: 'Hỗ trợ tìm kiếm theo ngữ nghĩa thay vì từ khóa' },
                  { id: 'c', text: 'Giảm chi phí lưu trữ trên ổ đĩa vật lý' },
                  { id: 'd', text: 'Thay thế hoàn toàn sự cần thiết của LLM' }
                ].map((opt) => (
                  <label key={opt.id} className={`tv-quiz-option ${quizScores[1] === opt.id ? 'selected' : ''}`}>
                    <input 
                      type="radio" 
                      name="quiz1" 
                      checked={quizScores[1] === opt.id}
                      onChange={() => setQuizScores(prev => ({ ...prev, 1: opt.id }))}
                    />
                    <span className="opt-letter">{opt.id.toUpperCase()}</span>
                    <span className="opt-text">{opt.text}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="tv-quiz-footer">
               <button className="tv-modal-action-btn primary" onClick={() => alert('Chính xác! Bạn đã hiểu đúng về RAG.')}>Kiểm tra đáp án</button>
            </div>
          </div>
        );
      case 'flashcards':
        const cardsArr = [
          { front: 'RAG stands for?', back: 'Retrieval-Augmented Generation' },
          { front: 'Pinecone used for?', back: 'Vector Database storage and retrieval' },
          { front: 'What is Semantic Search?', back: 'Search based on meaning rather than literal strings' }
        ];
        return (
          <div className="tv-flashcards-container">
            <div className="tv-flashcard-wrapper">
              <div className="tv-flashcard-3d" onClick={(e) => e.currentTarget.classList.toggle('flipped')}>
                <div className="tv-card-side front">
                  <div className="card-badge">THUẬT NGỮ</div>
                  <h3>{cardsArr[activeFlashcardIndex].front}</h3>
                  <p className="hint">(Nhấn để lật)</p>
                </div>
                <div className="tv-card-side back">
                  <div className="card-badge">ĐỊNH NGHĨA</div>
                  <p>{cardsArr[activeFlashcardIndex].back}</p>
                </div>
              </div>
            </div>
            <div className="tv-flashcards-nav">
              <button 
                className="nav-btn" 
                onClick={() => setActiveFlashcardIndex(prev => Math.max(0, prev - 1))}
                disabled={activeFlashcardIndex === 0}
              >
                <ChevronLeft size={20} />
              </button>
              <div className="nav-info">{activeFlashcardIndex + 1} / {cardsArr.length}</div>
              <button 
                className="nav-btn" 
                onClick={() => setActiveFlashcardIndex(prev => Math.min(cardsArr.length - 1, prev + 1))}
                disabled={activeFlashcardIndex === cardsArr.length - 1}
              >
                <ChevronLeft size={20} style={{ transform: 'rotate(180deg)' }} />
              </button>
            </div>
          </div>
        );
      case 'infographic':
        return (
          <div className="tv-infographic-dashboard">
            <div className="tv-info-header">
               <h2>Báo Cáo Phân Tích Tổng Quan</h2>
               <p>Insights từ cơ sở dữ liệu tri thức của bạn</p>
            </div>
            <div className="tv-info-grid">
               <div className="tv-info-stat-box">
                  <div className="stat-icon purple"><BrainCircuit size={20} /></div>
                  <div className="stat-data">
                     <span className="val">92.4%</span>
                     <span className="lab">Mức độ liên quan</span>
                  </div>
               </div>
               <div className="tv-info-stat-box">
                  <div className="stat-icon blue"><FileText size={20} /></div>
                  <div className="stat-data">
                     <span className="val">2.5k</span>
                     <span className="lab">Token trích xuất</span>
                  </div>
               </div>
            </div>
            <div className="tv-info-visuals">
               <div className="tv-visual-card">
                  <h4>Cấu trúc nội dung</h4>
                  <div className="bar-chart">
                     <div className="bar-row"><span className="label">Lý thuyết</span><div className="bar-fill" style={{ width: '80%', background: '#7c3aed' }}></div></div>
                     <div className="bar-row"><span className="label">Ví dụ</span><div className="bar-fill" style={{ width: '45%', background: '#3b82f6' }}></div></div>
                  </div>
               </div>
            </div>
          </div>
        );
      case 'debate':
        return (
          <div className="tv-debate-container">
            <div className="tv-debate-intro">
               <div className="moderator-avatar">AI</div>
               <div className="intro-text">"Chào mừng bạn đến với phiên tranh luận AI. Hôm nay chúng ta sẽ mổ xẻ các góc nhìn về: Việc sử dụng AI trong tóm tắt tài liệu."</div>
            </div>
            <div className="tv-debate-dual-panel">
               <div className="debate-side support animate-slide-left">
                  <div className="side-header">VẾ ỦNG HỘ</div>
                  <div className="argument-list">
                     <div className="arg-bubble">"Tiết kiệm 90% thời gian đọc tài liệu thô."</div>
                     <div className="arg-bubble">"Nhận diện được các mẫu dữ liệu ẩn mà con người dễ dàng bỏ sót."</div>
                  </div>
               </div>
               <div className="debate-side opposition animate-slide-right">
                  <div className="side-header">VẾ PHẢN BIỆN</div>
                  <div className="argument-list">
                     <div className="arg-bubble">"Nguy cơ bị 'ảo giác' (hallucination) khiến thông tin không còn chính xác."</div>
                     <div className="arg-bubble">"Mất đi sắc thái ngữ cảnh sâu sắc mà chỉ con người mới cảm nhận được."</div>
                  </div>
               </div>
            </div>
          </div>
        );
      case 'comic':
        return (
          <div className="tv-comic-storyboard">
            <div className="comic-panel">
               <div className="comic-illustration comic-pattern-1"></div>
               <div className="comic-caption">Bảng 1: Mark đang chìm trong núi tài liệu PDF dài hàng nghìn trang.</div>
            </div>
            <div className="comic-panel">
               <div className="comic-illustration comic-pattern-2"></div>
               <div className="comic-caption">Bảng 2: Digesty AI xuất hiện, quét sạch mọi sự nhầm lẫn chỉ trong giây lát.</div>
            </div>
            <div className="comic-panel">
               <div className="comic-illustration comic-pattern-1"></div>
               <div className="comic-caption">Bảng 3: Một báo cáo hoàn hảo hiện ra, giúp Mark tỏa sáng trong cuộc họp.</div>
            </div>
          </div>
        );
      case 'minigame':
        return (
          <div className="tv-minigame-arcade">
            {minigameState === 'start' && (
              <div className="arcade-screen start">
                <Sparkles size={48} className="spin-gold" />
                <h2>AI Challenge</h2>
                <button className="tv-modal-action-btn primary large" onClick={() => setMinigameState('playing')}>BẮT ĐẦU CHƠI</button>
              </div>
            )}
            {minigameState === 'playing' && (
              <div className="arcade-screen playing animate-pulse-soft">
                 <div className="game-timer">15s</div>
                 <p className="game-prompt">Hãy chọn đâu là định nghĩa đúng của Pinecone?</p>
                 <div className="game-choices">
                    <button className="choice-btn" onClick={() => setMinigameState('end')}>Hệ quản trị CSDL quan hệ</button>
                    <button className="choice-btn correct" onClick={() => setMinigameState('end')}>Cơ sở dữ liệu Vector</button>
                 </div>
              </div>
            )}
            {minigameState === 'end' && (
              <div className="arcade-screen end">
                 <h3>KẾT THÚC!</h3>
                 <div className="score-badge">SCORE: 100</div>
                 <button className="tv-modal-action-btn primary" onClick={() => setMinigameState('start')}>Chơi lại</button>
              </div>
            )}
          </div>
        );
      case 'graph':
        return (
          <div className="tv-graph-visualization">
            <div className="graph-node main" style={{ top: '50%', left: '50%' }}>Trạm Viết</div>
            <div className="graph-node sub" style={{ top: '20%', left: '30%' }}>RAG Flow</div>
            <div className="graph-node sub" style={{ top: '20%', left: '70%' }}>Knowledge base</div>
            <div className="graph-node sub" style={{ top: '80%', left: '40%' }}>Pinecone</div>
            <div className="graph-node sub" style={{ top: '80%', left: '60%' }}>LLM Core</div>
            <p className="graph-legend">Đây là đồ thị kiến thức mô phỏng mối liên hệ giữa các khái niệm.</p>
          </div>
        );
      case 'reports':
        return (
          <div className="tv-premium-report">
            <div className="report-toc">
               <h4>MỤC LỤC</h4>
               <ul><li>1. Tóm tắt điều hành</li><li>2. Phân tích chi tiết</li><li>3. Kết luận và đề xuất</li></ul>
            </div>
            <div className="report-body">
               <section>
                  <h3>1. Tóm tắt điều hành</h3>
                  <p>Dựa trên việc phân tích {selectedSourceIds.length} tài liệu, chúng tôi nhận thấy một xu hướng rõ rệt trong việc áp dụng AI vào quy trình làm việc hiện đại...</p>
               </section>
               <section>
                  <h3>2. Phân tích chi tiết</h3>
                  <p>Các luận điểm chính được trích xuất bao gồm: Tối ưu hóa chi phí, Tăng cường độ chính xác dữ liệu...</p>
                  <div className="report-quote">"Việc tích hợp RAG là bước đi không thể thiếu cho các hệ thống Knowledge Management thế hệ mới."</div>
               </section>
            </div>
          </div>
        );
      default:
        return (
          <div className="tv-studio-placeholder-card">
            <h3>{tid.toUpperCase()}</h3>
            <p>Nội dung mô phỏng cho {tid} đang được xử lý...</p>
          </div>
        );
    }
  };

  const handleAddSource = () => {
    if (!newSourceUrl.trim()) return;
    if (isGuest && sources.length >= 1) {
      setShowPaywallModal(true);
      return;
    }
    const newId = `s${Date.now()}`;
    const domain = newSourceUrl.replace(/^https?:\/\//, '').split('/')[0] || 'Unknown Link';
    const isUrl = newSourceUrl.startsWith('http') || newSourceUrl.includes('.com') || newSourceUrl.includes('.vn');
    const sourceType = isUrl ? 'url' : 'text';
    const sourceTitle = newSourceUrl.length > 30 ? newSourceUrl.substring(0, 30) + '...' : newSourceUrl;

    setSources([{
      id: newId,
      title: sourceTitle,
      type: sourceType,
      url: isUrl ? domain : 'Pasted Text',
      summary: 'Đang trích xuất nội dung và luận điểm cốt lõi...',
      keyPoints: [],
      originalText: 'Đang nạp toàn bộ dữ liệu văn bản thô...'
    }, ...sources]);
    setSelectedSourceIds([...selectedSourceIds, newId]);
    setNewSourceUrl('');
    setIsAddingSource(false);

    setTimeout(() => {
        setSources(prev => prev.map(s => s.id === newId ? {...s, 
          summary: `Nội dung tài liệu [${sourceTitle}] đã được nạp thành công. Văn bản đã được trích xuất và tối ưu hóa để AI xử lý.`,
          keyPoints: ["Hệ thống phân giải 100% văn bản text", "Phân tích LLM nhận diện Heading chuẩn xác", "Tiết kiệm thời gian đọc tài liệu dài"],
          originalText: `(Đoạn mô phỏng nội dung văn bản gốc dài của ${sourceTitle})... Công nghệ đang thay đổi nhanh chóng và việc đọc hiểu trở nên quá sức. Trong nghiên cứu này, chúng tôi tập trung vào RAG...`
        } : s))
    }, 1500);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    const slotsAvailable = 10 - sources.length;
    const filesToUpload = files.slice(0, slotsAvailable);
    
    const newSources: Source[] = filesToUpload.map(file => ({
      id: `s${Date.now()}_${Math.random()}`,
      title: file.name,
      type: 'pdf',
      url: `${(file.size / 1024 / 1024).toFixed(2)} MB`,
      summary: `Đang phân tích tệp đính kèm ${file.name}...`,
      keyPoints: [],
      originalText: 'Đang bóc tách text từ file hệ thống...'
    }));

    setSources(prev => [...newSources, ...prev]);
    setSelectedSourceIds(prev => [...prev, ...newSources.map(s => s.id)]);
    setIsAddingSource(false);

    setTimeout(() => {
        setSources(prev => prev.map(s => {
          if (newSources.find(ns => ns.id === s.id)) return {...s, 
             summary: `Tệp ${s.title} đã được tải và đọc thành công. Dữ liệu văn bản bên trong đã sẵn sàng.`,
             keyPoints: ["Xử lý thành công định dạng PDF", "Dung lượng văn bản gốc được nén cho AI", "Hỗ trợ phân rã đa nguồn"],
             originalText: `[Bản Text Thô của ${s.title}]\n\nĐây là mô phỏng vùng hiển thị văn bản Text nguyên gốc được hệ thống trích xuất...`
          };
          return s;
        }));
    }, 2000);
  };

  const handleSendMessage = () => {
    if (!inputText.trim()) return;
    setMessages(prev => [...prev, { id: Date.now().toString(), role: 'user', content: inputText }]);
    setInputText('');
    setIsChatLoading(true);

    setTimeout(() => {
      const activeSrc = sources.find(s => s.id === activeSourceId);
      const aiResponse = activeSourceId 
        ? `Tập trung vào tài liệu [${activeSrc?.title}], câu trả lời cho bạn là: Nội dung này rất tiềm năng cho việc tối ưu hóa.`
        : `Dựa trên ${selectedSourceIds.length} tài liệu bạn chọn, hệ thống phân tích rằng: việc kết hợp dữ liệu đa nguồn sẽ cho kết quả tốt nhất.`;
      setMessages(prev => [...prev, { id: Date.now().toString(), role: 'ai', content: aiResponse }]);
      setIsChatLoading(false);
    }, 1500);
  };

  const activeSourceObj = sources.find(s => s.id === activeSourceId);

  return (
    <div className="tramviet-container">
      {/* Exact Header from TramViet */}
      <header className="tv-header">
        <div className="tv-mobile-menu-btn" onClick={() => toggleMobileSidebar('left')}>
          <Menu size={20} />
        </div>

        <div className="tv-logo-area" onClick={() => window.location.href = '/'}>
          <Sparkles size={24} color="#dc2626" />
          <h1 className="tv-logo-title" style={{ marginLeft: '0.5rem' }}>Digesty Digest</h1>
        </div>

        <nav className="tv-tabs desktop-only">
          {['Digest', 'Ghi chú', 'Tài liệu', 'Lịch sử'].map((tab) => (
            <button 
              key={tab}
              className={`tv-tab-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab === 'Digest' && <Sparkles size={14} />}
              {tab}
            </button>
          ))}
        </nav>

        <div className="tv-header-actions" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <div className="tv-mobile-menu-btn" onClick={() => toggleMobileSidebar('right')}>
            <LayoutDashboard size={20} />
          </div>
          <button className="tv-tab-btn desktop-only" onClick={() => setIsStudioOpen(!isStudioOpen)}>
            {isStudioOpen ? <PanelRightClose size={16} /> : <PanelRightOpen size={16} />}
            <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Studio</span>
          </button>
          <button
            onClick={() => setIsGuest(!isGuest)}
            style={{
              padding: '0.4rem 1rem', borderRadius: '99px', border: 'none',
              background: isGuest ? 'rgba(255,255,255,0.12)' : 'var(--accent-red)',
              color: 'white', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer'
            }}
          >
            {isGuest ? 'Đăng nhập' : '✔ Thành viên'}
          </button>
          <button className="tv-tab-btn desktop-only"><HelpCircle size={16} /></button>
        </div>
      </header>

      <main className="tv-workspace">
        {/* Left Panel with Source Viewer Mirror */}
        <aside className={`tv-sidebar ${mobileSidebar === 'left' ? 'mobile-visible' : ''}`}>
          {activeSourceId && activeSourceObj ? (
             <div className="tv-source-viewer" style={{ backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '1rem', padding: '1rem', flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
               <div className="tv-viewer-back" onClick={() => setActiveSourceId(null)} style={{ fontSize: '0.8rem', color: '#dc2626', cursor: 'pointer', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                 <ChevronLeft size={14} /> Trở lại danh sách
               </div>
               <h3 style={{ fontSize: '0.9rem', fontWeight: 600, color: '#0f172a', marginBottom: '1rem' }}>{activeSourceObj.title}</h3>
               <div style={{ fontSize: '0.85rem', lineHeight: 1.6, color: '#475569', overflowY: 'auto', flex: 1 }}>
                 {activeSourceObj.originalText}
               </div>
             </div>
          ) : (
            <>
              <div className="tv-sidebar-header">
                <span>Nguồn tài liệu</span>
                <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{sources.length}/10</span>
              </div>
              <button className={`tv-add-source-btn ${isAddingSource ? 'active' : ''}`} onClick={() => setIsAddingSource(true)}>
                + Thêm nguồn mới
              </button>
              <div className="tv-sources-list">
                <div className="tv-select-all" onClick={handleSelectAll}>
                  <div style={{ marginRight: '0.75rem', display: 'flex' }}>
                    {selectedSourceIds.length === sources.length && sources.length > 0 ? <CheckSquare size={16} color="#dc2626" /> : <Square size={16} color="#94a3b8" />}
                  </div>
                  <span>Chọn tất cả nguồn</span>
                </div>
                {sources.map(src => {
                  const checked = selectedSourceIds.includes(src.id);
                  const isActive = activeSourceId === src.id;
                  return (
                    <div key={src.id} className={`tv-source-item ${isActive ? 'active-ui' : ''}`} onClick={() => handleFocusSource(src.id)}>
                      <div onClick={(e) => handleSelectSourceCheckbox(src.id, e)} style={{ display: 'flex', marginRight: '0.625rem' }}>
                        {checked ? <CheckSquare size={16} color="#dc2626" /> : <Square size={16} color="#94a3b8" />}
                      </div>
                      <div style={{ flex: 1, overflow: 'hidden' }}>
                        <div style={{ fontSize: '0.8125rem', fontWeight: 500, whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>{src.title}</div>
                      </div>
                      <button className="tv-delete-source-btn" onClick={(e) => handleDeleteSource(src.id, e)}><Trash2 size={13} /></button>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </aside>

        {/* Center Panel Mirror */}
        <section className="tv-main-panel">
          <div className="tv-context-bar">
            <span className="tv-digest-pill">Digest Mode</span>
            <h2 className="tv-digest-title">
              {activeSourceObj ? activeSourceObj.title : (sources.length > 0 ? `Tổng hợp từ ${selectedSourceIds.length} tài liệu` : "Vui lòng chọn nguồn")}
            </h2>
          </div>

          <div className="tv-main-scrollable">
            {(activeSourceObj || (sources.length > 0 && selectedSourceIds.length > 0)) && (
              <div className="tv-digest-content-text" style={{ background: 'white', padding: '1.5rem', borderRadius: '1rem', border: '1px solid #e2e8f0', marginBottom: '2rem' }}>
                 <p style={{ fontWeight: 700, color: '#0f172a', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                   <Sparkles size={18} color="#dc2626" /> AI Tóm lược & Insight:
                 </p>
                 <p style={{ fontSize: '1rem', lineHeight: 1.6, color: '#334155' }}>
                   {activeSourceObj ? activeSourceObj.summary : "Bản tổng hợp insights được trích xuất từ các tài liệu bạn đã chọn ở cột bên trái."}
                 </p>
                 <div className="tv-key-points-grid" style={{ marginTop: '1.5rem' }}>
                   {(activeSourceObj?.keyPoints || ["Phân tích đa nguồn", "Trích xuất luận điểm", "Gợi ý hành động"]).map((kp, idx) => (
                     <div key={idx} className="tv-key-point-card" style={{ background: '#f8fafc', padding: '1rem', borderRadius: '0.75rem', border: '1px solid #f1f5f9' }}>
                       <span style={{ fontSize: '0.9rem', fontWeight: 600, color: '#1e293b' }}>{kp}</span>
                     </div>
                   ))}
                 </div>
              </div>
            )}

            <div className="chat-messages">
               {messages.map(msg => (
                  <div key={msg.id} className={`message ${msg.role}`}>
                    <div className="message-bubble">{msg.content}</div>
                  </div>
               ))}
               <div ref={messagesEndRef} />
            </div>
          </div>

          <div className="tv-input-container">
             <div className="chat-input-area">
               <input 
                 className="chat-input-field"
                 placeholder="Hỏi AI về tài liệu của bạn..." 
                 value={inputText}
                 onChange={(e) => setInputText(e.target.value)}
                 onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
               />
               <button className="send-button" onClick={handleSendMessage} disabled={!inputText.trim() || isChatLoading}>
                 {isChatLoading ? <RefreshCw size={18} className="animate-spin" /> : <Sparkles size={18} />}
               </button>
             </div>
          </div>
        </section>

        {/* Right Sidebar Mirror */}
        <aside className={`tv-studio ${mobileSidebar === 'right' ? 'mobile-visible' : ''} ${!isStudioOpen ? 'collapsed' : ''}`}>
          <div className="tv-studio-header-new">
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Studio</h3>
            <Layout size={18} color="#64748b" />
          </div>
          
          <div className="tv-studio-grid">
            {[
              { id: 'MindMap', label: 'Sơ đồ tư duy', icon: <GitBranch size={20} />, color: '#fdf2f8' },
              { id: 'Graph', label: 'Đồ thị kiến thức', icon: <BrainCircuit size={20} />, color: '#eff6ff' },
              { id: 'Infographic', label: 'Infographics', icon: <ImageIcon size={20} />, color: '#f5f3ff' },
              { id: 'Debate', label: 'Tranh biện AI', icon: <MessageCircle size={20} />, color: '#fffbeb' },
              { id: 'Comic', label: 'Truyện tranh', icon: <ImageIcon size={20} />, color: '#f0fdf4' },
              { id: 'Flashcards', label: 'Bộ Flashcards', icon: <Layers size={20} />, color: '#fff7ed' },
              { id: 'Quiz', label: 'Trắc nghiệm', icon: <HelpCircle size={20} />, color: '#ecfeff' },
              { id: 'Minigame', label: 'Minigame', icon: <Sparkles size={20} />, color: '#fdf2f8' },
              { id: 'Reports', label: 'Báo cáo chuyên sâu', icon: <FileText size={20} />, color: '#eff6ff' },
            ].map(tool => (
              <div 
                key={tool.id} 
                className="tv-studio-grid-card" 
                style={{ backgroundColor: tool.color, border: 'none' }}
                onClick={() => handleOpenStudioTool(tool.id, tool.label)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', color: '#475569' }}>
                   {tool.icon}
                   <ChevronLeft size={16} style={{ transform: 'rotate(180deg)', opacity: 0.5 }} />
                </div>
                <div className="tv-studio-card-label">{tool.label}</div>
              </div>
            ))}
          </div>

          {savedOutputs.length > 0 && (
            <div className="tv-studio-history-section" style={{ padding: '1rem' }}>
              <div className="tv-studio-section-title">LỊCH SỬ TẠO</div>
              <div className="tv-studio-history-list">
                {savedOutputs.map(out => (
                  <div key={out.id} className="tv-studio-history-item" onClick={() => setStudioModalTool(out.type)}>
                    <div className="tv-history-item-icon" style={{ backgroundColor: '#fff' }}>
                       {out.type === 'mindmap' && <GitBranch size={14} />}
                       {out.type === 'quiz' && <HelpCircle size={14} />}
                       <Sparkles size={14} />
                    </div>
                    <div className="tv-history-item-info">
                       <div className="tv-history-item-title">{out.title}</div>
                       <div className="tv-history-item-meta">{out.sourceCount} sources • {out.timeString}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </aside>

        {/* Modal Clones from TramViet */}
        {studioModalTool && (
          <div className="tv-modal-overlay" onClick={() => setStudioModalTool(null)}>
            <div className="tv-outer-modal-header">
               <button className="tv-close-modal-btn" onClick={() => setStudioModalTool(null)}><X size={20} /></button>
            </div>
            <div className="tv-output-modal large" onClick={e => e.stopPropagation()}>
               <div className="tv-studio-modal-content">
                  {RenderStudioContent(studioModalTool)}
               </div>
               <div className="tv-studio-modal-footer">
                  <button className="tv-modal-action-btn" onClick={() => setStudioModalTool(null)}>Đóng</button>
                  <button className="tv-modal-action-btn primary" onClick={() => alert('Đã lưu vào thư viện!')}>Lưu vào thư viện</button>
               </div>
            </div>
          </div>
        )}

        {isAddingSource && (
          <div className="tv-modal-overlay" onClick={() => setIsAddingSource(false)}>
            <div className="tv-output-modal" onClick={e => e.stopPropagation()}>
              <h3>Thêm nguồn tài liệu mới</h3>
              <p style={{ fontSize: '0.85rem', color: '#64748b' }}>Dán URL trang web hoặc tải lên tệp tin để AI bắt đầu học.</p>
              
              <div style={{ margin: '1.5rem 0' }}>
                <input 
                  type="text" 
                  className="tv-url-input" 
                  placeholder="Dán link bài viết hoặc video Youtube..." 
                  value={newSourceUrl}
                  onChange={(e) => setNewSourceUrl(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddSource()}
                />
              </div>

              <div className="tv-upload-zone" onClick={() => fileInputRef.current?.click()}>
                <input type="file" ref={fileInputRef} style={{ display: 'none' }} onClick={(e) => (e.target as any).value = null} onChange={handleFileUpload} multiple />
                <Upload size={32} color="#dc2626" />
                <p>Nhấn để chọn file (PDF, TXT, DOCX)</p>
                <span>Hỗ trợ tối đa 10 file cùng lúc</span>
              </div>

              <div className="tv-studio-modal-footer">
                <button className="tv-modal-action-btn" onClick={() => setIsAddingSource(false)}>Hủy bỏ</button>
                <button className="tv-modal-action-btn primary" onClick={handleAddSource}>Xác nhận thêm</button>
              </div>
            </div>
          </div>
        )}

        {isGeneratingStudio && (
          <div className="tv-studio-overlay-loading">
             <RefreshCw className="animate-spin" size={24} color="#dc2626" />
          </div>
        )}

        {showPaywallModal && (
          <div className="tv-modal-overlay" onClick={() => setShowPaywallModal(false)}>
            <div className="tv-output-modal" style={{ background: 'linear-gradient(135deg, #1e1e2e 0%, #2d1b4e 100%)', color: 'white', textAlign: 'center' }}>
               <Sparkles size={48} style={{ margin: '0 auto 1rem' }} />
               <h2>Mở khóa Digesty Digest</h2>
               <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '1.5rem' }}>Đăng nhập để sử dụng toàn bộ tính năng Studio và thêm không giới hạn nguồn.</p>
               <button className="tv-modal-action-btn primary" style={{ width: '100%', padding: '1rem' }} onClick={() => { setIsGuest(false); setShowPaywallModal(false); }}>🚀 Đăng nhập miễn phí</button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
