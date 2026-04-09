import { useState } from 'react';
import { Menu } from 'lucide-react';
import './Workspace.css';

import SourcePanel, { SourceInfo } from '../components/SourcePanel';
import WorkspaceChat, { ChatMessage } from '../components/WorkspaceChat';

export default function DigestyWorkspace() {
  const [sources, setSources] = useState<SourceInfo[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const handleAddSource = (source: SourceInfo) => {
    setSources(prev => [...prev, source]);
  };

  const handleRemoveSource = (id: string) => {
    setSources(prev => prev.filter(s => s.id !== id));
  };

  const handleSendMessage = (text: string, type: 'chat' | 'mindmap' | 'flashcard' | 'report' = 'chat') => {
    if (sources.length === 0) {
      alert("Vui lòng thêm ít nhất một Nguồn Tài Liệu trước khi hỏi.");
      setIsSidebarOpen(true);
      return;
    }

    const newUserMsg: ChatMessage = {
      id: Math.random().toString(),
      role: 'user',
      content: text
    };
    
    setMessages(prev => [...prev, newUserMsg]);
    setIsLoading(true);

    // Mock AI Response after delay
    setTimeout(() => {
      let aiContent = "";
      let citations: number[] = [];

      switch (type) {
        case 'mindmap':
          aiContent = "Dây là sơ đồ tư duy (Mindmap) tổng hợp:\n- Mốc thời gian\n  - Sự kiện A\n  - Sự kiện B\n- Khái niệm chính\n  - Định nghĩa cơ bản";
          citations = [1];
          break;
        case 'flashcard':
          aiContent = "**Q: Định nghĩa chính là gì?**\n**A:** Đó là khái niệm nền tảng giải thích cách hoạt động.\n\n**Q: Làm sao để ứng dụng?**\n**A:** Áp dụng công thức X vào môi trường Y.";
          citations = [1, 2];
          break;
        case 'report':
          aiContent = "### Báo cáo Tổng hợp\nDựa trên các tài liệu đã cung cấp, chúng ta có thể kết luận rằng phương pháp mới mang lại hiệu quả cao hơn 20% so với phương pháp cũ. Các dẫn chứng chỉ ra sự thay đổi trong hành vi người dùng...";
          citations = [1, 2, 3].filter(c => c <= sources.length);
          break;
        default:
          aiContent = "Dựa trên các tài liệu bạn vừa tải lên, thông tin bạn hỏi được đề cập rất rõ ở chương 2. Nó nhấn mạnh quá trình tối ưu hóa bộ nhớ.";
          citations = [1]; // Mocking a citation pointing to the first source
      }

      const newAiMsg: ChatMessage = {
        id: Math.random().toString(),
        role: 'ai',
        content: aiContent,
        citations: citations.filter(c => c <= sources.length) // Only cite if source exists
      };

      setMessages(prev => [...prev, newAiMsg]);
      setIsLoading(false);
    }, 1500);
  };

  const handleCitationClick = (citationIndex: number) => {
    if (!isSidebarOpen) setIsSidebarOpen(true);
    // In a real app, this would highlight the specific source in the sidebar
    console.log("Citing source index:", citationIndex);
    alert(`Đang xem nguồn: ${sources[citationIndex - 1]?.title || 'Unknown'}`);
  };

  return (
    <div className="workspace-container">
      {/* Absolute Toggle Button for collapsed state */}
      {!isSidebarOpen && (
        <button 
          className="toggle-sidebar-btn" 
          onClick={() => setIsSidebarOpen(true)}
          title="Mở Danh sách Nguồn"
        >
          <Menu size={20} />
        </button>
      )}

      {/* Main Chat Area */}
      <WorkspaceChat 
        messages={messages} 
        onSendMessage={handleSendMessage} 
        onCitationClick={handleCitationClick}
        isLoading={isLoading} 
      />

      {/* Floating/Collapsible Sidebar */}
      <SourcePanel 
        sources={sources} 
        onAddSource={handleAddSource} 
        onRemoveSource={handleRemoveSource}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
    </div>
  );
}
