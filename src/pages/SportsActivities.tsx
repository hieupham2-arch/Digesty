import { useState } from 'react';
import {ArrowLeft, Star, XCircle, CheckCircle2, Copy, Share2, Target, Gift } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './SportsActivities.css';

export default function SportsActivities() {
  const navigate = useNavigate();
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [isUnboxing, setIsUnboxing] = useState(false);
  const [showLootboxModal, setShowLootboxModal] = useState(false);
  const [showShareBanner, setShowShareBanner] = useState(false);

  // Gamification handler
  const handleOpenLootbox = () => {
     setShowLootboxModal(true);
     setIsUnboxing(true);
     setTimeout(() => setIsUnboxing(false), 2000); // simulate anticipation
  };

  return (
    <div className="sports-activities-wrapper">
      <header className="sports-header">
         <button onClick={() => navigate(-1)} style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ArrowLeft size={20} /> Quay lại
         </button>
         <div className="header-brand-logo" onClick={() => navigate('/football')}>
            DIGESTY
         </div>
         <div style={{ padding: '0.5rem 1rem' }}></div>
      </header>

      <div className="activities-container">
         <div className="activities-header-text">
            <h1>Hoạt động của bạn</h1>
            <p>Theo dõi dự đoán & phần thưởng</p>
         </div>

         {/* WALLET WIDGET */}
         <div className="wallet-widget">
            <div className="wallet-stats-grid">
               <div className="wallet-stat-block">
                  <div className="wallet-stat-label">Credit hiện tại</div>
                  <div className="wallet-stat-value">2883 <Star size={20} fill="currentColor" color="#00e28a"/></div>
               </div>
               <div className="wallet-stat-block">
                  <div className="wallet-stat-label">Credit từ dự đoán</div>
                  <div className="wallet-stat-value">103 <Star size={20} fill="currentColor" color="#00e28a"/></div>
               </div>
               <div className="wallet-stat-block">
                  <div className="wallet-stat-label">Dự đoán đúng</div>
                  <div className="wallet-stat-value" style={{ color: '#00e28a' }}>20%</div>
                  <div className="wallet-stat-sub">(1/5 trận)</div>
               </div>
            </div>

            <div className="wallet-substats-grid">
               <div>
                  <div className="wallet-substat-number" style={{ color: '#8b5cf6' }}>5</div>
                  <div className="wallet-substat-label">Tổng dự đoán</div>
               </div>
               <div>
                  <div className="wallet-substat-number" style={{ color: '#10b981' }}>1</div>
                  <div className="wallet-substat-label">Đúng tỉ số</div>
               </div>
               <div>
                  <div className="wallet-substat-number" style={{ color: '#f59e0b' }}>0</div>
                  <div className="wallet-substat-label">Đúng MVP</div>
               </div>
               <div>
                  <div className="wallet-substat-number" style={{ color: '#10b981' }}>2</div>
                  <div className="wallet-substat-label">Đúng đội hình</div>
               </div>
               <div>
                  <div className="wallet-substat-number" style={{ color: '#94a3b8' }}>0</div>
                  <div className="wallet-substat-label">Đang chờ</div>
               </div>
            </div>
         </div>

         {/* FILTER */}
         <div className="history-filters">
            <select className="history-filter-select">
               <option>Premier League</option>
            </select>
            <select className="history-filter-select">
               <option>Tất cả vòng</option>
            </select>
         </div>

         {/* PREDICTION HISTORY CARDS */}
         <div className="history-card">
            <div className="history-match-header">
               <strong style={{ color: '#1e0636' }}>Everton vs AFC Bournemouth</strong>
               <br/> Round 26 • 11 thg 2, 2026
            </div>

            <div className="history-score-display">
               <div className="history-score-team">
                  <div className="history-score-logo" style={{ background: '#0e113a' }}></div>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#64748b' }}>EVE</span>
               </div>
               
               <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                  <div className="history-score-text">1-2</div>
                  <div className="history-status-badge">Kết thúc</div>
               </div>

               <div className="history-score-team">
                  <div className="history-score-logo" style={{ background: '#ef4444' }}></div>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#64748b' }}>AFC</span>
               </div>
            </div>

            <div className="prediction-results-box">
               <div className="prediction-results-header">
                  <span>Bạn dự đoán: 0/5 mục đúng</span>
                  <Copy size={16} />
               </div>

               <div className="prediction-item">
                  <XCircle size={16} className="icon-cross" /> Đội thắng: <strong>Everton</strong>
               </div>
               <div className="prediction-item">
                  <XCircle size={16} className="icon-cross" /> Tỉ số: <strong>2 - 1</strong>
               </div>
               <div className="prediction-item">
                  <XCircle size={16} className="icon-cross" /> Cầu thủ xuất sắc:
               </div>
               <div className="prediction-item">
                  <XCircle size={16} className="icon-cross" /> Đúng Formation:
               </div>
               <div className="prediction-item">
                  <XCircle size={16} className="icon-cross" /> Đúng vị trí cầu thủ: <strong>0/0 vị trí</strong>
               </div>

               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  {/* Thay thế nút Detail = Nút Mở Rương Lootbox Gamification */}
                  <button onClick={handleOpenLootbox} style={{ background: 'linear-gradient(45deg, #f59e0b, #fbbf24)', color: '#1e0636', border: 'none', padding: '0.75rem 1.5rem', borderRadius: '99px', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', boxShadow: '0 4px 15px rgba(245, 158, 11, 0.4)', marginTop: '1rem', transition: '0.2s' }}>
                     <Gift size={18} /> MỞ RƯƠNG NHẬN THƯỞNG
                  </button>
                  <a href="#" style={{ color: '#64748b', fontSize: '0.75rem', fontWeight: 600, textDecoration: 'underline' }}>Xem chi tiết trận đấu</a>
               </div>
            </div>
         </div>

      </div>

      {/* LOOTBOX MODAL (GACHA) */}
      {showLootboxModal && (
         <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 110 }}>
            <div style={{ textAlign: 'center', color: 'white', padding: '2rem', animation: 'scaleIn 0.3s' }}>
               {isUnboxing ? (
                  <>
                     <div style={{ fontSize: '5rem', marginBottom: '1rem', animation: 'shake 0.5s infinite' }}>🎁</div>
                     <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.5rem', color: '#fbbf24' }}>ĐANG TRÍCH XUẤT RƯƠNG...</h2>
                     <p style={{ color: '#94a3b8' }}>Hồi hộp quá! Hãy xem vũ trụ gọi tên bạn không...</p>
                  </>
               ) : (
                  <>
                     <div style={{ fontSize: '6rem', marginBottom: '1rem', textShadow: '0 0 40px rgba(16, 185, 129, 0.8)' }}>💎</div>
                     <h2 style={{ fontSize: '2rem', fontWeight: 900, marginBottom: '0.5rem', color: '#10b981', textTransform: 'uppercase' }}>TRÚNG ĐẬM RỒI!</h2>
                     <div style={{ fontSize: '3rem', fontWeight: 900, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                        +500 <Star fill="#00e28a" color="#00e28a" size={40} />
                     </div>
                     <p style={{ background: 'rgba(255,255,255,0.1)', padding: '0.5rem 1rem', borderRadius: '99px', display: 'inline-block', marginBottom: '2rem' }}>Bạn nhận được cực nhiều Credit từ tỉ số chính xác!</p>
                     
                     <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                        <button onClick={() => { setShowLootboxModal(false); setShowDetailModal(true); }} style={{ background: 'white', color: '#10b981', border: 'none', padding: '1rem 2rem', borderRadius: '99px', fontWeight: 800, cursor: 'pointer' }}>XEM CHI TIẾT ĐIỂM</button>
                     </div>
                  </>
               )}
            </div>
         </div>
      )}

      {/* DETAIL MODAL (Overlay) */}
      {showDetailModal && (
         <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
            <div style={{ background: showShareBanner ? '#1e0636' : 'white', width: '90%', maxWidth: 500, borderRadius: '1rem', padding: '2rem', maxHeight: '90vh', overflowY: 'auto', transition: '0.3s all' }}>
               
               {showShareBanner ? (
                  /* SHAREABLE STORY BANNER HTML */
                  <div style={{ background: 'linear-gradient(180deg, #1e0636 0%, #2a044a 100%)', color: 'white', borderRadius: '1rem', overflow: 'hidden', border: '1px solid rgba(0, 226, 138, 0.3)' }}>
                     <div style={{ padding: '2rem', textAlign: 'center' }}>
                        <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: '1.5rem', fontWeight: 900, color: '#00e28a', letterSpacing: '-1px', marginBottom: '2rem' }}>DIGESTY SPORTS</div>
                        
                        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>👑</div>
                        <h2 style={{ fontSize: '1.2rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: '0.5rem' }}>THÁNH DỰ ĐOÁN VÒNG 26</h2>
                        <p style={{ color: '#cbd5e1', fontSize: '0.85rem', marginBottom: '2rem' }}>Phá đảo cờ bạc không phụ thuộc vào may rủi, mà phụ thuộc vào trình độ.</p>
                        
                        <div style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '1rem', padding: '1.5rem', marginBottom: '2rem' }}>
                           <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '1rem' }}>
                              <div style={{ textAlign: 'center' }}>
                                 <div style={{ width: 50, height: 50, borderRadius: '50%', background: '#0e113a', margin: '0 auto 0.5rem auto' }}></div>
                                 <div style={{ fontWeight: 700, fontSize: '0.8rem' }}>EVE</div>
                              </div>
                              <div style={{ fontSize: '2rem', fontWeight: 900, color: '#00e28a' }}>1 - 2</div>
                              <div style={{ textAlign: 'center' }}>
                                 <div style={{ width: 50, height: 50, borderRadius: '50%', background: '#ef4444', margin: '0 auto 0.5rem auto' }}></div>
                                 <div style={{ fontWeight: 700, fontSize: '0.8rem' }}>AFC</div>
                              </div>
                           </div>
                           <div style={{ background: '#00e28a', color: '#1e0636', padding: '0.5rem', borderRadius: '99px', fontWeight: 800, fontSize: '0.8rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}>
                              <Target size={14}/> +500 CREDIT TÍCH LŨY
                           </div>
                        </div>

                        <img src="https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=https://digesty.vn" alt="QR" style={{ width: 80, height: 80, background: 'white', padding: '0.5rem', borderRadius: '0.5rem', margin: '0 auto' }} />
                        <div style={{ fontSize: '0.7rem', color: '#64748b', marginTop: '1rem' }}>Quét để mổ xẻ trận đấu bằng AI tại Digesty</div>
                     </div>
                     <div style={{ display: 'flex', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                        <button onClick={() => setShowShareBanner(false)} style={{ flex: 1, background: 'transparent', color: 'white', border: 'none', padding: '1rem', fontWeight: 700, cursor: 'pointer', borderRight: '1px solid rgba(255,255,255,0.1)' }}>Quay lại</button>
                        <button style={{ flex: 1, background: '#00e28a', color: '#1e0636', border: 'none', padding: '1rem', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}><Share2 size={16}/> TẢI XUỐNG BÁO CÁO</button>
                     </div>
                  </div>
               ) : (
                  <>
                     <h2 style={{ textAlign: 'center', color: '#1e0636', fontSize: '1.2rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: '0.5rem' }}>Chi tiết điểm thưởng</h2>
                     <p style={{ textAlign: 'center', fontSize: '0.85rem', color: '#64748b', marginBottom: '1.5rem', fontWeight: 600 }}>Everton vs AFC Bournemouth<br/>Round 26 • 11 thg 2, 2026</p>

                     <div style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.2)', borderRadius: '0.5rem', padding: '1.5rem', textAlign: 'center', marginBottom: '2rem' }}>
                        <div style={{ fontSize: '2rem', fontWeight: 800, color: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>+500 <Star fill="currentColor" size={24}/></div>
                        <div style={{ fontSize: '0.85rem', color: '#10b981', fontWeight: 600 }}>Tuyệt vời! Bạn là số lẻ ít ỏi dự đoán siêu chuẩn.</div>
                     </div>

                     <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#1e0636', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.5rem', marginBottom: '1rem', textTransform: 'uppercase', textAlign: 'center' }}>Chi tiết tính điểm</h3>

                     <div style={{ marginBottom: '1.5rem' }}>
                        <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Kết quả trận đấu</div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.85rem', fontWeight: 600, color: '#10b981' }}>
                           <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><CheckCircle2 size={16} /> Đoán đúng đội thắng</span>
                           <span>+100</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.85rem', fontWeight: 600, color: '#10b981' }}>
                           <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><CheckCircle2 size={16} /> Đoán đúng tỉ số (Bonus)</span>
                           <span>+400</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.85rem', fontWeight: 600, color: '#334155' }}>
                           <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><XCircle size={16} className="icon-cross" /> Đoán đúng MVP</span>
                           <span>0</span>
                        </div>
                     </div>

                     <div style={{ marginBottom: '2rem' }}>
                        <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Đội hình ra sân</div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.85rem', fontWeight: 600, color: '#334155' }}>
                           <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><XCircle size={16} className="icon-cross" /> Đúng Formation <span style={{ color: '#94a3b8', fontSize: '0.75rem' }}>0/2 đội (+20⭐ / đội)</span></span>
                           <span>0</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.85rem', fontWeight: 600, color: '#334155' }}>
                           <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><XCircle size={16} className="icon-cross" /> Đúng vị trí cầu thủ <span style={{ color: '#94a3b8', fontSize: '0.75rem' }}>0/22 (+5⭐ / cầu thủ)</span></span>
                           <span>0</span>
                        </div>
                     </div>

                     <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button style={{ flex: 1, background: '#f1f5f9', border: 'none', padding: '1rem', borderRadius: '0.5rem', fontWeight: 700, color: '#64748b', cursor: 'pointer' }} onClick={() => setShowDetailModal(false)}>
                           ĐÓNG
                        </button>
                        <button style={{ flex: 1, background: '#1e0636', border: 'none', padding: '1rem', borderRadius: '0.5rem', fontWeight: 700, color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }} onClick={() => setShowShareBanner(true)}>
                           <Share2 size={16}/> XUẤT BÁO CÁO
                        </button>
                     </div>
                  </>
               )}
            </div>
         </div>
      )}

    </div>
  );
}
