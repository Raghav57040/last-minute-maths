import { useState } from 'react';
import { Award, Check, ChevronDown, ChevronUp, Eye, Scale } from 'lucide-react';
import { THEOREMS } from '../data/theorems.js';
import { MathText } from '../components/MathText.jsx';

export function TheoremsPage({ masteredTheorems, onToggleMasteredTheorem }) {
  const [filter, setFilter] = useState('all');
  const [expandedId, setExpandedId] = useState(THEOREMS[0]?.id || null);
  const [stepCursor, setStepCursor] = useState({});

  const visibleTheorems =
    filter === 'all' ? THEOREMS : THEOREMS.filter((t) => t.chapterId === filter);

  const revealNextStep = (id, total) => {
    setStepCursor((prev) => {
      const cur = prev[id] ?? total;
      return { ...prev, [id]: Math.min(total, cur + 1) };
    });
  };

  const resetSteps = (id) => {
    setStepCursor((prev) => ({ ...prev, [id]: 0 }));
  };

  return (
    <div className="container page-section">
      <div className="section-header">
        <div className="section-header-copy">
          <span className="eyebrow">Guaranteed 3–5 Mark Proofs</span>
          <h1>Important Theorems &amp; Board Rubric</h1>
          <p className="text-secondary">
            Every high-frequency proof in CBSE Class 10 structured in exact board-answer format:
            <strong> Given → To Prove → Construction → Proof</strong>. Hide steps to practice
            recalling each proof line by line.
          </p>
        </div>

        <div className="tag tag-teal" style={{ padding: '0.45rem 0.85rem', fontSize: '0.82rem' }}>
          <Award size={15} />
          <span>{masteredTheorems.length} / {THEOREMS.length} mastered</span>
        </div>
      </div>

      <div className="chip-row" style={{ marginBottom: '1.5rem' }}>
        {[
          { id: 'all', label: 'All Theorems' },
          { id: 'triangles', label: 'Triangles (BPT)' },
          { id: 'circles', label: 'Circles (Tangents)' },
          { id: 'real-numbers', label: 'Real Numbers (Irrationality)' },
        ].map((item) => (
          <button
            key={item.id}
            className={`filter-chip ${filter === item.id ? 'active-teal' : ''}`}
            onClick={() => setFilter(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div>
        {visibleTheorems.map((th) => {
          const isOpen = expandedId === th.id;
          const isMastered = masteredTheorems.includes(th.id);
          const shownCount = stepCursor[th.id] ?? th.steps.length;

          return (
            <article key={th.id} className="surface-card theorem-card">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: '1rem',
                  flexWrap: 'wrap',
                  cursor: 'pointer',
                }}
                onClick={() => setExpandedId(isOpen ? null : th.id)}
              >
                <div>
                  <div className="chip-row" style={{ marginBottom: '0.45rem' }}>
                    <span className="tag tag-slate">{th.chapterLabel}</span>
                    <span className="tag tag-ochre">{th.marks}</span>
                    <span className="tag tag-neutral">{th.frequency}</span>
                  </div>
                  <h2 style={{ fontSize: '1.4rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Scale size={18} style={{ color: 'var(--accent-slate)', flexShrink: 0 }} />
                    {th.title}
                  </h2>
                </div>

                <div className="chip-row" onClick={(e) => e.stopPropagation()}>
                  <button
                    className={`btn btn-sm ${isMastered ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => onToggleMasteredTheorem(th.id)}
                  >
                    <Check size={14} />
                    <span>{isMastered ? 'Mastered' : 'Mark Mastered'}</span>
                  </button>
                  <button
                    className="btn btn-sm btn-ghost"
                    onClick={() => setExpandedId(isOpen ? null : th.id)}
                    aria-label={isOpen ? 'Collapse theorem' : 'Expand theorem'}
                  >
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </button>
                </div>
              </div>

              <div className="theorem-statement">
                <MathText text={th.statement} />
              </div>

              {isOpen && (
                <>
                  <div className="proof-grid">
                    <div className="proof-block">
                      <div className="proof-block-label">Given</div>
                      <MathText text={th.given} />
                    </div>
                    <div className="proof-block">
                      <div className="proof-block-label">To Prove</div>
                      <MathText text={th.toProve} />
                    </div>
                  </div>

                  <div className="proof-block">
                    <div className="proof-block-label">Construction / Approach</div>
                    <MathText text={th.construction} />
                  </div>

                  <div className="gen-solution-box">
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: '0.5rem',
                      }}
                    >
                      <span className="eyebrow">Proof Steps ({shownCount}/{th.steps.length})</span>
                      <div className="chip-row">
                        <button
                          className="btn btn-secondary btn-sm"
                          onClick={() => resetSteps(th.id)}
                        >
                          Hide &amp; Self-Test
                        </button>
                        {shownCount < th.steps.length && (
                          <button
                            className="btn btn-primary btn-sm"
                            onClick={() => revealNextStep(th.id, th.steps.length)}
                          >
                            <Eye size={13} />
                            <span>Reveal Step {shownCount + 1}</span>
                          </button>
                        )}
                      </div>
                    </div>

                    {shownCount === 0 ? (
                      <p className="text-muted" style={{ fontSize: '0.9rem', fontStyle: 'italic' }}>
                        Steps hidden. Try recalling the next line on rough paper, then click &ldquo;Reveal Step 1&rdquo;.
                      </p>
                    ) : (
                      th.steps.slice(0, shownCount).map((s, idx) => (
                        <div key={idx} className="step-row">
                          <span className="step-index">{idx + 1}</span>
                          <MathText text={s} />
                        </div>
                      ))
                    )}
                  </div>

                  <div className="bullet-item bullet-item-trap" style={{ borderRadius: 'var(--radius-sm)' }}>
                    <span className="eyebrow eyebrow-ochre" style={{ whiteSpace: 'nowrap', marginTop: '3px' }}>
                      Exam Tip
                    </span>
                    <div style={{ fontSize: '0.9rem' }}>
                      <MathText text={th.markingTip} />
                    </div>
                  </div>
                </>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
