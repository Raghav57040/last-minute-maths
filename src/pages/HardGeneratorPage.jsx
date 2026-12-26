import { useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  Eye,
  EyeOff,
  FileSpreadsheet,
  Flame,
  Lightbulb,
  Printer,
  RefreshCw,
} from 'lucide-react';
import { CHAPTERS } from '../data/chapters.js';
import { MathText } from '../components/MathText.jsx';
import { generateBoardSheet, generateHardQuestion } from '../utils/hardQuestionGenerator.js';

const DIFFICULTIES = ['Standard', 'Tough', 'HOTS'];

export function HardGeneratorPage({
  initialChapterId = 'all',
  bookmarks,
  onToggleBookmark,
  onIncrementSolved,
}) {
  const [chapterId, setChapterId] = useState(initialChapterId);
  const [difficulty, setDifficulty] = useState('HOTS');
  const [mode, setMode] = useState('single'); // 'single' | 'sheet' | 'saved'
  const [questions, setQuestions] = useState(() => [
    generateHardQuestion({ chapterId: initialChapterId, difficulty: 'HOTS' }),
  ]);
  const [revealedHints, setRevealedHints] = useState({});
  const [revealedSolutions, setRevealedSolutions] = useState({});
  const [solvedIds, setSolvedIds] = useState({});
  const [inputs, setInputs] = useState({});
  const [feedback, setFeedback] = useState({});

  const resetReveals = () => {
    setRevealedHints({});
    setRevealedSolutions({});
    setInputs({});
    setFeedback({});
  };

  const handleGenerateOne = () => {
    setMode('single');
    resetReveals();
    setQuestions([generateHardQuestion({ chapterId, difficulty })]);
  };

  const handleGenerateSheet = () => {
    setMode('sheet');
    resetReveals();
    setQuestions(generateBoardSheet({ chapterId, difficulty, count: 5 }));
  };

  const handleCheckAnswer = (q) => {
    const raw = (inputs[q.id] || '').trim().toLowerCase().replace(/\s+/g, '');
    const target = String(q.answerPlain || '').trim().toLowerCase().replace(/\s+/g, '');
    if (!raw) return;
    if (raw === target || (parseFloat(raw) && Math.abs(parseFloat(raw) - parseFloat(target)) < 0.05 && !target.includes('/') && !target.includes(':'))) {
      setFeedback((prev) => ({ ...prev, [q.id]: 'correct' }));
      if (!solvedIds[q.id]) {
        setSolvedIds((prev) => ({ ...prev, [q.id]: true }));
        onIncrementSolved();
      }
    } else {
      setFeedback((prev) => ({ ...prev, [q.id]: 'retry' }));
    }
  };

  const toggleSolved = (qId) => {
    if (!solvedIds[qId]) {
      setSolvedIds((prev) => ({ ...prev, [qId]: true }));
      onIncrementSolved();
    } else {
      setSolvedIds((prev) => ({ ...prev, [qId]: false }));
    }
  };

  const displayedQuestions = mode === 'saved' ? bookmarks : questions;

  return (
    <div className="container page-section">
      <div className="section-header">
        <div className="section-header-copy">
          <span className="eyebrow eyebrow-ochre">Instant Problem Engine</span>
          <h1>Hard Question Generator</h1>
          <p className="text-secondary">
            Procedurally generates brand-new, verified CBSE Class 10 board questions with exact
            integer or simplified fraction answers, hints, and full step-by-step solutions.
          </p>
        </div>

        <div className="chip-row no-print">
          <button
            className={`filter-chip ${mode === 'single' ? 'active-teal' : ''}`}
            onClick={() => setMode('single')}
          >
            Single Challenge
          </button>
          <button
            className={`filter-chip ${mode === 'sheet' ? 'active-teal' : ''}`}
            onClick={() => {
              if (questions.length < 2) handleGenerateSheet();
              else setMode('sheet');
            }}
          >
            5-Q Board Sheet
          </button>
          <button
            className={`filter-chip ${mode === 'saved' ? 'active-ochre' : ''}`}
            onClick={() => setMode('saved')}
          >
            <Bookmark size={13} />
            <span>Saved ({bookmarks.length})</span>
          </button>
        </div>
      </div>

      {/* Generator Controls */}
      <div className="surface-card gen-controls no-print">
        <div className="gen-controls-row">
          <div className="control-group" style={{ flex: 1, minWidth: '220px' }}>
            <label htmlFor="gen-chapter-select" className="control-label">Topic / Chapter</label>
            <select
              id="gen-chapter-select"
              className="select-field"
              value={chapterId}
              onChange={(e) => setChapterId(e.target.value)}
            >
              <option value="all">All 14 Chapters (Board Exam Mix)</option>
              {CHAPTERS.map((ch) => (
                <option key={ch.id} value={ch.id}>
                  {ch.ncertLabel} — {ch.title}
                </option>
              ))}
            </select>
          </div>

          <div className="control-group" style={{ minWidth: '210px' }}>
            <span className="control-label">Difficulty</span>
            <div className="chip-row">
              {DIFFICULTIES.map((d) => (
                <button
                  key={d}
                  id={`diff-${d.toLowerCase()}`}
                  className={`filter-chip ${difficulty === d ? (d === 'HOTS' ? 'active-ochre' : 'active-teal') : ''}`}
                  onClick={() => setDifficulty(d)}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            <button
              id="btn-generate-one"
              className="btn btn-ochre"
              onClick={handleGenerateOne}
            >
              <Flame size={15} />
              <span>Generate Instant Q</span>
            </button>
            <button
              id="btn-generate-sheet"
              className="btn btn-primary"
              onClick={handleGenerateSheet}
            >
              <FileSpreadsheet size={15} />
              <span>5-Q Sheet</span>
            </button>
            {mode === 'sheet' && (
              <button
                className="btn btn-secondary"
                onClick={() => window.print()}
                title="Print practice sheet"
              >
                <Printer size={15} />
                <span>Print</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Rendered Question Cards */}
      {displayedQuestions.length === 0 ? (
        <div className="surface-card" style={{ padding: '3rem 2rem', textAlign: 'center' }}>
          <Bookmark size={28} style={{ color: 'var(--ink-muted)', marginBottom: '0.6rem' }} />
          <h3>No bookmarked questions yet</h3>
          <p className="text-secondary" style={{ fontSize: '0.92rem', marginTop: '0.35rem' }}>
            Save any tricky generated problem to build your personal last-minute revision set.
          </p>
        </div>
      ) : (
        displayedQuestions.map((q, idx) => {
          const isSaved = bookmarks.some((b) => b.id === q.id);
          const hintOpen = Boolean(revealedHints[q.id]);
          const solOpen = Boolean(revealedSolutions[q.id]);
          const isSolved = Boolean(solvedIds[q.id]);
          const fb = feedback[q.id];

          return (
            <article key={q.id} className="surface-card gen-question-card">
              <div className="gen-question-head">
                <div className="chip-row">
                  <span className="mono" style={{ fontWeight: 700, fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                    Q{idx + 1}
                  </span>
                  <span className="tag tag-teal">{q.chapterLabel}</span>
                  <span className={`tag ${q.difficulty === 'HOTS' ? 'tag-ochre' : q.difficulty === 'Tough' ? 'tag-slate' : 'tag-neutral'}`}>
                    {q.difficulty}
                  </span>
                  <span className="tag tag-neutral">{q.marks}</span>
                </div>

                <div className="chip-row no-print">
                  <button
                    className={`btn btn-sm ${isSolved ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => toggleSolved(q.id)}
                  >
                    <CheckCircle2 size={14} />
                    <span>{isSolved ? 'Solved' : 'Mark Solved'}</span>
                  </button>
                  <button
                    className="btn btn-sm btn-secondary"
                    onClick={() => onToggleBookmark(q)}
                    aria-label={isSaved ? 'Remove bookmark' : 'Bookmark question'}
                  >
                    <Bookmark
                      size={14}
                      fill={isSaved ? 'var(--accent-ochre)' : 'none'}
                      color={isSaved ? 'var(--accent-ochre)' : 'currentColor'}
                    />
                    <span>{isSaved ? 'Saved' : 'Save'}</span>
                  </button>
                </div>
              </div>

              <div>
                <h3 style={{ marginBottom: '0.6rem' }}>{q.title}</h3>
                <div className="gen-question-stem">
                  <MathText text={q.prompt} />
                </div>
              </div>

              {/* Optional quick self-check */}
              <div className="answer-check-row no-print">
                <input
                  type="text"
                  className="input-field"
                  style={{ maxWidth: '280px', padding: '0.5rem 0.85rem' }}
                  placeholder="Quick check (e.g. 5/13 or 40)"
                  value={inputs[q.id] || ''}
                  onChange={(e) => setInputs((prev) => ({ ...prev, [q.id]: e.target.value }))}
                  onKeyDown={(e) => e.key === 'Enter' && handleCheckAnswer(q)}
                />
                <button className="btn btn-secondary btn-sm" onClick={() => handleCheckAnswer(q)}>
                  Check
                </button>
                {fb === 'correct' && (
                  <span className="tag tag-sage">Spot on! Great solve.</span>
                )}
                {fb === 'retry' && (
                  <span className="tag tag-ochre">Not quite — check a hint or compare with the solution!</span>
                )}
              </div>

              {/* Action Buttons */}
              <div className="chip-row no-print">
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => setRevealedHints((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
                >
                  <Lightbulb size={14} />
                  <span>{hintOpen ? 'Hide Hint' : 'Show Hint'}</span>
                </button>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => setRevealedSolutions((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
                >
                  {solOpen ? <EyeOff size={14} /> : <Eye size={14} />}
                  <span>{solOpen ? 'Hide Solution' : 'Reveal Step-by-Step Solution'}</span>
                </button>
                {mode === 'single' && (
                  <button className="btn btn-ghost btn-sm" onClick={handleGenerateOne}>
                    <RefreshCw size={14} />
                    <span>Roll Another</span>
                  </button>
                )}
              </div>

              {hintOpen && (
                <div className="gen-hint-box">
                  <strong style={{ color: 'var(--accent-slate)', marginRight: '0.4rem' }}>Hint:</strong>
                  <MathText text={q.hint} />
                </div>
              )}

              {solOpen && (
                <div className="gen-solution-box">
                  <div className="eyebrow" style={{ marginBottom: '0.2rem' }}>Step-by-Step Solution</div>
                  {q.steps.map((step, sIdx) => (
                    <div key={sIdx} className="step-row">
                      <span className="step-index">{sIdx + 1}</span>
                      <div>
                        <MathText text={step} />
                      </div>
                    </div>
                  ))}
                  <div className="answer-banner" style={{ marginTop: '0.35rem' }}>
                    <span>Final Answer:</span>
                    <MathText text={`$${q.answerTex}$`} />
                  </div>
                </div>
              )}
            </article>
          );
        })
      )}
    </div>
  );
}
