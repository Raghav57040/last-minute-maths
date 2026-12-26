import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Lightbulb,
  Play,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { CHAPTERS } from '../data/chapters.js';
import { QUIZ_BANK } from '../data/quizBank.js';
import { MathText } from '../components/MathText.jsx';

const LETTERS = ['A', 'B', 'C', 'D'];

export function QuizPage({ quizBest, onSaveQuizScore }) {
  const [stage, setStage] = useState('setup'); // 'setup' | 'running' | 'done'
  const [topicFilter, setTopicFilter] = useState('all');
  const [length, setLength] = useState(10);
  const [deck, setDeck] = useState([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [answers, setAnswers] = useState([]);

  const availablePool = useMemo(() => {
    if (topicFilter === 'all') return QUIZ_BANK;
    return QUIZ_BANK.filter((q) => q.chapterId === topicFilter);
  }, [topicFilter]);

  const startQuiz = (customPool) => {
    const src = customPool || availablePool;
    const shuffled = [...src].sort(() => Math.random() - 0.5);
    const count = customPool ? shuffled.length : Math.min(length, shuffled.length);
    setDeck(shuffled.slice(0, count));
    setIndex(0);
    setSelected(null);
    setShowHint(false);
    setAnswers([]);
    setStage('running');
  };

  const currentQ = deck[index];

  const handleSelectOption = (optIdx) => {
    if (selected !== null) return;
    setSelected(optIdx);
    setAnswers((prev) => [
      ...prev,
      { question: currentQ, chosen: optIdx, isCorrect: optIdx === currentQ.answerIndex },
    ]);
  };

  const handleNext = () => {
    if (index + 1 >= deck.length) {
      const score = answers.filter((a) => a.isCorrect).length;
      const pct = Math.round((score / deck.length) * 100);
      onSaveQuizScore(pct);
      setStage('done');
    } else {
      setIndex((i) => i + 1);
      setSelected(null);
      setShowHint(false);
    }
  };

  if (stage === 'running' && currentQ) {
    const chapter = CHAPTERS.find((c) => c.id === currentQ.chapterId);
    const correctSoFar = answers.filter((a) => a.isCorrect).length;

    return (
      <div className="container page-section">
        <div className="surface-card quiz-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem' }}>
            <div className="chip-row">
              <span className="mono" style={{ fontWeight: 700, fontSize: '0.84rem' }}>
                Question {index + 1} / {deck.length}
              </span>
              <span className="tag tag-teal">{chapter?.title}</span>
              <span className={`tag ${currentQ.difficulty === 'Tough' ? 'tag-ochre' : 'tag-neutral'}`}>
                {currentQ.difficulty}
              </span>
            </div>
            <span className="mono text-secondary" style={{ fontSize: '0.84rem', fontWeight: 600 }}>
              Score: {correctSoFar}/{answers.length}
            </span>
          </div>

          <div className="progress-bar-thin">
            <div
              className="progress-bar-thin-fill"
              style={{ width: `${((index + (selected !== null ? 1 : 0)) / deck.length) * 100}%` }}
            />
          </div>

          <div style={{ fontSize: '1.12rem', lineHeight: 1.68 }}>
            <MathText text={currentQ.question} />
          </div>

          <div className="quiz-options">
            {currentQ.options.map((opt, optIdx) => {
              let cls = 'quiz-option';
              if (selected !== null) {
                if (optIdx === currentQ.answerIndex) cls += ' correct';
                else if (optIdx === selected) cls += ' wrong';
              }
              return (
                <button
                  key={optIdx}
                  className={cls}
                  onClick={() => handleSelectOption(optIdx)}
                  disabled={selected !== null}
                >
                  <span className="quiz-option-letter">{LETTERS[optIdx]}</span>
                  <span><MathText text={opt} /></span>
                  {selected !== null && optIdx === currentQ.answerIndex && (
                    <CheckCircle2 size={18} style={{ marginLeft: 'auto', color: 'var(--accent-sage)', flexShrink: 0 }} />
                  )}
                  {selected !== null && optIdx === selected && optIdx !== currentQ.answerIndex && (
                    <XCircle size={18} style={{ marginLeft: 'auto', color: 'var(--accent-crimson)', flexShrink: 0 }} />
                  )}
                </button>
              );
            })}
          </div>

          {selected === null && (
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem' }}>
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => setShowHint((h) => !h)}
              >
                <Lightbulb size={14} />
                <span>{showHint ? 'Hide Hint' : 'Need a Hint?'}</span>
              </button>
              <button className="btn btn-ghost btn-sm" onClick={() => setStage('setup')}>
                Exit Quiz
              </button>
            </div>
          )}

          {showHint && selected === null && (
            <div className="gen-hint-box">
              <strong>Hint: </strong>
              <MathText text={currentQ.hint} />
            </div>
          )}

          {selected !== null && (
            <div className="gen-solution-box">
              <div
                style={{
                  fontWeight: 700,
                  color: selected === currentQ.answerIndex ? 'var(--accent-sage)' : 'var(--accent-crimson)',
                  fontSize: '0.9rem',
                }}
              >
                {selected === currentQ.answerIndex ? 'Correct! Here is the quick breakdown:' : 'Not quite — review the exact solution:'}
              </div>
              <div style={{ fontSize: '0.93rem', lineHeight: 1.62 }}>
                <MathText text={currentQ.solution} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '0.25rem' }}>
                <button className="btn btn-primary" onClick={handleNext}>
                  <span>{index + 1 >= deck.length ? 'Finish & See Score' : 'Next Question'}</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (stage === 'done') {
    const score = answers.filter((a) => a.isCorrect).length;
    const pct = Math.round((score / deck.length) * 100);
    const missed = answers.filter((a) => !a.isCorrect).map((a) => a.question);

    return (
      <div className="container page-section">
        <div className="surface-card quiz-card" style={{ textAlign: 'center', alignItems: 'center' }}>
          <Award size={40} style={{ color: pct >= 70 ? 'var(--accent-teal)' : 'var(--accent-ochre)' }} />
          <div>
            <span className="eyebrow">Sprint Complete</span>
            <h1 style={{ marginTop: '0.25rem' }}>{score} / {deck.length} ({pct}%)</h1>
            <p className="text-secondary" style={{ marginTop: '0.4rem' }}>
              {pct >= 80
                ? 'Board-ready accuracy! Try the Hard Question Generator for 4–5 mark problems next.'
                : pct >= 50
                ? 'Solid progress. Review the missed questions below to lock in full MCQ marks.'
                : 'Quick formula revision will boost this score fast — check the traps inside each chapter!'}
            </p>
          </div>

          <div className="chip-row" style={{ justifyContent: 'center' }}>
            {missed.length > 0 && (
              <button className="btn btn-ochre" onClick={() => startQuiz(missed)}>
                <RotateCcw size={15} />
                <span>Retry {missed.length} Missed</span>
              </button>
            )}
            <button className="btn btn-primary" onClick={() => startQuiz()}>
              <Play size={15} />
              <span>Play Again</span>
            </button>
            <button className="btn btn-secondary" onClick={() => setStage('setup')}>
              Change Topic
            </button>
          </div>

          <div style={{ width: '100%', textAlign: 'left', marginTop: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {answers.map((a, idx) => (
              <div
                key={idx}
                className="proof-block"
                style={{
                  background: a.isCorrect ? 'var(--bg-tint-sage)' : 'var(--bg-tint-crimson)',
                  border: '1px solid var(--border-light)',
                }}
              >
                <div style={{ fontWeight: 700, fontSize: '0.82rem', marginBottom: '0.25rem' }}>
                  Q{idx + 1} · {a.isCorrect ? 'Correct' : 'Missed'}
                </div>
                <div style={{ fontSize: '0.9rem', marginBottom: '0.35rem' }}>
                  <MathText text={a.question.question} />
                </div>
                <div className="text-secondary" style={{ fontSize: '0.84rem' }}>
                  <strong>Solution:</strong> <MathText text={a.question.solution} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container page-section">
      <div className="surface-card quiz-setup-card">
        <div>
          <span className="eyebrow">Section A Prep · 20 MCQs</span>
          <h1 style={{ marginTop: '0.25rem' }}>Interactive MCQ Sprint</h1>
          <p className="text-secondary" style={{ marginTop: '0.45rem' }}>
            Sharpen speed and dodge common distractor traps across all 14 CBSE chapters. Every
            question reveals an instant step-by-step KaTeX solution.
          </p>
        </div>

        <div className="control-group">
          <label htmlFor="quiz-topic" className="control-label">Chapter Scope</label>
          <select
            id="quiz-topic"
            className="select-field"
            value={topicFilter}
            onChange={(e) => setTopicFilter(e.target.value)}
          >
            <option value="all">Full Syllabus Mix ({QUIZ_BANK.length} questions)</option>
            {CHAPTERS.map((ch) => {
              const count = QUIZ_BANK.filter((q) => q.chapterId === ch.id).length;
              return (
                <option key={ch.id} value={ch.id}>
                  {ch.ncertLabel} — {ch.title} ({count})
                </option>
              );
            })}
          </select>
        </div>

        {topicFilter === 'all' && (
          <div className="control-group">
            <span className="control-label">Sprint Length</span>
            <div className="chip-row">
              {[5, 10, 15, QUIZ_BANK.length].map((n) => (
                <button
                  key={n}
                  className={`filter-chip ${length === n ? 'active-teal' : ''}`}
                  onClick={() => setLength(n)}
                >
                  {n === QUIZ_BANK.length ? `All ${n}` : `${n} Questions`}
                </button>
              ))}
            </div>
          </div>
        )}

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: '1rem',
            borderTop: '1px solid var(--border-light)',
            flexWrap: 'wrap',
            gap: '1rem',
          }}
        >
          <span className="text-muted" style={{ fontSize: '0.86rem' }}>
            Personal Best: <strong className="mono" style={{ color: 'var(--ink-primary)' }}>{quizBest || 0}%</strong>
          </span>
          <button
            id="btn-start-quiz"
            className="btn btn-primary btn-lg"
            onClick={() => startQuiz()}
          >
            <Play size={16} />
            <span>Start Quiz Sprint</span>
          </button>
        </div>
      </div>
    </div>
  );
}
