import { useEffect, useMemo, useState } from 'react';
import { CHAPTERS } from './data/chapters.js';
import { Navbar } from './components/Navbar.jsx';
import { HomePage } from './pages/HomePage.jsx';
import { ChaptersPage } from './pages/ChaptersPage.jsx';
import { HardGeneratorPage } from './pages/HardGeneratorPage.jsx';
import { TheoremsPage } from './pages/TheoremsPage.jsx';
import { QuizPage } from './pages/QuizPage.jsx';
import { MathLabPage } from './pages/MathLabPage.jsx';
import { ChecklistPage } from './pages/ChecklistPage.jsx';

const STORAGE_KEY = 'lastminutemaths_state_v1';

function buildDefaultState() {
  const progress = {};
  CHAPTERS.forEach((ch) => {
    progress[ch.id] = {
      notes: false,
      formulas: false,
      proofs: false,
      hots: false,
      confidence: ch.priority === 'Very High' ? 'weak' : 'medium',
    };
  });
  return {
    progress,
    masteredTheorems: [],
    bookmarks: [],
    examDate: '',
    stats: {
      hardSolved: 0,
      quizBest: 0,
    },
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return buildDefaultState();
    const parsed = JSON.parse(raw);
    const def = buildDefaultState();
    return {
      ...def,
      ...parsed,
      progress: { ...def.progress, ...(parsed.progress || {}) },
      stats: { ...def.stats, ...(parsed.stats || {}) },
    };
  } catch {
    return buildDefaultState();
  }
}

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [selectedChapterId, setSelectedChapterId] = useState(null);
  const [genChapterId, setGenChapterId] = useState('all');
  const [state, setState] = useState(loadState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [state]);

  const navigate = (page) => {
    setActivePage(page);
    if (page !== 'chapters') {
      setSelectedChapterId(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openChapter = (chapterId) => {
    setSelectedChapterId(chapterId);
    setActivePage('chapters');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openGeneratorForChapter = (chapterId) => {
    setGenChapterId(chapterId);
    setActivePage('generator');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleChapterField = (chapterId, field) => {
    setState((prev) => {
      const cur = prev.progress[chapterId] || {
        notes: false,
        formulas: false,
        proofs: false,
        hots: false,
        confidence: 'medium',
      };
      return {
        ...prev,
        progress: {
          ...prev.progress,
          [chapterId]: { ...cur, [field]: !cur[field] },
        },
      };
    });
  };

  const setConfidence = (chapterId, confidence) => {
    setState((prev) => {
      const cur = prev.progress[chapterId] || {
        notes: false,
        formulas: false,
        proofs: false,
        hots: false,
      };
      return {
        ...prev,
        progress: {
          ...prev.progress,
          [chapterId]: { ...cur, confidence },
        },
      };
    });
  };

  const toggleMasteredTheorem = (theoremId) => {
    setState((prev) => {
      const exists = prev.masteredTheorems.includes(theoremId);
      return {
        ...prev,
        masteredTheorems: exists
          ? prev.masteredTheorems.filter((id) => id !== theoremId)
          : [...prev.masteredTheorems, theoremId],
      };
    });
  };

  const toggleBookmark = (question) => {
    setState((prev) => {
      const exists = prev.bookmarks.some((b) => b.id === question.id);
      return {
        ...prev,
        bookmarks: exists
          ? prev.bookmarks.filter((b) => b.id !== question.id)
          : [question, ...prev.bookmarks],
      };
    });
  };

  const incrementHardSolved = () => {
    setState((prev) => ({
      ...prev,
      stats: { ...prev.stats, hardSolved: (prev.stats.hardSolved || 0) + 1 },
    }));
  };

  const saveQuizScore = (pct) => {
    setState((prev) => ({
      ...prev,
      stats: { ...prev.stats, quizBest: Math.max(prev.stats.quizBest || 0, pct) },
    }));
  };

  const setExamDate = (examDate) => {
    setState((prev) => ({ ...prev, examDate }));
  };

  const resetProgress = () => {
    if (window.confirm('Reset all chapter checklists, confidence tags, and solved stats?')) {
      setState(buildDefaultState());
    }
  };

  const readinessPct = useMemo(() => {
    const total = CHAPTERS.length * 4;
    const done = CHAPTERS.reduce((sum, ch) => {
      const p = state.progress[ch.id] || {};
      return sum + ['notes', 'formulas', 'proofs', 'hots'].filter((k) => p[k]).length;
    }, 0);
    return Math.round((done / total) * 100);
  }, [state.progress]);

  const weakCount = useMemo(
    () => CHAPTERS.filter((ch) => state.progress[ch.id]?.confidence === 'weak').length,
    [state.progress]
  );

  return (
    <div className="app-shell">
      <Navbar
        activePage={activePage}
        onNavigate={navigate}
        readinessPct={readinessPct}
      />

      <main className="main-content">
        {activePage === 'home' && (
          <HomePage
            onNavigate={navigate}
            onOpenChapter={openChapter}
            readinessPct={readinessPct}
            weakCount={weakCount}
            stats={state.stats}
          />
        )}

        {activePage === 'chapters' && (
          <ChaptersPage
            selectedChapterId={selectedChapterId}
            onSelectChapter={setSelectedChapterId}
            progress={state.progress}
            onToggleChapterField={toggleChapterField}
            onSetConfidence={setConfidence}
            onOpenGeneratorForChapter={openGeneratorForChapter}
          />
        )}

        {activePage === 'generator' && (
          <HardGeneratorPage
            key={genChapterId}
            initialChapterId={genChapterId}
            bookmarks={state.bookmarks}
            onToggleBookmark={toggleBookmark}
            onIncrementSolved={incrementHardSolved}
          />
        )}

        {activePage === 'theorems' && (
          <TheoremsPage
            masteredTheorems={state.masteredTheorems}
            onToggleMasteredTheorem={toggleMasteredTheorem}
          />
        )}

        {activePage === 'quiz' && (
          <QuizPage
            quizBest={state.stats.quizBest}
            onSaveQuizScore={saveQuizScore}
          />
        )}

        {activePage === 'lab' && <MathLabPage />}

        {activePage === 'checklist' && (
          <ChecklistPage
            progress={state.progress}
            onToggleChapterField={toggleChapterField}
            onSetConfidence={setConfidence}
            examDate={state.examDate}
            onSetExamDate={setExamDate}
            readinessPct={readinessPct}
            onOpenChapter={openChapter}
            onResetProgress={resetProgress}
            stats={state.stats}
          />
        )}
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div>
            <strong style={{ fontFamily: 'var(--font-serif)', color: 'var(--ink-primary)', fontSize: '0.96rem' }}>
              LastMinuteMaths
            </strong>
            <span style={{ marginLeft: '0.5rem' }}>
              · Rationalized CBSE Class 10 Mathematics (80 Marks Theory)
            </span>
          </div>
          <div className="chip-row">
            <button className="btn btn-ghost btn-sm" onClick={() => navigate('chapters')}>Chapters</button>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate('generator')}>Hard Qs</button>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate('theorems')}>Theorems</button>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate('lab')}>Math Lab</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
