import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckSquare,
  Compass,
  Flame,
  RefreshCw,
  Scale,
} from 'lucide-react';
import heroImg from '../assets/hero-math-desk.jpg';
import { CBSE_UNITS, CHAPTERS } from '../data/chapters.js';
import { MathText } from '../components/MathText.jsx';
import { generateHardQuestion } from '../utils/hardQuestionGenerator.js';

export function HomePage({ onNavigate, onOpenChapter, readinessPct, weakCount, stats }) {
  const [spotlight, setSpotlight] = useState(() =>
    generateHardQuestion({ chapterId: 'all', difficulty: 'HOTS' })
  );
  const [showSpotAns, setShowSpotAns] = useState(false);

  const rollSpotlight = () => {
    setShowSpotAns(false);
    setSpotlight(generateHardQuestion({ chapterId: 'all', difficulty: 'HOTS' }));
  };

  return (
    <div className="container page-section" style={{ paddingTop: '1.25rem' }}>
      {/* Editorial Hero */}
      <section className="hero-grid">
        <div className="hero-copy">
          <div className="hero-kicker">CBSE Class 10 · Standard &amp; Basic</div>
          <h1>
            Walk into the maths board exam knowing every formula, proof, and trap.
          </h1>
          <p className="hero-lead">
            <strong>LastMinuteMaths</strong> strips away textbook clutter into crisp chapter formula
            sheets, guaranteed theorem proofs, an interactive visual lab, and an instant generator
            for fresh HOTS-level problems.
          </p>

          <div className="hero-actions">
            <button
              id="hero-cta-hard"
              className="btn btn-ochre btn-lg"
              onClick={() => onNavigate('generator')}
            >
              <Flame size={17} />
              <span>Generate Hard Questions</span>
            </button>
            <button
              id="hero-cta-chapters"
              className="btn btn-primary btn-lg"
              onClick={() => onNavigate('chapters')}
            >
              <BookOpen size={17} />
              <span>Browse 14 Chapters</span>
            </button>
            <button
              id="hero-cta-theorems"
              className="btn btn-secondary btn-lg"
              onClick={() => onNavigate('theorems')}
            >
              <Scale size={17} />
              <span>Key Proofs</span>
            </button>
          </div>

          <div className="hero-metrics">
            <div>
              <div className="hero-metric-val">14</div>
              <div className="hero-metric-label">Rationalized chapters</div>
            </div>
            <div>
              <div className="hero-metric-val">80</div>
              <div className="hero-metric-label">Theory marks mapped</div>
            </div>
            <div>
              <div className="hero-metric-val">{readinessPct}%</div>
              <div className="hero-metric-label">Your board readiness</div>
            </div>
            <div>
              <div className="hero-metric-val">{stats.hardSolved || 0}</div>
              <div className="hero-metric-label">Hard Qs solved</div>
            </div>
          </div>
        </div>

        <div className="hero-visual-frame">
          <img
            src={heroImg}
            alt="Minimal drafting compass, wooden ruler, parabola curve, and right-triangle diagram on warm ivory paper"
          />
          <div className="hero-visual-caption">
            <span style={{ fontWeight: 600, color: 'var(--ink-primary)' }}>
              Exam Desk Edition · 2026–27
            </span>
            <span className="mono text-muted">Algebra 20M · Geometry 15M</span>
          </div>
        </div>
      </section>

      {/* Fast Revision Launchpad */}
      <section style={{ marginTop: '1.5rem' }}>
        <div className="launchpad-grid">
          <button
            id="launch-hard-qs"
            className="launchpad-card"
            onClick={() => onNavigate('generator')}
          >
            <span
              className="launchpad-icon"
              style={{ background: 'var(--bg-tint-ochre)', color: 'var(--accent-ochre)' }}
            >
              <Flame size={19} />
            </span>
            <div className="launchpad-title">Instant Hard Generator</div>
            <div className="launchpad-desc">
              Fresh, solvable Standard, Tough &amp; HOTS problems with instant step-by-step solutions.
            </div>
          </button>

          <button
            id="launch-theorems"
            className="launchpad-card"
            onClick={() => onNavigate('theorems')}
          >
            <span
              className="launchpad-icon"
              style={{ background: 'var(--bg-tint-slate)', color: 'var(--accent-slate)' }}
            >
              <Scale size={19} />
            </span>
            <div className="launchpad-title">Board Proofs &amp; Rubric</div>
            <div className="launchpad-desc">
              Thales (BPT), circle tangents, and irrationality proofs formatted for full step marks.
            </div>
          </button>

          <button
            id="launch-lab"
            className="launchpad-card"
            onClick={() => onNavigate('lab')}
          >
            <span
              className="launchpad-icon"
              style={{ background: 'var(--bg-tint-teal)', color: 'var(--accent-teal)' }}
            >
              <Compass size={19} />
            </span>
            <div className="launchpad-title">Interactive Math Lab</div>
            <div className="launchpad-desc">
              Plot quadratic parabolas, explore trig ratios live, visualize AP sums, and check solids.
            </div>
          </button>

          <button
            id="launch-checklist"
            className="launchpad-card"
            onClick={() => onNavigate('checklist')}
          >
            <span
              className="launchpad-icon"
              style={{ background: 'var(--bg-tint-sage)', color: 'var(--accent-sage)' }}
            >
              <CheckSquare size={19} />
            </span>
            <div className="launchpad-title">Readiness Checklist</div>
            <div className="launchpad-desc">
              {weakCount > 0
                ? `${weakCount} chapter${weakCount === 1 ? '' : 's'} flagged for last-minute review.`
                : 'Track notes, formulas, proofs & HOTS mastery saved automatically.'}
            </div>
          </button>
        </div>
      </section>

      {/* Weightage Breakdown + Live HOTS Spotlight */}
      <section style={{ marginTop: '3.5rem' }}>
        <div className="section-header">
          <div className="section-header-copy">
            <span className="eyebrow">CBSE Blueprint · 80 Marks Theory</span>
            <h2>Where the board marks actually come from</h2>
            <p className="text-secondary" style={{ fontSize: '0.94rem' }}>
              Algebra, Geometry, and Trigonometry alone carry <strong>47 of 80 marks (59%)</strong>.
              Prioritize high-weightage units first during last-minute revision.
            </p>
          </div>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => onNavigate('checklist')}
          >
            <span>Open Study Plan</span>
            <ArrowRight size={14} />
          </button>
        </div>

        <div className="weightage-layout">
          <div className="surface-card weightage-list">
            {CBSE_UNITS.map((unit) => {
              const pct = Math.round((unit.marks / 20) * 100);
              return (
                <div key={unit.id} className="weightage-row">
                  <div className="weightage-name">
                    <span className="mono text-muted" style={{ fontSize: '0.74rem', marginRight: '0.4rem' }}>
                      {unit.roman}
                    </span>
                    {unit.name}
                  </div>
                  <div className="weightage-track">
                    <div
                      className="weightage-fill"
                      style={{ width: `${pct}%`, background: unit.color }}
                    />
                  </div>
                  <div className="weightage-marks">{unit.marks} M</div>
                </div>
              );
            })}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                paddingTop: '0.85rem',
                borderTop: '1px solid var(--border-light)',
                fontSize: '0.84rem',
                color: 'var(--ink-muted)',
              }}
            >
              <span>Total Theory Paper: 3 hours</span>
              <span className="mono" style={{ fontWeight: 600, color: 'var(--ink-primary)' }}>
                80 Marks + 20 Internal
              </span>
            </div>
          </div>

          {/* Instant HOTS Question Spotlight */}
          <div className="spotlight-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
              <span className="eyebrow eyebrow-ochre">Instant HOTS Challenge</span>
              <span className="tag tag-ochre">{spotlight.marks}</span>
            </div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.18rem', fontWeight: 600 }}>
              {spotlight.title}
            </div>
            <div style={{ fontSize: '0.94rem', lineHeight: 1.65 }}>
              <MathText text={spotlight.prompt} />
            </div>

            {showSpotAns && (
              <div className="answer-banner" style={{ fontSize: '0.9rem' }}>
                <span>Ans:</span>
                <MathText text={`$${spotlight.answerTex}$`} />
              </div>
            )}

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem', paddingTop: '0.25rem' }}>
              <button
                className="btn btn-primary btn-sm"
                onClick={() => setShowSpotAns((p) => !p)}
              >
                {showSpotAns ? 'Hide Answer' : 'Peek Answer'}
              </button>
              <button
                className="btn btn-secondary btn-sm"
                onClick={rollSpotlight}
              >
                <RefreshCw size={13} />
                <span>New Question</span>
              </button>
              <button
                className="btn btn-ghost btn-sm"
                onClick={() => onNavigate('generator')}
              >
                Full Lab <ArrowRight size={13} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* High-Yield Quick Jump */}
      <section style={{ marginTop: '3.5rem' }}>
        <div className="section-header">
          <div className="section-header-copy">
            <span className="eyebrow">Quick Formula Jump</span>
            <h2>Most-revised chapters before the bell</h2>
          </div>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => onNavigate('chapters')}
          >
            View all 14 <ArrowRight size={14} />
          </button>
        </div>

        <div className="chapters-grid">
          {CHAPTERS.filter((c) => c.priority === 'Very High')
            .slice(0, 6)
            .map((ch) => (
              <div
                key={ch.id}
                className="surface-card surface-card-interactive chapter-card"
                onClick={() => onOpenChapter(ch.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && onOpenChapter(ch.id)}
              >
                <div>
                  <div className="chapter-card-top">
                    <span className="chapter-num">{ch.ncertLabel}</span>
                    <span className="tag tag-ochre">{ch.priority}</span>
                  </div>
                  <div className="chapter-title">{ch.title}</div>
                  <div className="chapter-desc">{ch.shortDesc}</div>
                </div>
                <div className="chapter-card-footer">
                  <span>{ch.formulas.length} key formulas</span>
                  <span style={{ color: 'var(--accent-teal)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                    Revise <ArrowRight size={13} />
                  </span>
                </div>
              </div>
            ))}
        </div>
      </section>
    </div>
  );
}
