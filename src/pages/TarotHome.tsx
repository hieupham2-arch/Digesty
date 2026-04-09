import { useState, useEffect } from 'react';
import { Star, ChevronLeft, Hexagon, Triangle, Share2, Compass, ArrowRight, Eye, MoreVertical, Lock, Cpu, X, User } from 'lucide-react';
import { MOCK_TAROT_CARDS } from '../data/mockData';
import './TarotHome.css';

// Core State Machines
type UXFlow = 'home' | 'daily_reveal' | 'core_spread' | 'ai_deep_insight';
type QuizState = 'hidden' | 'q1' | 'q2' | 'q3' | 'loading' | 'blurred' | 'unlocked';

export default function TarotHome() {
  // Daily Draw Data State
  const [dailyCard, setDailyCard] = useState(MOCK_TAROT_CARDS[0]);
  const [spreadCardsData, setSpreadCardsData] = useState([MOCK_TAROT_CARDS[1], MOCK_TAROT_CARDS[2], MOCK_TAROT_CARDS[3]]);

  // Mock Authentication State
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);

  // Navigation State
  const [currentFlow, setCurrentFlow] = useState<UXFlow>('home');
  const [cameFromQuiz, setCameFromQuiz] = useState(false);
  
  // Gamified Engine States
  const [quizState, setQuizState] = useState<QuizState>('hidden');
  const [quizProgress, setQuizProgress] = useState(0);
  const [quizDismissed, setQuizDismissed] = useState(false);
  const [guestDrawState, setGuestDrawState] = useState<'idle' | 'drawn'>('idle'); // guest two-step draw
  
  // Core Spread Reading States
  const [revealedCards, setRevealedCards] = useState<boolean[]>([false, false, false]);
  const [spreadState, setSpreadState] = useState<'idle' | 'shuffling' | 'revealing' | 'done'>('idle');
  const [showDeepInsight, setShowDeepInsight] = useState(false);

  // Scroll listener to trigger Quiz (Secondary Hook) when viewing the Daily Reveal
  useEffect(() => {
    const handleScroll = () => {
      const shouldTrigger =
        (currentFlow === 'home' && window.scrollY > 300) ||
        (currentFlow === 'daily_reveal' && window.scrollY > 150);
      // Only trigger if NOT already shown/dismissed this session
      if (shouldTrigger && quizState === 'hidden' && !quizDismissed) {
        setQuizState('q1');
        setQuizProgress(33);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentFlow, quizState, quizDismissed]);

  const handleQuizAnswer = (nextState: QuizState, progress: number) => {
    if (nextState === 'loading') {
      setQuizState('loading');
      setQuizProgress(100);
      setTimeout(() => setQuizState(isLoggedIn ? 'unlocked' : 'blurred'), 2000);
    } else {
      setQuizState(nextState);
      setQuizProgress(progress);
    }
  };

  const handleMockLogin = () => {
    setIsLoggedIn(true);
    setShowLoginModal(false);
    if (quizState === 'blurred') {
       // Per Epic 2 PRD: Auto redirect to 3-card spread after login
       setQuizState('hidden');
       setCameFromQuiz(true);
       const shuffled = [...MOCK_TAROT_CARDS].sort(() => 0.5 - Math.random());
       setSpreadCardsData(shuffled.slice(0, 3));
       startCoreSpread();
    }
  };

  const startCoreSpread = () => {
    setCurrentFlow('core_spread');
    window.scrollTo(0,0);
  };

  return (
    <div className="tarot-wrapper">
      
      {/* GLOBAL HEADER */}
      <div className="tarot-top-bar">
         {currentFlow === 'home' ? (
            <div className="tarot-brand">
              <Star size={18} fill="#d4af37" /> Digesty
            </div>
         ) : (
            <div className="tarot-brand" style={{ fontSize: '1.1rem', cursor: 'pointer' }} onClick={() => setCurrentFlow('home')}>
              <ChevronLeft size={24} /> Digesty Tarot
            </div>
         )}
         <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
           {isLoggedIn ? (
              <div className="user-balance" style={{ cursor: 'pointer' }} onClick={() => setIsLoggedIn(false)} title="Click để Logout (Test)">
                <Star size={14} fill="#d4af37" /> 1080
              </div>
           ) : (
              <button 
                className="emerald-btn" 
                style={{ padding: '0.3rem 0.8rem', fontSize: '0.85rem' }}
                onClick={() => setShowLoginModal(true)}
              >
                Đăng nhập
              </button>
           )}
           <MoreVertical color="#d4af37" size={24} style={{ cursor: 'pointer' }} />
         </div>
      </div>

      <div className="tarot-container">
        
        {/* ========================================================
            VIEW: 1. HOME (Emerald Structural Rearrangement)
        ======================================================== */}
        {currentFlow === 'home' && (
          <div style={{ animation: 'fadeIn 0.5s ease-out' }}>
            
            {/* HERO: Thông điệp hôm nay (Swapped to top as requested by BA) */}
            <div className="hero-daily-message">
               <h1 className="serif-heading">Thông điệp hôm nay</h1>
               <p className="hero-subtext">Một lá bài đang chờ bạn hôm nay...</p>
               
               <div className="hero-icon-container">
                  <div className="starfield-bg"></div>
                  <Triangle className="mystical-triangle-icon" size={80} strokeWidth={1} />
               </div>
               
               {/* PRIMARY CTA (Glowing Pill) */}
                <button 
                  className="emerald-pill-btn" 
                  onClick={() => {
                    const randomCard = MOCK_TAROT_CARDS[Math.floor(Math.random() * MOCK_TAROT_CARDS.length)];
                    setDailyCard(randomCard);
                    if (!isLoggedIn) {
                      setGuestDrawState('idle');
                    }
                    setCurrentFlow('daily_reveal');
                  }}
                >
                  Rút bài ngay &middot; <Star size={14} fill="#00e28a" style={{ marginLeft: 4 }}/> 10
                </button>
            </div>

            <div className="section-divider">✦ ✦ ✦ ✦</div>

            {/* SECONDARY: Bạn là ai trong vũ trụ Tarot? (Destiny Card) */}
            <div className="destiny-card-section">
               <h2 className="serif-heading" style={{ fontSize: '1.6rem', textAlign: 'left', marginBottom: '0.5rem' }}>
                  Bạn là ai trong vũ trụ Tarot?
               </h2>
               <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.5 }}>
                  Mỗi ngày sinh đều mang một lá bài đại diện cho số mệnh của bạn.
               </p>
               
               <div className="destiny-layout">
                  <div className="destiny-glowing-card">?</div>
                  <div>
                     <div className="destiny-info-item">
                        <h4>ĐƯỜNG ĐỜI</h4>
                        <p>Con số dẫn lối từ ngày sinh của bạn</p>
                     </div>
                     <div className="destiny-info-item">
                        <h4>LINH HỒN</h4>
                        <p>Lá bài phản chiếu bản thể sâu nhất</p>
                     </div>
                  </div>
               </div>
               
               <div style={{ padding: '0 1.5rem', marginTop: '1.5rem' }}>
                  <button className="gold-btn">
                     <Star size={16} fill="currentColor"/> 20 Mở lá bài định mệnh
                  </button>
               </div>
               
               <div className="destiny-footer-stats">
                  <span><Hexagon size={12} style={{ display: 'inline' }}/> Điểm mạnh</span>
                  <span><Hexagon size={12} style={{ display: 'inline' }}/> Thách thức</span>
                  <span><Hexagon size={12} style={{ display: 'inline' }}/> Đời sống</span>
               </div>
            </div>

            <div className="section-divider">✦ ✦ ✦ ✦</div>

            {/* TRẢI BÀI NHANH (3-Column Sync) */}
            <div className="quick-spread-section">
               <h2 className="serif-heading" style={{ fontSize: '1.5rem', marginBottom: '0.2rem' }}>Trải bài nhanh</h2>
               <p style={{ color: '#94a3b8', fontSize: '0.85rem', textAlign: 'center' }}>Nhận câu trả lời mà không cần nhập câu hỏi.</p>
               
               <div className="quick-spread-grid">
                  <div className="quick-spread-card">
                     <div style={{ color: '#01261d', marginBottom: '0.5rem' }}><Eye size={28}/></div>
                     <h4>Tổng quan</h4>
                     <button className="quick-btn"><Star fill="currentColor" size={14}/> 20</button>
                  </div>
                  <div className="quick-spread-card">
                     <div style={{ color: '#01261d', marginBottom: '0.5rem' }}><Star size={28}/></div>
                     <h4>Tình cảm</h4>
                     <button className="quick-btn" onClick={startCoreSpread}><Star fill="currentColor" size={14}/> 20</button>
                  </div>
                  <div className="quick-spread-card">
                     <div style={{ color: '#01261d', marginBottom: '0.5rem' }}><Compass size={28}/></div>
                     <h4>Công việc</h4>
                     <button className="quick-btn"><Star fill="currentColor" size={14}/> 30</button>
                  </div>
               </div>
            </div>

            <div className="section-divider">✦ ✦ ✦ ✦</div>

            {/* TƯ VẤN THEO YÊU CẦU */}
            <h2 className="serif-heading" style={{ fontSize: '1.5rem', marginBottom: '0.2rem' }}>Tư vấn theo yêu cầu</h2>
            <p style={{ color: '#94a3b8', fontSize: '0.85rem', textAlign: 'center' }}>Đặt câu hỏi cụ thể để nhận lời khuyên.</p>
            
            <div className="consultation-list">
               <div className="consult-item" onClick={startCoreSpread}>
                  <div className="consult-info">
                     <Triangle className="consult-icon" size={32} strokeWidth={1}/>
                     <div>
                        <h4>Hỏi điều gì đó</h4>
                        <p>Đặt câu hỏi về bất kỳ điều gì</p>
                     </div>
                  </div>
                  <button className="emerald-btn" style={{ padding: '0.4rem 0.75rem', fontSize: '0.85rem' }}><Star fill="currentColor" size={14}/> 20</button>
               </div>
               
               <div className="consult-item">
                  <div className="consult-info">
                     <Share2 className="consult-icon" size={32} strokeWidth={1}/>
                     <div>
                        <h4>Quyết định chọn A hay B</h4>
                        <p>Soi chiếu với 5 lá bài</p>
                     </div>
                  </div>
                  <button className="emerald-btn" style={{ padding: '0.4rem 0.75rem', fontSize: '0.85rem' }}><Star fill="currentColor" size={14}/> 30</button>
               </div>
               
               <div className="consult-item">
                  <div className="consult-info">
                     <User className="consult-icon" size={32} strokeWidth={1}/>
                     <div>
                        <h4>Tình yêu & Mối quan hệ</h4>
                        <p>Soi chiếu với 5 lá bài</p>
                     </div>
                  </div>
                  <button className="emerald-btn" style={{ padding: '0.4rem 0.75rem', fontSize: '0.85rem' }}><Star fill="currentColor" size={14}/> 30</button>
               </div>
            </div>

            <div className="section-divider">✦ ✦ ✦ ✦</div>

            {/* NĂM 2026 CỦA BẠN */}
            <div className="prediction-box-2026">
               <div>
                  <h3>Năm 2026 của bạn</h3>
                  <p>Dự báo vận mệnh & lời khuyên từ các vì sao cho năm tới.</p>
                  <button style={{ background: 'transparent', border: '1px solid #00e28a', color: '#00e28a', padding: '0.5rem 1rem', borderRadius: '4px', fontSize: '0.8rem' }}>
                    Mở sau 08 ngày (15/12)
                  </button>
               </div>
               <div>
                  <Triangle size={60} color="#00e28a" strokeWidth={1} />
               </div>
            </div>

          </div>
        )}

        {/* ========================================================
            VIEW: 2. DAILY REVEAL (Gherkin implementation)
        ======================================================== */}
        {currentFlow === 'daily_reveal' && (
          <div className="revealed-daily-wrapper" style={{ animation: 'fadeIn 0.5s ease-out' }}>
             <h2 className="serif-heading" style={{ fontSize: '2.2rem', color: '#d4af37' }}>Thông điệp hôm nay</h2>
             <p style={{ textAlign: 'center', color: '#e2e8f0', margin: '0.2rem 0 0 0', opacity: 0.8 }}>{new Date().toLocaleDateString('vi-VN', {day:'numeric', month:'long', year:'numeric'})}</p>

             {!isLoggedIn ? (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', animation: 'fadeIn 0.5s ease-out', marginTop: '1.5rem' }}>
                  {guestDrawState === 'idle' ? (
                    /* ── STEP 1: Face-down deck ── */
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
                      <div style={{ position: 'relative', width: '160px', height: '260px' }}>
                        {[16, 10, 5].map((offset, i) => (
                          <div key={i} style={{ position: 'absolute', top: -offset * 0.5, left: offset * 0.4 - 6, width: '140px', height: '240px', borderRadius: '10px', background: 'linear-gradient(135deg, #012e22, #001911)', border: '1px solid rgba(0,226,138,0.12)', opacity: 0.45 - i * 0.08 }} />
                        ))}
                        <div style={{ position: 'absolute', bottom: 0, left: 10, width: '140px', height: '240px', borderRadius: '10px', background: 'linear-gradient(135deg, #013a2c 0%, #001f16 100%)', border: '1.5px solid rgba(0,226,138,0.35)', boxShadow: '0 0 30px rgba(0,226,138,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '0.5rem' }}>
                          <div style={{ width: '76px', height: '76px', borderRadius: '50%', border: '1.5px solid rgba(212,175,55,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Star size={22} color="#d4af37" fill="rgba(212,175,55,0.25)" />
                          </div>
                          <span style={{ color: 'rgba(212,175,55,0.55)', fontSize: '0.58rem', letterSpacing: '0.14em', textTransform: 'uppercase' }}>Digesty Tarot</span>
                        </div>
                      </div>
                      <div style={{ textAlign: 'center' }}>
                        <p style={{ color: '#94a3b8', fontSize: '0.85rem', lineHeight: 1.6, marginBottom: '0.35rem' }}>Vũ trụ đang chờ thực hiện lựa chọn của bạn</p>
                        <p style={{ color: 'rgba(212,175,55,0.65)', fontSize: '0.72rem' }}>✦ Tập trung vào câu hỏi trong tâm trí ✦</p>
                      </div>
                      <button className="gold-btn" style={{ padding: '1rem 2.5rem', boxShadow: '0 0 28px rgba(212,175,55,0.35)' }} onClick={() => setGuestDrawState('drawn')}>
                        ✦ RÚT BÀI NGAY
                      </button>
                    </div>
                  ) : (
                    /* ── STEP 2: Abstract mystery card ── */
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', animation: 'fadeIn 0.8s ease-out', width: '100%' }}>
                      <div style={{ position: 'relative', width: '155px', height: '255px', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 0 50px rgba(212,175,55,0.28)', border: '1px solid rgba(212,175,55,0.3)' }}>
                        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 38%, rgba(212,175,55,0.22) 0%, rgba(0,226,138,0.08) 45%, rgba(0,21,17,0.96) 80%)' }} />
                        <div style={{ position: 'absolute', top: '42%', left: '50%', transform: 'translate(-50%,-50%)', width: '96px', height: '96px', borderRadius: '50%', border: '1px solid rgba(212,175,55,0.45)', animation: 'spin 7s linear infinite' }} />
                        <div style={{ position: 'absolute', top: '42%', left: '50%', transform: 'translate(-50%,-50%)', width: '70px', height: '70px', borderRadius: '50%', border: '1px solid rgba(0,226,138,0.35)', animation: 'spin 5s linear infinite reverse' }} />
                        <div style={{ position: 'absolute', top: '42%', left: '50%', transform: 'translate(-50%,-50%)', width: '44px', height: '44px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(212,175,55,0.75) 0%, rgba(212,175,55,0.05) 70%)', boxShadow: '0 0 18px rgba(212,175,55,0.55)' }} />
                        {[{t:'12%',l:'18%'},{t:'18%',l:'72%'},{t:'72%',l:'14%'},{t:'78%',l:'78%'},{t:'8%',l:'50%'}].map((p, i) => (
                          <div key={i} style={{ position: 'absolute', top: p.t, left: p.l, width: '3px', height: '3px', borderRadius: '50%', background: '#d4af37', opacity: 0.55, boxShadow: '0 0 4px rgba(212,175,55,0.8)' }} />
                        ))}
                        <div style={{ position: 'absolute', bottom: '12px', left: 0, right: 0, textAlign: 'center' }}>
                          <span style={{ color: 'rgba(212,175,55,0.7)', fontSize: '0.6rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Thông điệp bí ẩn</span>
                        </div>
                      </div>
                      <div style={{ position: 'relative', width: '100%', textAlign: 'center', overflow: 'hidden', paddingBottom: '1.25rem' }}>
                        <div style={{ filter: 'blur(5.5px)', opacity: 0.6, pointerEvents: 'none' }}>
                          <div className="reveal-card-title" style={{ fontSize: '1rem' }}>
                            <span className="decorative-lines">........</span>
                            {dailyCard.name_vi.split('').map((c, i) => i % 3 === 1 ? '■' : c).join('')}
                            <span className="decorative-lines">........</span>
                          </div>
                          <p style={{ color: '#94a3b8', fontSize: '0.82rem', marginTop: '0.4rem', fontStyle: 'italic' }}>"Lá bài của bạn đang chờ được giải mã..."</p>
                        </div>
                        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '45px', background: 'linear-gradient(0deg, #001511 60%, transparent 100%)' }} />
                      </div>
                      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center', marginTop: '-0.2rem' }}>
                        {['Năng lượng cao ✦', 'Biến chuyển', 'Sức mạnh'].map(tag => (
                          <span key={tag} style={{ background: 'rgba(212,175,55,0.08)', border: '1px solid rgba(212,175,55,0.25)', borderRadius: '20px', padding: '0.22rem 0.65rem', fontSize: '0.7rem', color: 'rgba(212,175,55,0.75)', filter: 'blur(2.5px)' }}>{tag}</span>
                        ))}
                      </div>
                      <p style={{ color: '#94a3b8', fontSize: '0.78rem', textAlign: 'center', marginTop: '0.1rem' }}>Lá bài đã được chọn. Đăng nhập để xem đầy đủ.</p>
                      <button className="gold-btn" style={{ width: '100%', padding: '1rem', boxShadow: '0 0 25px rgba(212,175,55,0.4)', animation: 'pulseGlow 2s infinite' }} onClick={() => setShowLoginModal(true)}>
                        <Lock size={16} fill="currentColor" style={{ marginRight: '8px' }}/> ĐĂNG NHẬP ĐỂ LẬT BÀI
                      </button>
                    </div>
                  )}
                </div>
             ) : (
                <div style={{ animation: 'fadeIn 1s ease-out', width: '100%' }}>
                   <div className="tarot-single-card-reveal" style={{ backgroundImage: `url('${dailyCard.image_url}')` }}></div>

                   <div className="reveal-card-title">
                     <span className="decorative-lines">.......</span>
                     LÁ {dailyCard.name_vi.toUpperCase()}
                     <span className="decorative-lines">.......</span>
                   </div>
                   
                   <div className="card-orientation">Xuôi</div>

                   <h3 className="reveal-main-quote">
                     {dailyCard.quote}
                   </h3>

                   <div className="digesty-watermark">
                      <span>✦</span><span>✦</span><span>✦</span>
                      #digesty.vn
                      <span>✦</span><span>✦</span><span>✦</span>
                   </div>

                   {/* PRD: Expand Insight, Advice, Action — Premium Card Stack */}
                   <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '2rem', padding: '0 0.5rem' }}>

                      {/* INSIGHT CARD */}
                      <div style={{ borderRadius: '16px', overflow: 'hidden', background: 'rgba(0,38,29,0.7)', border: '1px solid rgba(0,226,138,0.15)', backdropFilter: 'blur(8px)' }}>
                         <div style={{ height: '3px', background: 'linear-gradient(90deg, #00e28a, #00c47a)' }} />
                         <div style={{ padding: '1rem 1.1rem', display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
                            <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'rgba(0,226,138,0.12)', border: '1px solid rgba(0,226,138,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '2px' }}>
                               <Eye size={16} color="#00e28a" />
                            </div>
                            <div>
                               <div style={{ color: '#00e28a', fontWeight: 700, fontSize: '0.78rem', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Góc nhìn thấu cảm</div>
                               <p style={{ color: '#cbd5e1', fontSize: '0.88rem', lineHeight: 1.65, margin: 0 }}>{dailyCard.insight}</p>
                            </div>
                         </div>
                      </div>

                      {/* ADVICE CARD */}
                      <div style={{ borderRadius: '16px', overflow: 'hidden', background: 'rgba(0,38,29,0.7)', border: '1px solid rgba(212,175,55,0.2)', backdropFilter: 'blur(8px)' }}>
                         <div style={{ height: '3px', background: 'linear-gradient(90deg, #d4af37, #f0c84b)' }} />
                         <div style={{ padding: '1rem 1.1rem', display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
                            <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '2px' }}>
                               <Star size={16} color="#d4af37" />
                            </div>
                            <div>
                               <div style={{ color: '#d4af37', fontWeight: 700, fontSize: '0.78rem', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Lời khuyên</div>
                               <p style={{ color: '#cbd5e1', fontSize: '0.88rem', lineHeight: 1.65, margin: 0 }}>{dailyCard.advice}</p>
                            </div>
                         </div>
                      </div>

                      {/* ACTION CARD */}
                      <div style={{ borderRadius: '16px', overflow: 'hidden', background: 'rgba(0,38,29,0.7)', border: '1px solid rgba(147,112,219,0.25)', backdropFilter: 'blur(8px)' }}>
                         <div style={{ height: '3px', background: 'linear-gradient(90deg, #9370db, #c084fc)' }} />
                         <div style={{ padding: '1rem 1.1rem', display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
                            <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'rgba(147,112,219,0.1)', border: '1px solid rgba(147,112,219,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '2px' }}>
                               <ArrowRight size={16} color="#c084fc" />
                            </div>
                            <div>
                               <div style={{ color: '#c084fc', fontWeight: 700, fontSize: '0.78rem', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Hành động hôm nay</div>
                               <p style={{ color: '#cbd5e1', fontSize: '0.88rem', lineHeight: 1.65, margin: 0 }}>{dailyCard.action}</p>
                            </div>
                         </div>
                      </div>

                      {/* ACTION ROW */}
                      <div style={{ display: 'flex', gap: '0.6rem', marginTop: '0.5rem' }}>
                         <button
                           className="gold-btn"
                           style={{ flex: 1, padding: '0.9rem' }}
                           onClick={() => {
                              const shuffled = [...MOCK_TAROT_CARDS].sort(() => 0.5 - Math.random());
                              setSpreadCardsData(shuffled.slice(0, 3));
                              startCoreSpread();
                           }}
                         >
                           TRẢI BÀI SÂU HƠN ➔
                         </button>
                         <button
                           style={{ width: '46px', height: '46px', borderRadius: '12px', background: 'rgba(0,226,138,0.08)', border: '1px solid rgba(0,226,138,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}
                           title="Chia sẻ"
                         >
                           <Share2 size={18} color="#00e28a" />
                         </button>
                      </div>

                   </div>
                </div>
             )}
             
             {/* Space for scrolling so the Quiz triggers */}
             <div style={{ height: '300px' }}></div>
          </div>
        )}

        {/* ========================================================
            VIEW: 3. EMERALD CHATBOT QUIZ (Secondary Hook)
        ======================================================== */}
        {quizState !== 'hidden' && (
          <div className="emerald-bottom-sheet">

            {/* ── HEADER ── */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: 'linear-gradient(135deg, #00e28a, #013a2c)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: '0 0 12px rgba(0,226,138,0.4)' }}>
                <Cpu size={18} color="#fff" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ color: '#00e28a', fontWeight: 700, fontSize: '0.9rem', letterSpacing: '0.02em' }}>Tarota AI Bot</div>
                <div style={{ color: '#94a3b8', fontSize: '0.72rem' }}>✦ Đang phân tích năng lượng hôm nay</div>
              </div>
              <X size={20} color="#94a3b8" onClick={() => { setQuizDismissed(true); setQuizState('hidden'); }} style={{ cursor: 'pointer', flexShrink: 0 }} />
            </div>

            {/* ── PROGRESS BAR ── */}
            <div style={{ height: '3px', background: 'rgba(212,175,55,0.15)', width: '100%', marginBottom: '1.5rem', borderRadius: '2px', overflow: 'hidden' }}>
              <div style={{ height: '100%', background: 'linear-gradient(90deg, #00e28a, #d4af37)', width: `${quizProgress}%`, transition: 'width 0.5s ease-out', borderRadius: '2px' }} />
            </div>

            {/* ── Q1 ── */}
            {quizState === 'q1' && (
              <div style={{ animation: 'fadeIn 0.4s ease-out' }}>
                <div style={{ background: 'rgba(0,226,138,0.06)', border: '1px solid rgba(0,226,138,0.15)', borderRadius: '12px', padding: '1rem', marginBottom: '1.25rem' }}>
                  <p style={{ color: '#e2e8f0', fontSize: '0.92rem', lineHeight: 1.6, margin: 0 }}>
                    Sóng năng lượng của lá <strong style={{ color: '#d4af37' }}>Sức Mạnh</strong> đang rất rõ. Mảng nào đang tiêu tốn sự kiên nhẫn của bạn nhất?
                  </p>
                </div>
                <div style={{ display: 'grid', gap: '0.6rem' }}>
                  {[{ label: 'Sự nghiệp & Cột mốc', emoji: '🏛️', sub: 'Mục tiêu, thăng tiến, định hướng' }, { label: 'Tình yêu & Kết nối', emoji: '❤️', sub: 'Mối quan hệ, cảm xúc, gắn kết' }].map(o => (
                    <button key={o.label}
                      onClick={() => handleQuizAnswer('q2', 66)}
                      style={{ background: 'rgba(0,38,29,0.6)', border: '1px solid rgba(0,226,138,0.2)', borderRadius: '12px', padding: '0.85rem 1rem', display: 'flex', alignItems: 'center', gap: '0.85rem', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s' }}
                      onMouseEnter={e => (e.currentTarget.style.borderColor = '#00e28a')}
                      onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(0,226,138,0.2)')}
                    >
                      <span style={{ fontSize: '1.5rem', flexShrink: 0 }}>{o.emoji}</span>
                      <div>
                        <div style={{ color: '#e2e8f0', fontWeight: 600, fontSize: '0.9rem' }}>{o.label}</div>
                        <div style={{ color: '#94a3b8', fontSize: '0.75rem', marginTop: '2px' }}>{o.sub}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* ── Q2 ── */}
            {quizState === 'q2' && (
              <div style={{ animation: 'fadeIn 0.4s ease-out' }}>
                <div style={{ background: 'rgba(0,226,138,0.06)', border: '1px solid rgba(0,226,138,0.15)', borderRadius: '12px', padding: '1rem', marginBottom: '1.25rem' }}>
                  <p style={{ color: '#e2e8f0', fontSize: '0.92rem', lineHeight: 1.6, margin: 0 }}>
                    Hiểu rồi. Khi nhắm mắt lại ngay lúc này, cảm xúc nào hiển hiện rõ rệt nhất?
                  </p>
                </div>
                <div style={{ display: 'grid', gap: '0.6rem' }}>
                  {[{ label: 'Sự mơ hồ, không chắc chắn', emoji: '🌫️', sub: 'Cảm giác lỚ lưỡng, chưa biết phướng' }, { label: 'Cảm giác bị bất công', emoji: '⚖️', sub: 'Không được công nhận, bị đối xử xu' }].map(o => (
                    <button key={o.label}
                      onClick={() => handleQuizAnswer('loading', 100)}
                      style={{ background: 'rgba(0,38,29,0.6)', border: '1px solid rgba(0,226,138,0.2)', borderRadius: '12px', padding: '0.85rem 1rem', display: 'flex', alignItems: 'center', gap: '0.85rem', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s' }}
                      onMouseEnter={e => (e.currentTarget.style.borderColor = '#00e28a')}
                      onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(0,226,138,0.2)')}
                    >
                      <span style={{ fontSize: '1.5rem', flexShrink: 0 }}>{o.emoji}</span>
                      <div>
                        <div style={{ color: '#e2e8f0', fontWeight: 600, fontSize: '0.9rem' }}>{o.label}</div>
                        <div style={{ color: '#94a3b8', fontSize: '0.75rem', marginTop: '2px' }}>{o.sub}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* ── LOADING ── */}
            {quizState === 'loading' && (
              <div style={{ textAlign: 'center', padding: '2rem 0', animation: 'fadeIn 0.4s ease-out' }}>
                <div style={{ position: 'relative', width: '60px', height: '60px', margin: '0 auto 1.25rem auto' }}>
                  <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: '2px solid rgba(0,226,138,0.2)', animation: 'spin 2s linear infinite' }} />
                  <div style={{ position: 'absolute', inset: '8px', borderRadius: '50%', border: '2px solid rgba(212,175,55,0.4)', animation: 'spin 1.5s linear infinite reverse' }} />
                  <Triangle size={22} color="#d4af37" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)' }} />
                </div>
                <p style={{ color: '#d4af37', fontWeight: 600, fontSize: '0.9rem' }}>Cộng hưởng năng lượng...</p>
                <p style={{ color: '#94a3b8', fontSize: '0.78rem', marginTop: '0.25rem' }}>AI đang đọc dấu vết của bạn trong vũ trụ</p>
              </div>
            )}

            {/* ── BLURRED RESULT (Guest) ── */}
            {quizState === 'blurred' && (
              <div style={{ animation: 'fadeIn 0.5s ease-out' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                  <div style={{ width: '4px', height: '20px', background: 'linear-gradient(#00e28a, #d4af37)', borderRadius: '2px' }} />
                  <h3 style={{ color: '#d4af37', fontFamily: 'Playfair Display, serif', fontSize: '1.1rem', margin: 0 }}>SỐ MỆNH & ĐỊNH HƯỚNG</h3>
                </div>

                {/* Mini blurred card preview */}
                <div style={{ position: 'relative', borderRadius: '12px', overflow: 'hidden', marginBottom: '1rem', height: '90px', background: `url('${dailyCard.image_url}') center/cover` }}>
                  <div style={{ position: 'absolute', inset: 0, backdropFilter: 'blur(12px)', background: 'rgba(0,21,17,0.5)' }} />
                  <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                    <Lock size={16} color="#d4af37" />
                    <span style={{ color: '#d4af37', fontSize: '0.8rem', fontWeight: 600 }}>Nội dung chỉ dành cho thành viên</span>
                  </div>
                </div>

                <div style={{ position: 'relative', overflow: 'hidden' }}>
                  <div style={{ filter: 'blur(4px)', lineHeight: 1.7, color: '#e2e8f0', userSelect: 'none', fontSize: '0.88rem', paddingBottom: '2.5rem' }}>
                    "Sự hội tụ của mảng sự nghiệp và giới hạn kiên nhẫn cho thấy bạn đang tiến gần đến một điểm bùng phát. Nếu bạn dám đối mặt, một chương mới rực rỡ sắp mở ra. Lá bài Strength kết hợp với quẻ Tướng Tinh báo hiệu..."
                  </div>
                  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '60px', background: 'linear-gradient(0deg, #011a14 60%, transparent 100%)' }} />
                </div>

                <button className="gold-btn" style={{ width: '100%', marginTop: '0.75rem', boxShadow: '0 0 20px rgba(212,175,55,0.25)' }} onClick={() => setShowLoginModal(true)}>
                  <Lock size={15} fill="currentColor" style={{ marginRight: '6px' }}/> ĐĂNG NHẬP MIỄN PHÍ ĐỂ XEM
                </button>
              </div>
            )}

            {/* ── UNLOCKED RESULT (Member) ── */}
            {quizState === 'unlocked' && (
              <div style={{ animation: 'fadeIn 0.5s ease-out' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                  <div style={{ width: '4px', height: '20px', background: 'linear-gradient(#00e28a, #d4af37)', borderRadius: '2px' }} />
                  <h3 style={{ color: '#00e28a', fontFamily: 'Playfair Display, serif', fontSize: '1.1rem', margin: 0 }}>SỐ MỆNH & ĐỊNH HƯỚNG</h3>
                </div>

                {/* Card thumbnail + insight section */}
                <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem', background: 'rgba(0,226,138,0.05)', borderRadius: '12px', padding: '0.85rem', border: '1px solid rgba(0,226,138,0.15)' }}>
                  <div style={{ width: '50px', height: '75px', backgroundImage: `url('${dailyCard.image_url}')`, backgroundSize: 'cover', backgroundPosition: 'center', borderRadius: '6px', flexShrink: 0, boxShadow: '0 4px 12px rgba(0,0,0,0.4)' }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ color: '#d4af37', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.08em', marginBottom: '0.35rem' }}>LÁ BÀI HÔM NAY</div>
                    <div style={{ color: '#e2e8f0', fontSize: '0.85rem', lineHeight: 1.5 }}>
                      "Sự hội tụ của sự nghiệp và kiên nhẫn cho thấy bạn đang tiến gần điểm bùng phát. Một chương mới sắp mở ra." ⚡
                    </div>
                  </div>
                </div>

                <button className="gold-btn" style={{ width: '100%' }} onClick={() => {
                    setQuizDismissed(true);
                    setQuizState('hidden');
                    setCameFromQuiz(true);
                    const shuffled = [...MOCK_TAROT_CARDS].sort(() => 0.5 - Math.random());
                    setSpreadCardsData(shuffled.slice(0, 3));
                    startCoreSpread();
                }}>
                  XEM TRẢI BÀI 3 LÁ TƯƠNG ỨNG ➔
                </button>
              </div>
            )}

          </div>
        )}


        {/* ========================================================
            VIEW: 4. TRẢI BÀI CORE FEATURE
        ======================================================== */}
        {currentFlow === 'core_spread' && (
          <div style={{ animation: 'fadeIn 0.5s ease-out', padding: '2rem 1.5rem', minHeight: '100vh', background: '#01261d' }}>
            
            <button style={{ background: 'transparent', border: 'none', color: '#00e28a', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }} onClick={() => setCurrentFlow('home')}>
               <ChevronLeft size={18} /> Kết thúc trải bài
            </button>

            <h2 className="serif-heading" style={{ fontSize: '1.8rem', textAlign: 'left', marginBottom: '0.5rem' }}>
               Trải Bài 3 Lá - Toàn Cảnh
            </h2>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '3rem' }}>
               Lá 1: Ý nghĩa hiện tượng <br/> Lá 2: Tình huống phát sinh <br/> Lá 3: Hướng đi chiến lược
            </p>

            {/* Same CSS Spread container but with Emerald styling directly applied contextually */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', alignItems: 'center' }}>
               
               {/* Click to Reveal Mechanism */}
               <div style={{ display: 'flex', gap: '1rem' }}>
                 {[0, 1, 2].map((idx) => (
                    <div 
                      key={idx} 
                      onClick={() => {
                        if (spreadState === 'idle') {
                           setSpreadState('shuffling');
                           setTimeout(() => {
                              setSpreadState('revealing');
                              setTimeout(() => setRevealedCards([true, false, false]), 500);
                              setTimeout(() => setRevealedCards([true, true, false]), 1200);
                              setTimeout(() => {
                                setRevealedCards([true, true, true]);
                                setSpreadState('done');
                              }, 1900);
                           }, 800);
                        }
                      }}
                      style={{ 
                        width: '100px', height: '160px', 
                        background: revealedCards[idx] ? `url('${spreadCardsData[idx].image_url}')` : 'linear-gradient(135deg, #013a2c 0%, #001511 100%)', 
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        border: revealedCards[idx] ? '2px solid #d4af37' : '2px solid #00e28a', 
                        borderRadius: '8px', 
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        transform: revealedCards[idx] ? 'scale(1.05)' : 'scale(1)',
                        transition: 'transform 0.5s ease-out, box-shadow 0.5s ease-out, background 0.5s ease-out',
                        boxShadow: revealedCards[idx] ? '0 0 20px rgba(212,175,55,0.6)' : '0 4px 10px rgba(0,0,0,0.5)',
                        cursor: 'pointer'
                      }}
                    >
                      {!revealedCards[idx] && <Triangle color="#00e28a" size={24} />}
                    </div>
                 ))}
               </div>
               
               {spreadState === 'idle' && (
                 <p style={{ color: '#d4af37', fontWeight: 600, animation: 'pulse 2s infinite' }}>CHẠM VÀO BÀI ĐỂ RÚT</p>
               )}

               {spreadState === 'done' && (
                 <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%' }}>
                    
                    {/* The Wow Moment generated securely AFTER drawing */}
                    {cameFromQuiz && (
                       <div style={{ background: 'linear-gradient(135deg, rgba(0,226,138,0.1) 0%, rgba(0,0,0,0.5) 100%)', padding: '1.5rem', borderRadius: '12px', borderLeft: '4px solid #00e28a', marginBottom: '1rem', animation: 'fadeIn 0.5s ease-out' }}>
                         <h3 style={{ color: '#00e28a', marginBottom: '1rem', fontFamily: 'Playfair Display, serif', fontSize: '1.3rem', display: 'flex', alignItems:'center', gap: '8px' }}>
                           <Cpu size={20}/> Tình trạng của bạn qua bài Trắc Nghiệm:
                         </h3>
                         <p style={{ color: '#e2e8f0', fontSize: '0.9rem', marginBottom: '0.5rem' }}><strong>Tâm trạng:</strong> Dồn nén năng lượng Lửa, khao khát bức phá.</p>
                         <p style={{ color: '#e2e8f0', fontSize: '0.9rem', marginBottom: '0.5rem' }}><strong>Vấn đề cốt lõi:</strong> Sợ phán xét, chưa tin vào trực giác.</p>
                         <p style={{ color: '#e2e8f0', fontSize: '0.9rem' }}><strong>Giải pháp Tức Thời:</strong> Ánh sáng của các lá bài chỉ ra bạn phải đối mặt trực tiếp. Xem giải mã chi tiết bên dưới.</p>
                       </div>
                    )}

                    <div style={{ background: 'rgba(0,38,29,0.5)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(212,175,55,0.2)' }}>
                       <h4 style={{ color: '#d4af37', fontFamily: 'Playfair Display', fontSize: '1.2rem', marginBottom: '0.5rem' }}>1. Ý Nghĩa (Lá {spreadCardsData[0].name_vi})</h4>
                       <p style={{ color: '#e2e8f0', fontSize: '0.85rem', lineHeight: 1.6 }}>{spreadCardsData[0].insight}</p>
                    </div>
                    <div style={{ background: 'rgba(0,38,29,0.5)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(212,175,55,0.2)' }}>
                       <h4 style={{ color: '#d4af37', fontFamily: 'Playfair Display', fontSize: '1.2rem', marginBottom: '0.5rem' }}>2. Tình Huống (Lá {spreadCardsData[1].name_vi})</h4>
                       <p style={{ color: '#e2e8f0', fontSize: '0.85rem', lineHeight: 1.6 }}>{spreadCardsData[1].insight}</p>
                    </div>
                    <div style={{ background: 'rgba(0,38,29,0.5)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(212,175,55,0.2)' }}>
                       <h4 style={{ color: '#d4af37', fontFamily: 'Playfair Display', fontSize: '1.2rem', marginBottom: '0.5rem' }}>3. Hướng Đi (Lá {spreadCardsData[2].name_vi})</h4>
                       <p style={{ color: '#e2e8f0', fontSize: '0.85rem', lineHeight: 1.6 }}>{spreadCardsData[2].advice}</p>
                    </div>
                 </div>
               )}

               {/* AI DEEP INSIGHT UPSELL */}
               {spreadState === 'done' && !showDeepInsight && (
                  <button className="gold-btn" style={{ marginTop: '1rem' }} onClick={() => setShowDeepInsight(true)}>
                     <Cpu size={16} fill="currentColor"/> PHÂN TÍCH SÂU 💥 (50⭐)
                  </button>
               )}

               {showDeepInsight && (
                  <div style={{ width: '100%', marginTop: '1rem', borderTop: '1px solid rgba(0,226,138,0.3)', paddingTop: '1.5rem', animation: 'fadeIn 0.5s ease-out' }}>
                     <h3 style={{ color: '#00e28a', fontSize: '1.3rem', fontFamily: 'Playfair Display, serif', marginBottom: '1.5rem' }}>Phân tích năng lượng đa chiều (AI)</h3>
                     
                     <div style={{ marginBottom: '1rem' }}>
                       <h5 style={{ color: '#d4af37', marginBottom: '0.2rem' }}>Dự đoán mô thức</h5>
                       <p style={{ color: '#94a3b8', fontSize: '0.85rem' }}>AI thấy bạn có tỷ lệ 80% lặp lại sai lầm trong việc nhượng bộ đối tác. Cần phá vỡ pattern này ngay.</p>
                     </div>
                     <div style={{ marginBottom: '1rem' }}>
                       <h5 style={{ color: '#d4af37', marginBottom: '0.2rem' }}>Hành động khai vận</h5>
                       <p style={{ color: '#94a3b8', fontSize: '0.85rem' }}>Ngừng scroll mạng xã hội sau 10h tối. Uống trà ấm. Tìm một cuốn sách về triết lý khắc kỷ (Stoicism).</p>
                     </div>
                  </div>
               )}

            </div>
          </div>
        )}

      </div>

      {/* ========================================================
          MODAL: AUTHENTICATION / LOGIN OVERLAY
      ======================================================== */}
      {showLoginModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(1, 24, 18, 0.8)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(5px)' }}>
          <div style={{ background: '#01261d', border: '1px solid #00e28a', borderRadius: '16px', padding: '2rem', width: '90%', maxWidth: '400px', textAlign: 'center', boxShadow: '0 0 40px rgba(0, 226, 138, 0.2)', position: 'relative' }}>
            <X size={24} color="#94a3b8" style={{ position: 'absolute', top: '1rem', right: '1rem', cursor: 'pointer' }} onClick={() => setShowLoginModal(false)} />
            
            <Hexagon className="mystical-triangle-icon" size={48} color="#d4af37" style={{ margin: '0 auto 1rem auto' }} />
            <h2 className="serif-heading" style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Đăng nhập Digesty</h2>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '2rem' }}>Mở khóa thông điệp vũ trụ và lưu trữ lịch sử trải bài của bạn.</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
               <button className="emerald-btn" style={{ background: 'transparent', border: '1px solid #e2e8f0', color: '#e2e8f0', width: '100%', justifyContent: 'center' }} onClick={handleMockLogin}>
                  Tiếp tục với Google
               </button>
               <button className="gold-btn" style={{ width: '100%', justifyContent: 'center' }} onClick={handleMockLogin}>
                  Đăng nhập bằng Số điện thoại
               </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
