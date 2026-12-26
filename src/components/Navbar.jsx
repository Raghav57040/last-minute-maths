import { useState } from 'react';
import {
  BookOpen,
  Compass,
  Flame,
  HelpCircle,
  Home,
  Menu,
  Scale,
  X,
} from 'lucide-react';
import { ProgressRing } from './ProgressRing.jsx';

const NAV_ITEMS = [
  { id: 'home', label: 'Overview', icon: Home },
  { id: 'chapters', label: 'Chapters', icon: BookOpen },
  { id: 'generator', label: 'Hard Qs', icon: Flame, hot: true },
  { id: 'theorems', label: 'Theorems', icon: Scale },
  { id: 'quiz', label: 'Quiz', icon: HelpCircle },
  { id: 'lab', label: 'Math Lab', icon: Compass },
];

export function Navbar({ activePage, onNavigate, readinessPct }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (id) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <button
          id="nav-brand-btn"
          className="brand-btn"
          onClick={() => handleNav('home')}
          aria-label="Go to LastMinuteMaths Home"
        >
          <span className="brand-mark" aria-hidden="true">∑</span>
          <span style={{ textAlign: 'left', lineHeight: 1.08 }}>
            LastMinuteMaths
            <span className="brand-sub">CBSE Class 10</span>
          </span>
        </button>

        <nav className="nav-links" aria-label="Main navigation">
          {NAV_ITEMS.map(({ id, label, icon: Icon, hot }) => (
            <button
              key={id}
              id={`nav-${id}`}
              className={`nav-pill ${activePage === id ? 'active' : ''} ${hot ? 'nav-pill-hot' : ''}`}
              onClick={() => handleNav(id)}
            >
              <Icon size={14} strokeWidth={2.2} />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="nav-right">
          <button
            id="nav-checklist-chip"
            className="readiness-chip"
            onClick={() => handleNav('checklist')}
            title="Open Board Readiness Checklist"
          >
            <ProgressRing value={readinessPct} size={20} strokeWidth={2.6} />
            <span className="mono">{readinessPct}%</span>
            <span className="hide-mobile text-secondary" style={{ fontWeight: 500 }}>Ready</span>
          </button>

          <button
            id="nav-mobile-toggle"
            className="mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-drawer">
          <div className="mobile-drawer-grid">
            {NAV_ITEMS.map(({ id, label, icon: Icon, hot }) => (
              <button
                key={id}
                className={`nav-pill ${activePage === id ? 'active' : ''} ${hot ? 'nav-pill-hot' : ''}`}
                onClick={() => handleNav(id)}
                style={{ justifyContent: 'flex-start', padding: '0.65rem 0.9rem' }}
              >
                <Icon size={16} strokeWidth={2.1} />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
