import { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, BrainCircuit, ListTodo, FileText } from 'lucide-react';

export interface ChatMessage {
  id: string;
  role: 'user' | 'ai';
  content: string;
  citations?: number[];
}

interface WorkspaceChatProps {
  messages: ChatMessage[];
  onSendMessage: (text: string, type?: 'chat' | 'mindmap' | 'flashcard' | 'report') => void;
  onCitationClick: (citationIndex: number) => void;
  isLoading: boolean;
}

export default function WorkspaceChat({ messages, onSendMessage, onCitationClick, isLoading }: WorkspaceChatProps) {
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = () => {
    if (!inputText.trim()) return;
    onSendMessage(inputText);
    setInputText('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Helper to render text with citation badges
  const renderContentWithCitations = (content: string, citations?: number[]) => {
    if (!citations || citations.length === 0) return <span>{content}</span>;
    
    return (
      <span>
        {content}
        {citations.map((c, i) => (
          <span 
            key={i} 
            className="citation-badge" 
            onClick={() => onCitationClick(c)}
            title={`Xem nguồn [${c}]`}
          >
            {c}
          </span>
        ))}
      </span>
    );
  };

  return (
    <div className="workspace-chat-area">
      <div className="chat-messages">
        {messages.length === 0 ? (
          <div style={{ margin: 'auto', textAlign: 'center', color: '#64748b', maxWidth: '400px' }}>
            <Sparkles size={48} style={{ margin: '0 auto 1rem', opacity: 0.5, color: '#dc2626' }} />
            <h2 style={{ color: '#0f172a', fontSize: '1.25rem', marginBottom: '0.5rem' }}>Trạm Viết - Đa Tài Liệu</h2>
            <p>Hỏi đáp đa tài liệu thông minh. Tải nguồn tài liệu ở panel bên cạnh để bắt đầu trò chuyện hoặc tạo Mindmap, Flashcard tự động.</p>
          </div>
        ) : (
          messages.map(msg => (
            <div key={msg.id} className={`message ${msg.role}`}>
              <div className="message-bubble">
                {renderContentWithCitations(msg.content, msg.citations)}
              </div>
            </div>
          ))
        )}
        
        {isLoading && (
          <div className="message ai">
            <div className="message-bubble" style={{ display: 'flex', gap: '4px' }}>
              <span style={{ animation: 'pulse 1.5s infinite', color: '#dc2626' }}>●</span>
              <span style={{ animation: 'pulse 1.5s infinite 0.2s', color: '#dc2626' }}>●</span>
              <span style={{ animation: 'pulse 1.5s infinite 0.4s', color: '#dc2626' }}>●</span>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      <div style={{ marginTop: 'auto' }}>
        <div className="quick-actions">
          <button 
            className="quick-action-btn"
            onClick={() => onSendMessage("Tạo sơ đồ tư duy (Mindmap) tổng hợp các tài liệu này.", 'mindmap')}
          >
            <BrainCircuit size={14} /> Mindmap
          </button>
          <button 
            className="quick-action-btn"
            onClick={() => onSendMessage("Trích xuất các câu hỏi Flashcard quan trọng nhất.", 'flashcard')}
          >
            <ListTodo size={14} /> Flashcards
          </button>
          <button 
            className="quick-action-btn"
            onClick={() => onSendMessage("Viết một bản báo cáo tóm tắt phân tích sâu (Report) từ các nguồn đã chọn.", 'report')}
          >
            <FileText size={14} /> Khảo cứu / Report
          </button>
        </div>

        <div className="chat-input-area">
          <div className="chat-input-box">
             <textarea 
               className="chat-input-field"
               placeholder="Hỏi bất cứ thông tin gì dựa trên tài liệu..."
               value={inputText}
               onChange={(e) => setInputText(e.target.value)}
               onKeyDown={handleKeyDown}
               rows={1}
             />
             <button 
               className="send-button"
               disabled={!inputText.trim() || isLoading}
               onClick={handleSend}
             >
               <Send size={18} />
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}
