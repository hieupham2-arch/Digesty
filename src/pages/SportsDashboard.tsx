import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Share2, Flame, Angry, Frown, ShieldQuestion, ChevronDown } from 'lucide-react';
import './SportsDashboard.css';



const memeStyles = [
  { id: 'blame_ref', label: 'Đổ tại trọng tài', icon: <Angry size={20} /> },
  { id: 'trash_talk', label: 'Gáy bẩn vô cực', icon: <Flame size={20} /> },
  { id: 'despair', label: 'HLV Bất lực', icon: <Frown size={20} /> },
  { id: 'cave', label: 'Hang kiên cố', icon: <ShieldQuestion size={20} /> }
];

export default function SportsDashboard() {
  const navigate = useNavigate();
  const [selectedStyle, setSelectedStyle] = useState(memeStyles[1].id);
  const [isGenerating, setIsGenerating] = useState(false);
  const [memeResult, setMemeResult] = useState<string | null>(null);
  const [showXAI, setShowXAI] = useState(false);

  const handleGenerateMeme = () => {
    setIsGenerating(true);
    setMemeResult(null);
    setTimeout(() => {
      setIsGenerating(false);
      setMemeResult('https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=800&q=80'); 
    }, 4500);
  };

  return (
    <div className="sports-page-wrapper">
      <header className="sports-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
           <div className="header-brand-logo" onClick={() => window.location.href = '/'}>
              DIGESTY
           </div>
           
           <div style={{ display: 'flex', gap: '1.5rem', fontWeight: 600, fontSize: '0.9rem', color: '#94a3b8' }}>
              <span style={{ cursor: 'pointer', color: '#3b82f6' }}>THỂ THAO</span>
              <span style={{ cursor: 'pointer' }} onClick={() => navigate('/tarot')}>TAROT TÂM LINH ✨</span>
           </div>
        </div>
        
        <button className="auth-btn">Đăng nhập</button>
      </header>

      <div className="sports-banner">
         <h1>DIGESTY SPORTS</h1>
         <p>DỰ ĐOÁN BÓNG ĐÁ BẰNG AI</p>
      </div>

      <div className="sports-container">
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', justifyContent: 'center' }}>
           <button style={{ padding: '0.5rem 1rem', background: 'white', border: 'none', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, color: '#1e293b' }}>
             Premier League <ChevronDown size={14} />
           </button>
           <button style={{ padding: '0.5rem 1rem', background: 'white', border: 'none', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, color: '#1e293b' }}>
             Vòng 32 <ChevronDown size={14} />
           </button>
        </div>

        {/* HERO CARD MATCH */}
        <div className="sports-white-card">
           <h2 className="card-header-title">DỰ ĐOÁN & SĂN THƯỞNG</h2>
           <p className="card-header-sub">Đưa ra dự đoán trước khi trận đấu bắt đầu</p>
           
           <div className="match-hero-bg">
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
                 <span style={{ background: 'white', color: '#1e293b', padding: '0.25rem 0.75rem', borderRadius: '99px', fontSize: '0.75rem', fontWeight: 700 }}>🔥 Tâm điểm • Sau 19 ngày</span>
                 <span style={{ background: 'rgba(255,255,255,0.2)', padding: '0.25rem 0.75rem', borderRadius: '99px', fontSize: '0.75rem' }}>Xem thêm →</span>
              </div>
              <h2 style={{ fontSize: '3rem', fontWeight: 800, textAlign: 'center', margin: '2rem 0' }}>Premier League</h2>
           </div>

           <div className="match-score-row" onClick={() => navigate('/football/match/m1')} style={{ cursor: 'pointer', position: 'relative', zIndex: 10 }}>
              <div className="match-team">
                 <div className="match-team-logo" style={{ background: '#0e113a' }}></div>
                 <span className="match-team-name">Chelsea</span>
              </div>
              <div className="match-vs">VS<br/><span style={{ fontSize: '0.8rem', fontWeight: 500, color: '#64748b' }}>22:30</span></div>
              <div className="match-team">
                 <div className="match-team-logo" style={{ background: '#6cabdd' }}></div>
                 <span className="match-team-name">Manchester City</span>
              </div>
           </div>

           {/* DỰ ĐOÁN CỦA AI */}
           <div style={{ textAlign: 'center', padding: '1rem 0', fontWeight: 800, color: '#1e293b' }}>DỰ ĐOÁN CỦA AI</div>
           <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.5rem' }}>
              <span style={{ color: '#ef4444' }}>Chelsea 25%</span>
              <span style={{ color: '#94a3b8' }}>Hòa 25%</span>
              <span style={{ color: '#3b82f6' }}>Man City 50%</span>
           </div>
           <div style={{ width: '100%', height: '6px', background: '#e2e8f0', borderRadius: '3px', display: 'flex', overflow: 'hidden' }}>
              <div style={{ width: '25%', background: '#ef4444' }}></div>
              <div style={{ width: '25%', background: '#94a3b8' }}></div>
              <div style={{ width: '50%', background: '#3b82f6' }}></div>
           </div>

           {/* NÚT AI XAI (EXPLAINABLE AI) */}
           <div style={{ marginTop: '1rem', textAlign: 'center' }}>
              <button 
                onClick={() => setShowXAI(!showXAI)}
                style={{ background: 'rgba(59, 130, 246, 0.1)', color: '#2563eb', border: '1px solid rgba(59, 130, 246, 0.2)', padding: '0.5rem 1rem', borderRadius: '99px', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', transition: 'all 0.2s' }}
              >
                <Sparkles size={14} /> {showXAI ? 'Đóng Góc Nhìn AI' : 'Vì sao AI dự đoán thế này?'}
              </button>
           </div>
           
           {/* NỘI DUNG XAI */}
           {showXAI && (
             <div style={{ marginTop: '1rem', background: '#f8fafc', border: '1px solid #e2e8f0', borderLeft: '4px solid #3b82f6', borderRadius: '0.5rem', padding: '1rem', fontSize: '0.85rem', color: '#334155', animation: 'fadeIn 0.3s ease-out' }}>
               <strong style={{ color: '#0f172a', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                 <Sparkles size={16} color="#3b82f6" /> Góc Nhìn Chuyên Gia AI:
               </strong>
               <i>"Man City đang nắm lợi thế lớn 50% nhờ chuỗi 5 trận bất bại và tỷ lệ kiểm soát bóng tuyến giữa vượt trội. Chelsea vắng Caicedo khiến khả năng đánh chặn suy giảm đáng kể. Tuy nhiên, hàng thủ Man City khá mỏng ở cánh trái, tạo ra cơ hội phản công 25% cho Cole Palmer của Chelsea."</i>
             </div>
           )}

           {/* ORIGINAL PREDICTION PANEL */}
           <div className="purple-container">
               <h3 style={{ fontSize: '1.25rem' }}>DỰ ĐOÁN CỦA BẠN</h3>
               <div style={{ textAlign: 'center', fontSize: '0.85rem', opacity: 0.8, marginBottom: '1.5rem' }}>Chọn đội thắng để nhập tỉ số</div>
               <div style={{ display: 'grid', gridTemplateColumns: '1fr 0.5fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                  <button onClick={() => navigate('/football/match/m1')} style={{ background: '#1e0636', border: '1px solid rgba(255,255,255,0.1)', color: 'white', padding: '1rem', borderRadius: '0.5rem', fontWeight: 700, cursor: 'pointer' }}>Chelsea</button>
                  <button onClick={() => navigate('/football/match/m1')} style={{ background: '#1e0636', border: '1px solid rgba(255,255,255,0.1)', color: 'white', padding: '1rem', borderRadius: '0.5rem', fontWeight: 700, cursor: 'pointer' }}>Hòa</button>
                  <button onClick={() => navigate('/football/match/m1')} style={{ background: '#1e0636', border: '1px solid rgba(255,255,255,0.1)', color: 'white', padding: '1rem', borderRadius: '0.5rem', fontWeight: 700, cursor: 'pointer' }}>Manchester City</button>
               </div>
               <button onClick={() => navigate('/football/match/m1')} style={{ background: 'linear-gradient(45deg, #10b981, #059669)', color: 'white', border: 'none', padding: '1rem', width: '100%', borderRadius: '99px', fontWeight: 800, cursor: 'pointer', boxShadow: '0 4px 15px rgba(16, 185, 129, 0.4)' }}>
                   DỰ ĐOÁN 5 BƯỚC ĐỂ SĂN THƯỞNG ➔
               </button>
           </div>

           {/* THE NEW AI MEME STATION */}
           <div className="purple-container" id="ai-meme-station">
               <h3 style={{ fontSize: '1.25rem' }}><Sparkles size={18} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 5 }}/> TRẠM CHẾ MEME TROLL</h3>
               <div style={{ textAlign: 'center', fontSize: '0.85rem', opacity: 0.8, marginBottom: '1.5rem' }}>
                  AI tự động bắt lỗi trận đấu và gán caption siêu mặn
               </div>

               <div className="meme-options-grid">
                 {memeStyles.map(style => (
                    <div 
                      key={style.id} 
                      className={`meme-option-btn ${selectedStyle === style.id ? 'active' : ''}`}
                      onClick={() => setSelectedStyle(style.id)}
                    >
                      {style.icon}
                      <div style={{ marginTop: '0.5rem', fontSize: '0.8rem' }}>{style.label}</div>
                    </div>
                  ))}
               </div>

               <button className="generate-meme-action" onClick={handleGenerateMeme} disabled={isGenerating}>
                  {isGenerating ? <><Sparkles className="animate-spin" size={20} /> AI Đang Nấu...</> : 'TẠO ẢNH TROLL NGAY'}
               </button>

               {/* Result Canvas */}
               <div className="meme-result-canvas" style={{ minHeight: memeResult || isGenerating ? '300px' : '0' }}>
                  {isGenerating && (
                    <div style={{ textAlign: 'center', color: '#94a3b8' }}>
                       <div style={{ width: 48, height: 48, background: '#1e293b', borderRadius: '50%', margin: '0 auto 1rem auto', display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'pulse 1.5s infinite'}}>
                          <Sparkles color="#00e28a" />
                       </div>
                       <p className="animate-pulse">Đang phân tích highlight trận đấu...</p>
                    </div>
                  )}

                  {!isGenerating && memeResult && (
                    <>
                      <img src={memeResult} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6 }} alt="meme" />
                      <div className="meme-caption-overlay" style={{ top: '15%' }}>KHI BẠN TOP 1 BXH</div>
                      <div className="meme-caption-overlay" style={{ bottom: '25%' }}>NHƯNG VẪN BỊ TRÁ HÀNH TẠI STAMFORD BRIDGE</div>
                      <div style={{ position: 'absolute', bottom: '1rem', right: '1rem', display: 'flex', gap: '0.5rem' }}>
                         <button style={{ background: 'white', color: '#1e0636', border: 'none', padding: '0.5rem 1rem', borderRadius: '99px', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}><Share2 size={16}/> Share FaceBook</button>
                      </div>
                    </>
                  )}
               </div>
           </div>

        </div>

      </div>
    </div>
  );
}
