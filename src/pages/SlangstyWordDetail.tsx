import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { SlangStore, SlangWord } from '../data/mockData';
import { ArrowLeft, Sparkles, ThumbsUp, BookOpen, Tag, Plus, X, CheckCircle2 } from 'lucide-react';
import './SlangstyApp.css';

// ─── Types ────────────────────────────────────────────────────────────────────
interface UserDefinition {
  id: string;
  text: string;
  example: string;
  author: string;
  lang: 'vi' | 'en';
  upvotes: number;
  status: 'pending' | 'approved';
  createdAt: string;
}

// ─── Validation ───────────────────────────────────────────────────────────────
const LANG_REGEX = /^[a-zA-ZÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚĂĐĨŨƠàáâãèéêìíòóôõùúăđĩũơưăạảấầẩẫậắằẳẵặẹẻẽềềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹÝ\s0-9.,!?'"()-]+$/;

function validate(form: { text: string; example: string; author: string }) {
  if (!form.text.trim()) return 'Vui lòng nhập định nghĩa.';
  if (form.text.trim().length < 10) return 'Định nghĩa quá ngắn (tối thiểu 10 ký tự).';
  if (form.text.length > 500) return 'Định nghĩa quá dài (tối đa 500 ký tự).';
  if (!LANG_REGEX.test(form.text)) return '[Ngôn ngữ bị chặn] Chỉ hỗ trợ Tiếng Việt và Tiếng Anh.';
  if (form.example && !LANG_REGEX.test(form.example)) return '[Ngôn ngữ bị chặn] Ví dụ chỉ hỗ trợ Tiếng Việt và Tiếng Anh.';
  return null;
}

// ─── Mock AI re-summarize ─────────────────────────────────────────────────────
function generateAISummary(word: SlangWord, extraDefs: UserDefinition[]): string {
  const defCount = 1 + extraDefs.filter(d => d.status === 'approved').length;
  const base = `"${word.word}" là một từ lóng Gen-Z phổ biến. ${word.definition.charAt(0).toUpperCase() + word.definition.slice(1)}`;
  if (defCount > 1) {
    return `${base} Cộng đồng Slangsty đã đóng góp ${defCount} cách hiểu khác nhau cho từ này — từ góc nhìn thân mật đến hài hước. ${word.example ? `Phổ biến nhất: "${word.example}"` : ''}`;
  }
  return `${base} ${word.longExplanation ? word.longExplanation.split('.')[0] + '.' : ''} Được cộng đồng yêu thích với ${word.upvotes.toLocaleString()} lượt upvote.`;
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function SlangstyWordDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [slangList, setSlangList] = useState<SlangWord[]>([]);
  const [word, setWord] = useState<SlangWord | null>(null);
  const [related, setRelated] = useState<SlangWord[]>([]);
  const [aiLoading, setAiLoading] = useState(true);
  const [votes, setVotes] = useState<Record<string, boolean>>({});

  // User-contributed definitions (persisted in state for prototype)
  const [userDefs, setUserDefs] = useState<UserDefinition[]>([]);

  // Contribute form
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ text: '', example: '', author: '', lang: 'vi' as 'vi' | 'en' });
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const unsub = SlangStore.subscribe(data => setSlangList(data));
    return () => { unsub(); };
  }, []);

  useEffect(() => {
    if (!slug || slangList.length === 0) return;
    const decoded = decodeURIComponent(slug).toLowerCase();
    const found = slangList.find(w => w.word.toLowerCase() === decoded || w.id === slug);
    setWord(found || null);
    setUserDefs([]);
    setShowForm(false);
    setSubmitted(false);
    if (found) {
      const rel = slangList.filter(w => w.id !== found.id && w.tags?.some(t => found.tags?.includes(t))).slice(0, 4);
      setRelated(rel.length >= 2 ? rel : slangList.filter(w => w.id !== found.id).slice(0, 4));
      setAiLoading(true);
      setTimeout(() => setAiLoading(false), 800);
    }
  }, [slug, slangList]);

  const handleVote = (id: string) => {
    setVotes(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSubmit = () => {
    const err = validate(form);
    if (err) { setFormError(err); return; }
    setFormError(null);

    const newDef: UserDefinition = {
      id: `def-${Date.now()}`,
      text: form.text.trim(),
      example: form.example.trim(),
      author: form.author.trim() || 'Người dùng ẩn danh',
      lang: form.lang,
      upvotes: 0,
      status: 'pending',
      createdAt: new Date().toLocaleDateString('vi-VN'),
    };
    setUserDefs(prev => [...prev, newDef]);
    setForm({ text: '', example: '', author: '', lang: 'vi' });
    setShowForm(false);
    setSubmitted(true);
    // Auto-reset success banner after 4s
    setTimeout(() => setSubmitted(false), 4000);
  };

  // ─── Loading / Not Found ────────────────────────────────────────────────────
  if (!word && slangList.length > 0) {
    return (
      <div className="slangsty-container" style={{ textAlign: 'center', padding: '6rem 2rem' }}>
        <div style={{ fontSize: '4rem' }}>🤔</div>
        <h2 style={{ margin: '1rem 0 0.5rem' }}>Khum tìm thấy từ này!</h2>
        <p style={{ color: 'var(--text-muted)' }}>Từ "{slug}" chưa có trong từ điển.</p>
        <Link to="/app/vibe-dictionary" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginTop: '1.5rem', color: 'var(--accent-red)', fontWeight: 700 }}>
          <ArrowLeft size={16} /> Quay về từ điển
        </Link>
      </div>
    );
  }
  if (!word) return (
    <div className="slangsty-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
      <div style={{ textAlign: 'center' }}>
        <Sparkles size={40} color="#fbbf24" style={{ marginBottom: '1rem' }} />
        <p style={{ color: 'var(--text-muted)' }}>Đang tải...</p>
      </div>
    </div>
  );

  const aiSummary = generateAISummary(word, userDefs);

  // Merge canonical + user definitions for display
  const allDefs = [
    { id: word.id + '-main', text: word.definition, example: word.example || '', author: word.author || 'Slangsty', upvotes: word.upvotes, status: 'approved' as const, rank: 1 },
    { id: word.id + '-alt', text: word.longExplanation || `Cách dùng khác: "${word.word}" còn mang sắc thái ${word.tags?.[0] || 'hài hước'} tuỳ ngữ cảnh.`, example: '', author: 'Người dùng ẩn danh', upvotes: Math.floor(word.upvotes * 0.35), status: 'approved' as const, rank: 2 },
    ...userDefs.map((d, i) => ({ ...d, text: d.text, rank: i + 3 })),
  ];

  return (
    <div className="slangsty-container">
      {/* Header */}
      <header className="slangsty-header">
        <div className="slangsty-logo" onClick={() => window.location.href = '/'}>
          <Sparkles size={24} color="#fbbf24" />
          <span className="slangsty-title-vibe">SLANGSTY</span>
        </div>
        <Link to="/app/vibe-dictionary" style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: '0.9rem', textDecoration: 'none' }}>
          <ArrowLeft size={16} /> Quay về từ điển
        </Link>
      </header>

      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem 1.5rem' }}>

        {/* Word Title */}
        <div style={{ marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--text-main)', margin: 0 }}>{word.word}</h1>
            {word.tags?.map(tag => <span key={tag} className="slang-tag" style={{ fontSize: '0.8rem' }}>{tag}</span>)}
          </div>
          {word.author && (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
              ✍️ Đóng góp bởi <strong>{word.author}</strong> · {word.createdAt}
            </p>
          )}
        </div>

        {/* AI Summary Card */}
        <div style={{ background: 'linear-gradient(135deg, #fef3c7 0%, #fff7ed 100%)', border: '1.5px solid #fbbf24', borderRadius: '1rem', padding: '1.5rem', marginBottom: '2rem', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: '-20px', right: '-20px', opacity: 0.08, fontSize: '8rem' }}>✨</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.75rem' }}>
            <Sparkles size={18} color="#d97706" />
            <span style={{ fontWeight: 700, fontSize: '0.9rem', color: '#92400e', textTransform: 'uppercase', letterSpacing: '0.05em' }}>AI Summary</span>
            <span style={{ fontSize: '0.75rem', color: '#b45309', marginLeft: 'auto', background: '#fef9c3', padding: '2px 8px', borderRadius: '99px' }}>Tổng hợp từ {allDefs.filter(d => d.status === 'approved').length} định nghĩa</span>
          </div>
          {aiLoading ? (
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <div style={{ width: '18px', height: '18px', border: '2px solid #fbbf24', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
              <span style={{ color: '#92400e', fontSize: '0.9rem' }}>AI đang tóm tắt...</span>
            </div>
          ) : (
            <p style={{ color: '#78350f', lineHeight: 1.7, margin: 0, fontSize: '1rem' }}>{aiSummary}</p>
          )}
        </div>

        {/* Success Toast */}
        {submitted && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: '#f0fdf4', border: '1px solid #86efac', borderRadius: '0.75rem', padding: '0.85rem 1.25rem', marginBottom: '1.5rem', color: '#166534' }}>
            <CheckCircle2 size={20} color="#16a34a" />
            <div>
              <strong>Cảm ơn bạn đã đóng góp! 🎉</strong>
              <p style={{ margin: '2px 0 0', fontSize: '0.85rem', color: '#15803d' }}>Định nghĩa của bạn đang được Admin xem xét. AI Summary sẽ cập nhật sau khi được duyệt.</p>
            </div>
          </div>
        )}

        {/* Community Definitions */}
        <div style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
            <h2 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)', margin: 0 }}>
              <BookOpen size={18} color="var(--accent-red)" />
              Định nghĩa từ cộng đồng
              <span style={{ fontSize: '0.8rem', fontWeight: 400, color: '#94a3b8' }}>({allDefs.length})</span>
            </h2>
            <button
              onClick={() => { setShowForm(v => !v); setFormError(null); }}
              style={{ display: 'flex', alignItems: 'center', gap: '6px', background: showForm ? '#fef2f2' : 'var(--accent-red)', color: showForm ? 'var(--accent-red)' : 'white', border: showForm ? '1px solid #fecaca' : 'none', borderRadius: '99px', padding: '0.5rem 1.1rem', fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer', transition: 'all 0.2s' }}
            >
              {showForm ? <><X size={14} /> Hủy</> : <><Plus size={14} /> Thêm định nghĩa</>}
            </button>
          </div>

          {/* Contribute Form */}
          {showForm && (
            <div style={{ border: '1.5px solid #fbbf24', borderRadius: '1rem', padding: '1.25rem', marginBottom: '1.25rem', background: '#fffbeb', animation: 'fadeIn 0.2s ease' }}>
              <h3 style={{ margin: '0 0 1rem', fontSize: '1rem', fontWeight: 700, color: '#92400e' }}>✍️ Đóng góp định nghĩa của bạn</h3>

              {/* Language + Author row */}
              <div style={{ display: 'flex', gap: '10px', marginBottom: '0.75rem' }}>
                <select
                  value={form.lang}
                  onChange={e => setForm(f => ({ ...f, lang: e.target.value as 'vi' | 'en' }))}
                  style={{ width: '140px', padding: '0.65rem 0.85rem', border: '1px solid #e2e8f0', borderRadius: '0.5rem', fontSize: '0.9rem', outline: 'none', background: 'white' }}
                >
                  <option value="vi">🇻🇳 Tiếng Việt</option>
                  <option value="en">🇺🇸 Tiếng Anh</option>
                </select>
                <input
                  value={form.author}
                  onChange={e => setForm(f => ({ ...f, author: e.target.value }))}
                  placeholder="Biệt danh của bạn (tùy chọn)"
                  style={{ flex: 1, padding: '0.65rem 0.85rem', border: '1px solid #e2e8f0', borderRadius: '0.5rem', fontSize: '0.9rem', outline: 'none' }}
                />
              </div>

              {/* Definition textarea */}
              <textarea
                value={form.text}
                onChange={e => setForm(f => ({ ...f, text: e.target.value }))}
                placeholder={`Định nghĩa theo cách hiểu của bạn về "${word.word}"... (10-500 ký tự)`}
                rows={3}
                style={{ width: '100%', padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '0.5rem', fontSize: '0.9rem', resize: 'vertical', outline: 'none', boxSizing: 'border-box', fontFamily: 'inherit', lineHeight: 1.6 }}
              />
              <div style={{ fontSize: '0.75rem', color: form.text.length > 450 ? '#dc2626' : '#94a3b8', textAlign: 'right', marginTop: '2px' }}>
                {form.text.length}/500
              </div>

              {/* Example input */}
              <input
                value={form.example}
                onChange={e => setForm(f => ({ ...f, example: e.target.value }))}
                placeholder={`Ví dụ câu dùng "${word.word}" trong thực tế... (tùy chọn)`}
                style={{ width: '100%', padding: '0.65rem 0.85rem', border: '1px solid #e2e8f0', borderRadius: '0.5rem', fontSize: '0.9rem', outline: 'none', boxSizing: 'border-box', marginTop: '0.5rem' }}
              />

              {/* Language note */}
              <p style={{ fontSize: '0.75rem', color: '#b45309', margin: '0.5rem 0 0', display: 'flex', gap: '4px', alignItems: 'center' }}>
                ⚠️ Chỉ hỗ trợ <strong>Tiếng Việt</strong> và <strong>Tiếng Anh</strong>. Nội dung spam/thù địch sẽ bị từ chối tự động.
              </p>

              {/* Error */}
              {formError && (
                <div style={{ marginTop: '0.75rem', padding: '0.6rem 0.85rem', background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '0.5rem', fontSize: '0.85rem', color: '#dc2626' }}>
                  ❌ {formError}
                </div>
              )}

              {/* Submit */}
              <button
                onClick={handleSubmit}
                style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '8px', background: 'var(--accent-red)', color: 'white', border: 'none', borderRadius: '0.5rem', padding: '0.75rem 1.5rem', fontWeight: 700, fontSize: '0.95rem', cursor: 'pointer', transition: 'opacity 0.2s' }}
              >
                <CheckCircle2 size={16} /> Gửi định nghĩa
              </button>
            </div>
          )}

          {/* Definition cards */}
          {allDefs.map((def, i) => (
            <div key={def.id} style={{ border: '1px solid var(--border-color)', borderLeft: i === 0 ? '4px solid var(--accent-red)' : def.status === 'pending' ? '4px solid #fbbf24' : '4px solid #e2e8f0', borderRadius: '0.75rem', padding: '1.25rem', marginBottom: '1rem', background: 'white', position: 'relative' }}>
              {/* Pending badge */}
              {def.status === 'pending' && (
                <span style={{ position: 'absolute', top: '12px', right: '12px', background: '#fef3c7', color: '#b45309', fontSize: '0.7rem', fontWeight: 700, padding: '2px 8px', borderRadius: '99px', border: '1px solid #fbbf24' }}>
                  ⏳ Chờ duyệt
                </span>
              )}

              <p style={{ margin: '0 0 0.75rem', fontSize: '1rem', lineHeight: 1.65, color: 'var(--text-main)' }}>
                <span style={{ background: i === 0 ? '#dc2626' : '#94a3b8', color: 'white', fontSize: '0.7rem', fontWeight: 700, padding: '2px 6px', borderRadius: '4px', marginRight: '8px', verticalAlign: 'middle' }}>#{i + 1}</span>
                {def.text}
              </p>

              {def.example && (
                <p style={{ margin: '0 0 1rem', fontStyle: 'italic', color: '#64748b', fontSize: '0.9rem', padding: '0.5rem 1rem', borderLeft: '2px solid #fbbf24', background: '#fffbeb' }}>
                  "{def.example}"
                </p>
              )}

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>— {def.author}</span>
                {def.status !== 'pending' && (
                  <button
                    onClick={() => handleVote(def.id)}
                    className="vote-btn upvote"
                    style={{ background: votes[def.id] ? '#dc2626' : undefined, color: votes[def.id] ? 'white' : undefined, transition: 'all 0.15s' }}
                  >
                    <ThumbsUp size={14} /> {(def.upvotes + (votes[def.id] ? 1 : 0)).toLocaleString()}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Related Words */}
        {related.length > 0 && (
          <div>
            <h2 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '1rem' }}>
              <Tag size={18} color="var(--accent-red)" /> Từ liên quan
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '0.75rem' }}>
              {related.map(rel => (
                <Link key={rel.id} to={`/app/vibe-dictionary/${encodeURIComponent(rel.word)}`} style={{ textDecoration: 'none' }}>
                  <div
                    style={{ border: '1px solid var(--border-color)', borderRadius: '0.75rem', padding: '1rem', background: 'white', transition: 'all 0.2s', cursor: 'pointer' }}
                    onMouseEnter={e => (e.currentTarget.style.borderColor = '#fbbf24')}
                    onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border-color)')}
                  >
                    <div style={{ fontWeight: 700, color: 'var(--text-main)', marginBottom: '4px' }}>{rel.word}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>{rel.definition}</div>
                    <div style={{ marginTop: '0.5rem', fontSize: '0.75rem', color: '#94a3b8' }}>👍 {rel.upvotes.toLocaleString()}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
