import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { Hexagon, LayoutGrid, Sparkles, BookOpen, Wrench, Menu, Trophy, Star, FileText } from 'lucide-react'

// Page Imports (to be created)
import Home from './pages/Home'
import AppDetail from './pages/AppDetail'
import AppEmbedded from './pages/AppEmbedded'
import AdminPanel from './pages/AdminPanel'
import DeveloperSubmit from './pages/DeveloperSubmit'
import DigestyWorkspace from './pages/DigestyWorkspace'
import TramViet from './pages/TramViet'
import SportsDashboard from './pages/SportsDashboard'
import SportsMatchDetail from './pages/SportsMatchDetail'
import SportsActivities from './pages/SportsActivities'
import TarotHome from './pages/TarotHome'
import Digest from './pages/Digest'
import Docs from './pages/Docs'
import SlangstyApp from './pages/SlangstyApp'
import SlangstyWordDetail from './pages/SlangstyWordDetail'

export default function App() {
  const location = useLocation()
  
  // Hide main nav for embedded view to simulate full immersion
  const isEmbeddedView = location.pathname.includes('/play')
  const isStudioView = location.pathname === '/letter' || location.pathname === '/digest'

  return (
    <div className="app-container">
      {!isEmbeddedView && (!isStudioView || window.innerWidth > 1024) && (
        <header className="top-navbar">
          <Link to="/" className="brand-logo">
            <Hexagon className="text-accent-red" size={24} fill="currentColor" />
            <span>Digesty</span>
          </Link>
          
          <nav className="nav-links">
            <Link to="/digest" className={`nav-link flex items-center gap-2 ${location.pathname === '/digest' ? 'active' : ''}`}><BookOpen size={16}/> Digest</Link>
            <Link to="#" className="nav-link flex items-center gap-2"><Sparkles size={16}/> AI Studio</Link>
            <Link to="/letter" className={`nav-link flex items-center gap-2 ${location.pathname === '/letter' ? 'active' : ''}`}>Trạm Viết</Link>
            <Link to="/football" className={`nav-link flex items-center gap-2 ${location.pathname.includes('/football') ? 'active' : ''}`}><Trophy size={16}/> Bóng đá</Link>
            <Link to="/tarot" className={`nav-link flex items-center gap-2 ${location.pathname.includes('/tarot') ? 'active' : ''}`}><Star size={16}/> Tarot</Link>
            <Link to="/docs" className={`nav-link flex items-center gap-2 ${location.pathname === '/docs' ? 'active' : ''}`}><FileText size={16}/> Docs</Link>
            <Link to="/app/vibe-dictionary" className={`nav-link flex items-center gap-2 ${location.pathname === '/app/vibe-dictionary' ? 'active' : ''}`}><Sparkles size={16} color="#fbbf24"/> Slangsty</Link>
            <Link to="/" className={`nav-link flex items-center gap-2 ${location.pathname === '/' ? 'active' : ''}`}><LayoutGrid size={16}/> Mini Apps</Link>
            <Link to="#" className="nav-link flex items-center gap-2"><Wrench size={16}/> Tools</Link>
          </nav>
          
          <div style={{ marginLeft: 'auto' }} className="flex gap-4 items-center">
            {/* Quick links to Admin and Dev for prototype purposes */}
            <Link to="/developer/submit" className="nav-link text-sm" style={{ color: 'var(--accent-red)' }}>Submit App</Link>
            <Link to="/admin" className="nav-link text-sm">Admin</Link>
            <button className="btn btn-secondary" style={{ padding: '0.375rem 0.75rem' }}>
              <Menu size={18} />
            </button>
          </div>
        </header>
      )}

      <main className="main-content" style={
        isEmbeddedView ? { padding: 0, maxWidth: 'none', display: 'flex' } : 
        isStudioView ? { padding: 0, maxWidth: 'none', margin: 0 } : {}
      }>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/workspace" element={<DigestyWorkspace />} />
          <Route path="/letter" element={<TramViet />} />
          <Route path="/apps/:id" element={<AppDetail />} />
          <Route path="/apps/:id/play" element={<AppEmbedded />} />
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="/developer/submit" element={<DeveloperSubmit />} />
          <Route path="/football" element={<SportsDashboard />} />
          <Route path="/football/premier-league" element={<SportsDashboard />} />
          <Route path="/football/match/:id" element={<SportsMatchDetail />} />
          <Route path="/football/activities" element={<SportsActivities />} />
          <Route path="/tarot" element={<TarotHome />} />
          <Route path="/digest" element={<Digest />} />
          <Route path="/docs" element={<Docs />} />
          <Route path="/app/vibe-dictionary" element={<SlangstyApp />} />
          <Route path="/app/vibe-dictionary/:slug" element={<SlangstyWordDetail />} />
        </Routes>
      </main>
    </div>
  )
}
