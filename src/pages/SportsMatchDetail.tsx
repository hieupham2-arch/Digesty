import { useState } from 'react';
import { ArrowLeft, Clock, Info } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './SportsMatchDetail.css';

export default function SportsMatchDetail() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  
  // Prediction Wizard States
  const [step, setStep] = useState(1);
  const [winner, setWinner] = useState<string | null>(null);
  const [scoreHome, setScoreHome] = useState(0);
  const [scoreAway, setScoreAway] = useState(0);
  const [mvp, setMvp] = useState<string>("");
  const [formationHome, setFormationHome] = useState<string>("");
  const [formationAway, setFormationAway] = useState<string>("");

  const handleAiAutoFill = () => {
    setWinner('home');
    setScoreHome(2);
    setScoreAway(1);
    setMvp('Cole Palmer');
    setFormationHome('4-2-3-1');
    setFormationAway('3-2-4-1');
    setStep(4); // Skip to end
  };

  // Mock data for the 5-layer prediction
  const formations = ["4-3-3", "4-2-3-1", "3-4-3", "4-4-2", "3-5-2"];
  const chelseaPlayers = ["Cole Palmer", "Enzo Fernandez", "Nicolas Jackson", "Raheem Sterling"];
  const cityPlayers = ["Erling Haaland", "Kevin De Bruyne", "Phil Foden", "Rodri"];

  return (
    <div className="sports-match-detail-wrapper">
      <header className="sports-header">
         <button onClick={() => navigate('/football')} style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ArrowLeft size={20} /> Quay lại
         </button>
         <div className="header-brand-logo" onClick={() => navigate('/football')}>
            DIGESTY
         </div>
         <button style={{ background: '#00e28a', color: '#1e0636', border: 'none', padding: '0.5rem 1rem', borderRadius: '99px', fontWeight: 700, cursor: 'pointer', fontSize: '0.8rem' }} onClick={() => navigate('/football/activities')}>
            Ví Credit
         </button>
      </header>

      <div className="sports-match-container">
         <button style={{ background: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '99px', fontSize: '0.8rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', margin: '0 auto', cursor: 'pointer' }}>
            Vòng 32
         </button>

         <div className="match-header-scores">
            <div className="team-block">
               <div className="team-logo-circle" style={{ background: '#0e113a' }}></div>
               <span className="team-name-lg">Chelsea</span>
            </div>
            
            <div className="match-info-center">
               <span style={{ fontWeight: 800, fontSize: '1.2rem', background: 'rgba(255,255,255,0.5)', padding: '0.25rem 1rem', borderRadius: '99px' }}>VS</span>
               <div className="time-badge"><Clock size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }}/> 22:30</div>
               <span className="match-meta-text">Còn 19 ngày</span>
            </div>

            <div className="team-block">
               <div className="team-logo-circle" style={{ background: '#6cabdd' }}></div>
               <span className="team-name-lg">Manchester City</span>
            </div>
         </div>
         <div className="match-meta-text" style={{ marginBottom: '2rem', color: '#1e0636' }}>
            Premier League • Stamford Bridge • 12/04/2026
         </div>

         <div className="detail-white-card">
            <div className="nav-tabs">
               <button className={`nav-tab-btn ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>TỔNG QUAN</button>
               <button className={`nav-tab-btn ${activeTab === 'ai' ? 'active' : ''}`} onClick={() => setActiveTab('ai')}>DỰ ĐOÁN AI</button>
               <button className={`nav-tab-btn ${activeTab === 'lineup' ? 'active' : ''}`} onClick={() => setActiveTab('lineup')}>ĐỘI HÌNH</button>
            </div>

            {activeTab === 'overview' && (
               <>
                  <div className="purple-container">
                     <h3>DỰ ĐOÁN CỦA BẠN</h3>
                     <p style={{ textAlign: 'center', fontSize: '0.85rem', opacity: 0.8, marginBottom: '1.5rem' }}>
                        {step < 4 ? `Bước ${step}/3: Hoàn thành ma trận để nhận tối đa điểm thưởng` : 'Hoàn tất chiến thuật! Bạn đã sẵn sàng ôm giải chưa?'}
                     </p>

                     {step < 4 && (
                        <button 
                           onClick={handleAiAutoFill}
                           style={{ width: '100%', background: 'linear-gradient(90deg, #8b5cf6, #d946ef)', color: 'white', border: 'none', padding: '0.75rem', borderRadius: '99px', fontWeight: 800, marginBottom: '1.5rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', boxShadow: '0 4px 15px rgba(139, 92, 246, 0.3)' }}
                        >
                           <Info size={16} /> TRỢ LÝ AI ĐIỀN HỘ NHANH
                        </button>
                     )}

                     <div className="prediction-form-grid" style={{ minHeight: '200px' }}>
                        {step === 1 && (
                           <div className="form-group animate-slide-in">
                              <label className="form-label" style={{ textAlign: 'center', fontSize: '1rem', color: '#00e28a' }}>1. BẠN CHỌN ĐỘI NÀO THẮNG?</label>
                              <div style={{ display: 'grid', gridTemplateColumns: '1fr 0.5fr 1fr', gap: '0.5rem', marginTop: '1rem' }}>
                                 <button onClick={() => { setWinner('home'); setTimeout(() => setStep(2), 300); }} style={{ background: winner === 'home' ? '#00e28a' : '#1e0636', color: winner === 'home' ? '#1e0636' : 'white', border: winner === 'home' ? 'none' : '1px solid rgba(255,255,255,0.2)', padding: '1.5rem 1rem', borderRadius: '0.5rem', fontWeight: 800, transition: '0.2s', fontSize: '1.1rem' }}>Chelsea</button>
                                 <button onClick={() => { setWinner('draw'); setTimeout(() => setStep(2), 300); }} style={{ background: winner === 'draw' ? '#00e28a' : '#1e0636', color: winner === 'draw' ? '#1e0636' : 'white', border: winner === 'draw' ? 'none' : '1px solid rgba(255,255,255,0.2)', padding: '1.5rem 1rem', borderRadius: '0.5rem', fontWeight: 800, transition: '0.2s', fontSize: '1.1rem' }}>Hòa</button>
                                 <button onClick={() => { setWinner('away'); setTimeout(() => setStep(2), 300); }} style={{ background: winner === 'away' ? '#00e28a' : '#1e0636', color: winner === 'away' ? '#1e0636' : 'white', border: winner === 'away' ? 'none' : '1px solid rgba(255,255,255,0.2)', padding: '1.5rem 1rem', borderRadius: '0.5rem', fontWeight: 800, transition: '0.2s', fontSize: '1.1rem' }}>Man City</button>
                              </div>
                           </div>
                        )}

                        {step === 2 && (
                           <div className="form-group animate-slide-in">
                              <label className="form-label" style={{ textAlign: 'center', fontSize: '1rem', color: '#00e28a' }}>2. DỰ ĐOÁN TỈ SỐ CHÍNH XÁC</label>
                              <div className="score-inputs" style={{ marginTop: '1rem' }}>
                                 <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                                    <span style={{ fontSize: '0.75rem', fontWeight: 700 }}>Chelsea</span>
                                    <input type="number" min="0" value={scoreHome} onChange={e => setScoreHome(Number(e.target.value))} className="score-input" style={{ fontSize: '2rem', height: '80px', width: '80px' }} />
                                 </div>
                                 <span style={{ fontWeight: 800, color: 'rgba(255,255,255,0.3)', fontSize: '2rem' }}>-</span>
                                 <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                                    <span style={{ fontSize: '0.75rem', fontWeight: 700 }}>Man City</span>
                                    <input type="number" min="0" value={scoreAway} onChange={e => setScoreAway(Number(e.target.value))} className="score-input" style={{ fontSize: '2rem', height: '80px', width: '80px' }} />
                                 </div>
                              </div>
                              <button onClick={() => setStep(3)} style={{ background: '#0e113a', color: 'white', border: '1px solid #00e28a', padding: '0.75rem', width: '100%', borderRadius: '99px', fontWeight: 800, marginTop: '2rem', cursor: 'pointer' }}>
                                 TIẾN TRÌNH 2/3: TIẾP TỤC ➔
                              </button>
                           </div>
                        )}

                        {step === 3 && (
                           <div className="form-group animate-slide-in" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                              <div>
                                 <label className="form-label" style={{ color: '#00e28a', marginBottom: '0.5rem', display: 'block' }}>3. CHỌN CẦU THỦ XUẤT SẮC (MVP)</label>
                                 <select className="form-select" value={mvp} onChange={e => setMvp(e.target.value)}>
                                    <option value="">-- Chọn MVP --</option>
                                    <optgroup label="Chelsea">
                                       {chelseaPlayers.map(p => <option key={p} value={p}>{p}</option>)}
                                    </optgroup>
                                    <optgroup label="Man City">
                                       {cityPlayers.map(p => <option key={p} value={p}>{p}</option>)}
                                    </optgroup>
                                 </select>
                              </div>
                              <div>
                                 <label className="form-label" style={{ color: '#00e28a', marginBottom: '0.5rem', display: 'block' }}>4. SƠ ĐỒ CHIẾN THUẬT (FORMATION)</label>
                                 <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    <select className="form-select" value={formationHome} onChange={e => setFormationHome(e.target.value)}>
                                       <option value="">Formation Chelsea</option>
                                       {formations.map(f => <option key={f} value={f}>{f}</option>)}
                                    </select>
                                    <select className="form-select" value={formationAway} onChange={e => setFormationAway(e.target.value)}>
                                       <option value="">Formation Man City</option>
                                       {formations.map(f => <option key={f} value={f}>{f}</option>)}
                                    </select>
                                 </div>
                              </div>
                              <button onClick={() => setStep(4)} style={{ background: '#00e28a', color: '#1e0636', border: 'none', padding: '1rem', width: '100%', borderRadius: '99px', fontWeight: 800, marginTop: '1rem', cursor: 'pointer', fontSize: '1rem' }}>
                                 XÁC NHẬN CHỐT KÈO ➔
                              </button>
                           </div>
                        )}

                        {step === 4 && (
                           <div className="form-group animate-slide-in" style={{ textAlign: 'center', background: 'rgba(0, 226, 138, 0.1)', padding: '2rem', borderRadius: '1rem', border: '1px solid rgba(0, 226, 138, 0.3)' }}>
                              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎯</div>
                              <h4 style={{ color: '#00e28a', fontSize: '1.2rem', fontWeight: 800, marginBottom: '1rem' }}>KÈO TÀI NĂNG ĐÃ CHỐT!</h4>
                              <p style={{ fontSize: '0.85rem', color: '#cbd5e1', marginBottom: '0.5rem' }}>Đội thắng: <strong>{winner === 'home' ? 'Chelsea' : winner === 'away' ? 'Man City' : 'Hòa'}</strong></p>
                              <p style={{ fontSize: '0.85rem', color: '#cbd5e1', marginBottom: '0.5rem' }}>Tỉ số: <strong>{scoreHome} - {scoreAway}</strong></p>
                              <p style={{ fontSize: '0.85rem', color: '#cbd5e1', marginBottom: '0.5rem' }}>MVP: <strong>{mvp || 'Chưa chọn'}</strong></p>
                              
                              <button onClick={() => navigate('/football/activities')} style={{ background: '#1e0636', border: '1px solid #00e28a', color: '#00e28a', padding: '0.75rem 1.5rem', borderRadius: '99px', fontWeight: 700, marginTop: '1.5rem', cursor: 'pointer' }}>
                                 Đến Ví Credit 
                              </button>
                              <button onClick={() => setStep(1)} style={{ background: 'transparent', border: 'none', color: '#94a3b8', padding: '0.75rem 1.5rem', fontWeight: 600, marginTop: '0.5rem', cursor: 'pointer', display: 'block', width: '100%' }}>
                                 Chỉnh sửa lại dự đoán
                              </button>
                           </div>
                        )}
                     </div>
                  </div>

                  <div className="quick-stats-section">
                     <div className="quick-stats-title">THỐNG KÊ NHANH</div>
                     <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#64748b', textAlign: 'center', marginBottom: '1rem' }}>PHONG ĐỘ 5 TRẬN GẦN NHẤT</div>
                     
                     <div className="stat-row">
                        <span style={{ fontWeight: 700 }}>Chelsea</span>
                        <div className="stat-bubbles">
                           <span className="bubble bg-l">B</span>
                           <span className="bubble bg-l">B</span>
                           <span className="bubble bg-w">T</span>
                           <span className="bubble bg-l">B</span>
                           <span className="bubble bg-d">H</span>
                        </div>
                        <span style={{ fontWeight: 700 }}>Manchester City</span>
                        <div className="stat-bubbles">
                           <span className="bubble bg-d">H</span>
                           <span className="bubble bg-d">H</span>
                           <span className="bubble bg-d">H</span>
                           <span className="bubble bg-w">T</span>
                           <span className="bubble bg-w">T</span>
                        </div>
                     </div>

                     <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#64748b', textAlign: 'center', margin: '2rem 0 1rem 0' }}>ĐỐI ĐẦU (theo Chelsea)</div>
                     <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><span style={{ fontSize: '1.5rem', fontWeight: 800 }}>12</span> <div className="h2h-circle bg-w">T</div></div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><span style={{ fontSize: '1.5rem', fontWeight: 800 }}>7</span> <div className="h2h-circle bg-d">H</div></div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><span style={{ fontSize: '1.5rem', fontWeight: 800 }}>26</span> <div className="h2h-circle bg-l">B</div></div>
                     </div>
                     <div style={{ textAlign: 'center', fontSize: '0.75rem', color: '#94a3b8', marginTop: '0.5rem', fontStyle: 'italic' }}>15 lần gặp gần nhất</div>
                  </div>
               </>
            )}

            {activeTab !== 'overview' && (
               <div style={{ padding: '3rem', textAlign: 'center', color: '#94a3b8' }}>
                  <img src="https://images.unsplash.com/photo-1508344928928-7165b67de128?auto=format&fit=crop&w=800&q=80" alt="field" style={{ width: '100%', height: 200, objectFit: 'cover', borderRadius: '0.5rem', marginBottom: '1rem', opacity: 0.5 }} />
                  Khu vực sa bàn {activeTab === 'ai' ? 'Trí tuệ Nhân tạo' : 'Xếp Đội hình'} sẽ được cập nhật...
               </div>
            )}
         </div>
      </div>
    </div>
  );
}
